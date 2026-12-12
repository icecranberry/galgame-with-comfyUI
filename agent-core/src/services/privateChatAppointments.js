import { config } from '../config.js';
import { getLocalDateKey } from '../utils/localDate.js';
import { matchesAppointmentIntent } from './appointmentDetector.js';
import { intervals, minuteOf, overlaps, timeOf } from './cohabitationSchedule.js';
import { protectedScheduleActivities } from './scheduleBatch.js';
import { bookChatMeetup, broadcastScheduleChanged, loadAppointmentSchedule, MAX_APPOINTMENT_DAYS } from './scheduleEditor.js';
import { assertScheduleIdle } from './scheduleGenerationLock.js';
import { recordPrivateChatTool } from './privateChatImageTools.js';

export const PRIVATE_APPOINTMENT_TOOL_NAME = 'plan_chat_appointment';

// 沿用私聊 low 档。工具只处理本角色的一次时间协商，其余工作由日程服务执行。
export const PRIVATE_APPOINTMENT_RULE = `【和对方约时间】以本轮预约提示为准，仅在本轮允许预约时使用预约工具。对话涉及你与对方的新约会、见面或一起做事时，先把时间和活动说清楚。有了具体的提议时间就先用预约工具查日程，再对这个时间表态。相对日期和时间按本轮时间换算。泛泛的意向、过去的事、第三人之间的计划以及故事里的情节不走预约。
查到有空时，按查得的实际时间询问对方是否确认。原时间有冲突时，先说明那段已有安排，再询问工具给出的替代时间，只有实际查到的时间才可以说有空。如果对方提了另一个时间，再查新的时间。对方还在商量地点等细节、没有确认时间时，用 check 保留要继续协商的时段，再自然回应。对方拒绝约定或换了话题时自然接话，别调用预约工具。
只有这条用户消息明确同意你已提出的那个时段时才提交确认，承接提议的「好」「就这个时间」也算。收到 confirmed 才能说约好了；日程还没生成时只说暂定。如果当前没有可用的预约工具或没有查到结果，可以先说还得看一下日程。对已经写入的预约可以正常回顾。约好不代表见面，出发、到场、改期或取消已有约定都请对方用赴约卡确认，不为改期另建约定。不要输出工具名称、参数或后台流程。`;

export const PRIVATE_APPOINTMENT_TOOL = { type: 'function', function: {
  name: PRIVATE_APPOINTMENT_TOOL_NAME,
  description: `检查你与聊天对象拟约定的一个时间，或在用户确认后写入同一个时间。先调用工具再回复，单轮只调用一次。check 检查并给出可以提议的时段，有冲突时服务端会找替代时段。confirm 只用于最新用户消息确认了你此前对话里实际提出的时间，时间有改动就重新 check。
严格提交一个 JSON 对象，不夹杂代码围栏或解释。check 完整示例：{"action":"check","date":"2026-09-20","start_time":"19:00","end_time":"20:00","activity":"一起喝咖啡","location":"街角咖啡馆"}。action 选 check 或 confirm；date 是按本轮时间换算的 YYYY-MM-DD，范围为今天至未来七天；start_time / end_time 是当天 24 小时制 HH:MM，结束晚于开始，时长最多六小时；activity 为 1–60 字的活动名；location 为 1–60 字的已知地点，可缺省。没有商量结束时间时用合理时长。confirm 完整示例：{"action":"confirm","date":"2026-09-20","start_time":"20:30"}，只提供这三个字段，时间必须与用户确认的提议完全一致。`,
  parameters: { type: 'object', properties: {
    action: { type: 'string', enum: ['check', 'confirm'] },
    date: { type: 'string', description: 'YYYY-MM-DD，今天至未来七天' },
    start_time: { type: 'string', description: '提议开始时间 HH:MM' },
    end_time: { type: 'string', description: '结束时间 HH:MM，check 必填' },
    activity: { type: 'string', minLength: 1, maxLength: 60, description: '活动名，check 必填' },
    location: { type: 'string', minLength: 1, maxLength: 60, description: '已知地点，check 可填' },
  }, required: ['action', 'date', 'start_time'], additionalProperties: false },
} };

export function getPrivateAppointmentOffer(db, conversationId, userRawId, now = new Date()) {
  // 只承接最近已回复的用户消息。新话题回复后不会再次带出旧提议。
  const row = db.prepare(`
    SELECT tc.result_json FROM private_chat_tool_calls tc
    JOIN private_chat_replies p ON p.user_raw_id=tc.user_raw_id
    JOIN raw_messages r ON r.id=p.raw_id
    WHERE tc.user_raw_id=(
      SELECT u.id FROM raw_messages u
      JOIN private_chat_replies reply ON reply.user_raw_id=u.id
      WHERE u.conversation_id=? AND u.id<? AND reply.raw_id<?
      ORDER BY u.id DESC LIMIT 1
    ) AND trim(r.content)<>'' AND json_valid(tc.result_json)
      AND json_extract(tc.result_json, '$.tool')=?
    ORDER BY tc.id DESC LIMIT 1
  `).get(conversationId, userRawId, userRawId, PRIVATE_APPOINTMENT_TOOL_NAME);
  const offer = row ? JSON.parse(row.result_json).offer : null;
  if (!offer) return null;
  const today = getLocalDateKey(now);
  const minute = now.getHours() * 60 + now.getMinutes();
  if (offer.date < today || (offer.date === today && minuteOf(offer.activity.endTime) <= minute)) return null;
  return offer;
}

function formatPrivateAppointmentOffer(offer) {
  const { date, activity, tentative } = offer;
  const place = activity.location === '未知' ? '' : `，地点是${activity.location}`;
  const state = tentative ? '该天日程当时未生成，时间是暂定的。' : '该时段先前已查过，仍需确认时复核并写入。';
  return `【此前与你商量的时段】${date} ${activity.startTime}–${activity.endTime}，${activity.activity}${place}。${state}`;
}

export function getPrivateAppointmentTurn(db, { conversationId, userRawId, userInput }) {
  if (config.features.schedule === false) return { enabled: false, allowed: false, previousOffer: null, context: '' };
  const previousOffer = getPrivateAppointmentOffer(db, conversationId, userRawId);
  const allowed = Boolean(previousOffer) || matchesAppointmentIntent(userInput);
  const availability = allowed
    ? '【本轮预约】可以在需要核对具体时段时使用预约工具。'
    : '【本轮预约】仅正常聊天，预约工具本轮不可用。';
  const context = previousOffer ? `${availability}\n${formatPrivateAppointmentOffer(previousOffer)}` : availability;
  return { enabled: true, allowed, previousOffer, context };
}

function parseArgs(call) {
  let args = JSON.parse(call.function.arguments);
  if (args && Object.keys(args).length === 1 && Object.hasOwn(args, PRIVATE_APPOINTMENT_TOOL_NAME)) args = args[PRIVATE_APPOINTMENT_TOOL_NAME];
  const keys = ['action', 'date', 'start_time'];
  if (args?.action === 'check') keys.push('end_time', 'activity', 'location');
  if (!args || typeof args !== 'object' || Array.isArray(args) || !Object.keys(args).every(key => keys.includes(key))
    || !['check', 'confirm'].includes(args.action) || typeof args.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(args.date)
    || !Number.isFinite(Date.parse(args.date)) || new Date(args.date).toISOString().slice(0, 10) !== args.date
    || typeof args.start_time !== 'string' || minuteOf(args.start_time) === null) throw new Error('预约参数不合法');
  if (args.action === 'confirm') return args;
  const duration = minuteOf(args.end_time) - minuteOf(args.start_time);
  if (typeof args.end_time !== 'string' || minuteOf(args.end_time) === null || duration <= 0 || duration > 360
    || typeof args.activity !== 'string' || !args.activity.trim() || args.activity.length > 60
    || (args.location !== undefined && (typeof args.location !== 'string' || !args.location.trim() || args.location.length > 60))) {
    throw new Error('需要合法的预约时段和活动名');
  }
  return args;
}

// 全天日程由活动覆盖。共同活动、其他已登记的约定、奇遇和睡眠才是这里不可挪动的占用。
function findAlternative(activity, occupied, earliest) {
  const start = minuteOf(activity.startTime);
  const duration = minuteOf(activity.endTime) - start;
  const busy = occupied.flatMap(intervals).sort(([a], [b]) => a - b);
  let edge = earliest;
  let bestStart = null;
  for (const [from, to] of [...busy, [1439, 1439]]) {
    if (from - edge >= duration) {
      const candidate = Math.max(edge, Math.min(start, from - duration));
      if (bestStart === null || Math.abs(candidate - start) <= Math.abs(bestStart - start)) bestStart = candidate;
    }
    edge = Math.max(edge, to);
  }
  return bestStart === null ? null : { ...activity, startTime: timeOf(bestStart), endTime: timeOf(bestStart + duration) };
}

export function runPrivateAppointment(db, { call, characterId, previousOffer, now = new Date() }) {
  return scheduleAppointment(db, characterId, parseArgs(call), previousOffer, now);
}

// 改期按钮确认后同样复核日期、睡眠、奇遇和固定安排，失败时由外层事务保留旧约。
export function rescheduleAppointment(db, row, date, startTime, now) {
  const duration = minuteOf(row.activity.endTime) - minuteOf(row.activity.startTime);
  const start = minuteOf(startTime);
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date))
    || new Date(date).toISOString().slice(0, 10) !== date || start === null || start + duration > 1439
    || (date === row.target_date && startTime === row.activity.startTime)) {
    return { ok: false, status: 'invalid_date' };
  }
  const activity = { ...row.activity, startTime, endTime: timeOf(start + duration) };
  return scheduleAppointment(db, row.character_id, { action: 'confirm', date, start_time: startTime }, { date, activity }, now);
}

function scheduleAppointment(db, characterId, args, previousOffer, now) {
  const { action, date } = args;
  const today = getLocalDateKey(now);
  const limit = new Date(now);
  limit.setDate(limit.getDate() + MAX_APPOINTMENT_DAYS);
  if (date < today || date > getLocalDateKey(limit)) return { ok: false, status: 'invalid_date' };
  if (config.features.schedule === false) return { ok: false, status: 'unavailable' };
  try { assertScheduleIdle([characterId]); }
  catch (error) {
    if (error.status !== 409) throw error;
    return { ok: false, status: 'unavailable', offer: previousOffer };
  }
  const isToday = date === today;
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() : 0;
  let activity;
  if (action === 'confirm') {
    if (previousOffer?.date !== date || previousOffer.activity.startTime !== args.start_time) {
      return { ok: false, status: 'no_offer', offer: previousOffer };
    }
    activity = previousOffer.activity;
  } else {
    activity = { startTime: args.start_time, endTime: args.end_time, activity: args.activity.trim(),
      location: args.location?.trim() || '未知', replyDelay: 0, tags: ['约定'],
      description: args.activity.trim() };
  }

  const schedule = loadAppointmentSchedule(characterId, date);
  const occupied = [
    ...(schedule || []).filter(a => a?.sharedEventId || a?.replyDelay === -1),
    ...protectedScheduleActivities(db, [characterId], date)[characterId].filter(Boolean),
  ];
  const conflict = occupied.some(a => overlaps(a, activity));
  if (conflict || minuteOf(activity.startTime) < earliest) {
    const alternative = schedule ? findAlternative(activity, occupied, earliest) : null;
    return { ok: false, status: conflict ? 'conflict' : 'past_time', date,
      offer: alternative ? { date, activity: alternative, tentative: false } : null };
  }
  if (!schedule && isToday) return { ok: false, status: 'unavailable', offer: previousOffer };
  if (action === 'check') return { ok: true, status: schedule ? 'available' : 'tentative', offer: { date, activity, tentative: !schedule } };

  const result = bookChatMeetup(characterId, date, activity, now, { notify: false });
  if (result.ok && (result.activity.startTime !== activity.startTime || result.activity.endTime !== activity.endTime)) {
    throw new Error('日程合并改变了双方同意的时段');
  }
  return result.ok
    ? { ok: true, status: result.tentative ? 'tentative_saved' : 'confirmed', date, activity: result.activity }
    : { ok: false, status: 'unavailable', offer: previousOffer };
}

export function createPrivateAppointmentTool(db, { characterId, userRawId, previousOffer, allowed }) {
  function accept(call, assistant) {
    function record(result) {
      const saved = { ...result, tool: PRIVATE_APPOINTMENT_TOOL_NAME };
      recordPrivateChatTool(db, userRawId, call, assistant, saved);
      return saved;
    }
    let result;
    try {
      result = db.transaction(() => record(runPrivateAppointment(db, { call, characterId, previousOffer })))();
    } catch (error) {
      console.warn('[chat] Appointment tool failed:', error.message);
      result = record({ ok: false, status: 'unavailable', offer: previousOffer });
    }
    if (result.status === 'confirmed' || result.status === 'tentative_saved') {
      broadcastScheduleChanged(characterId, result.activity, result.date === getLocalDateKey() ? null : result.date);
    }
    return result;
  }
  return { tool: PRIVATE_APPOINTMENT_TOOL, allowed, accept, replyInstruction: privateAppointmentReplyInstruction, fallbackReply };
}

function privateAppointmentReplyInstruction(result) {
  const offer = result.offer?.activity;
  const time = offer && `${result.offer.date} ${offer.startTime}`;
  switch (result.status) {
    case 'available': return `查到 ${time} 可以安排。按这个时间询问对方是否同意，尚未写入。`;
    case 'conflict':
    case 'past_time': {
      const reason = result.status === 'conflict' ? '这个时段已有安排' : '这个时间已过';
      return offer ? `自然地谢绝原时间（${reason}），问对方 ${time} 是否可以。等待同意，尚未写入。`
        : `自然地谢绝原时间（${reason}），没有查到可用的替代时间，请对方给别的日期或时段。`;
    }
    case 'tentative': return `这天的日程还没出来。跟对方说 ${time} 只能暂定，问对方要不要先暂定。`;
    case 'tentative_saved': return '对方同意的时间已暂记，但那天日程还没生成。只说先暂定这个时间，不能说约好了。';
    case 'confirmed': return '日程已实际写入。现在用角色口吻确认工具返回的日期和开始时间。';
    case 'no_offer': return '没有与本次确认匹配的已查时段。请和对方核对时间，不能说约好了。';
    default: return '这次没能查实或写入预约。用角色口吻说明暂时没法确定，不能说约好了。';
  }
}

function fallbackReply(result) {
  const { offer, date, activity } = result;
  const time = offer && `${offer.date} ${offer.activity.startTime}`;
  switch (result.status) {
    case 'available': return `${time} 我有空，你这个时间方便吗？`;
    case 'conflict':
    case 'past_time': {
      const reason = result.status === 'conflict' ? '那个时间我已经有安排了' : '那个时间已经过了';
      return time ? `${reason}，改到 ${time} 可以吗？` : `${reason}，我们再换个时间吧？`;
    }
    case 'tentative': return `那天的日程还没定，要先把 ${time} 暂定下来吗？`;
    case 'tentative_saved': return `那就先暂定 ${date} ${activity.startTime}，等我那天的安排定下来。`;
    case 'confirmed': return `约好了，${date} ${activity.startTime} 见。`;
    case 'no_offer': return '我们再核对一下时间吧，你说的是哪天几点？';
    default: return '我还得再看一下日程，这个时间先等等。';
  }
}
