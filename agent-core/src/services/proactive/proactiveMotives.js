import { getFreshUnsharedDream } from '../dreamService.js';
import { getCurrentWeather } from '../timeLight.js';
import { keepsakeMotive } from '../keepsakeStore.js';

const MORNING = [6, 7, 8, 9, 10];
const AFTERNOON = [13, 14, 15, 16, 17];
const NIGHT = [21, 22, 23, 0, 1, 2];

const HOSTILE_MOTIVES = [
  { id: 'explanation', name: '讨个说法', desc: '只挑已有来由的疑问。没打算和解，简短说清你想问的事。' },
  { id: 'curt_question', name: '冷淡一问', desc: '你有件小事需要确认，问完就好，保持距离。' },
  { id: 'skepticism', name: '说句质疑', desc: '某个细节让你不太认同，只提你的疑点，不装亲近。' },
  { id: 'nitpick', name: '随口挑刺', desc: '你碰见一件看不惯的小事，忍不住说上一句，语气依你对对方的态度。' },
];

const MOTIVES = [
  { id: 'recommendation', name: '发现好东西', desc: '遇到一样对方可能喜欢的东西，随口推荐。' },
  { id: 'advice', name: '需要建议', desc: '你遇到一个小困扰，想听听对方的看法。' },
  { id: 'weather', name: '天气感叹', desc: '说说此时当地天气给你的感受。', allowImage: true },
  { id: 'observation', name: '分享见闻', desc: '你刚发现了一件有意思的小事，觉得值得讲给对方听。', allowImage: true },
  { id: 'curiosity', name: '好奇提问', desc: '突然有点好奇对方的一个喜好，把问题控制在目前关系允许的范围内。' },
  { id: 'good_morning', name: '早安', desc: '顺着早晨的情境自然打声招呼。', hours: MORNING },
  { id: 'afternoon_break', name: '午后小憩', desc: '趁午后的空隙分享眼前一件小事。', hours: AFTERNOON, allowImage: true },
  { id: 'good_night', name: '晚安', desc: '夜深了，留一句简短的问候，别预设对方已经睡了。', hours: NIGHT },
  { id: 'food', name: '分享美食', desc: '你想给对方看看一种食物，或者说说为什么喜欢它。', minAffinity: 60, allowImage: true },
  { id: 'vent', name: '一起吐槽', desc: '遇到了令人无语的小插曲，想找懂你笑点的人说说。', minAffinity: 60 },
  { id: 'memory', name: '回忆往事', desc: '从你们确实有过的互动里挑一段小事，再聊一句。', minAffinity: 60 },
  { id: 'gossip', name: '八卦分享', desc: '遇到有意思的谈资，想拉对方一起聊聊。', minAffinity: 60 },
  { id: 'reminded', name: '突然想起', desc: '一首歌、一个地方或一句话让你想到对方。', minAffinity: 60 },
  { id: 'prank', name: '恶作剧', desc: '用一句出其不意的怪话逗对方，看看对方怎么接。', minAffinity: 60 },
  { id: 'secret', name: '分享秘密', desc: '想说一件平常不会告诉别人的小秘密。', minAffinity: 70 },
  { id: 'comfort', name: '需要开导', desc: '你有件堵在心里的小事，想找信任的人听一听。', minAffinity: 70 },
  { id: 'uncertainty', name: '聊聊困惑', desc: '说说你最近拿不定主意的一件事。', minAffinity: 70 },
  { id: 'achievement', name: '分享小成就', desc: '你刚做好了一件小事，很想让对方知道。', minAffinity: 70, allowImage: true },
  { id: 'casual_chat', name: '突然想聊天', desc: '没有什么特别的事，只是刚好想和对方聊两句。', minAffinity: 70 },
  { id: 'hangout', name: '一起消磨时间', desc: '你有点空闲，邀对方一起做件轻松的小事。', minAffinity: 70, allowImage: true },
  { id: 'vulnerability', name: '展示不完美的一面', desc: '你今天做了件有点丢脸的小事，也愿意让对方知道。', minAffinity: 85 },
  { id: 'affection', name: '撒娇', desc: '用你们熟悉的方式亲昵地撒个娇。', minAffinity: 85, requiresOath: true },
  { id: 'flirty_photo', name: '悄悄分享照片', desc: '用一张私人的照片暗示你此刻有多想对方。', minAffinity: 85, requiresOath: true, allowImage: true },
  { id: 'late_night_flirt', name: '睡前撩拨', desc: '夜深了，想和对方说一句只有你们之间才会说的悄悄话。', minAffinity: 85, requiresOath: true, hours: NIGHT, allowImage: true },
];

function recentMotiveIds(raw) {
  try {
    const ids = JSON.parse(raw);
    return Array.isArray(ids) ? ids.slice(-3) : [];
  } catch { return []; }
}

/** 与消息同事务提交，失败或资格变更的开场不占用近期动机。 */
export function recordProactiveMotive(db, characterId, motiveId) {
  const raw = db.prepare('SELECT last_proactive_motives FROM characters WHERE id = ?').pluck().get(characterId);
  const ids = [...recentMotiveIds(raw), motiveId].slice(-3);
  db.prepare('UPDATE characters SET last_proactive_motives = ? WHERE id = ?').run(JSON.stringify(ids), characterId);
}

function bridgeFor(lastUser, lastAssistant, streak, now) {
  if (lastAssistant && (!lastUser || lastAssistant.id > lastUser.id)) {
    return streak >= 2
      ? '前几次都是你先发，对方一直没回复。留一句轻巧的话，给对方空间，不催问。'
      : '上一条是你自己发的，对方还没回复。换个轻巧的角度或新话题，不替对方编回应。';
  }
  if (!lastUser) return '这是第一次私聊，按你们已有的关系自然开口。';
  const hours = (now - Date.parse(lastUser.created_at.replace(' ', 'T') + 'Z')) / 3_600_000;
  if (hours < 2) return '对方刚才说过话，可以顺着那句话轻轻接一句，再带出当下想到的事。';
  if (hours < 24) return '之前是对方最后发话。可以顺带呼应那句话，自然转入这次的话题。';
  return '距对方上次发言已有一段时间，从当下说起；有自然关联时再提旧话题。';
}

function situationalMotives(db, characterId, lastChatAt, lastAssistantAt, now) {
  const event = db.prepare(`
    SELECT title, summary FROM event_history WHERE character_id = ?
      AND engaged = 1 AND outcome = 'completed'
      AND datetime(ended_at) BETWEEN datetime(?, '-2 hours') AND datetime(?)
      AND datetime(ended_at) > ?
    ORDER BY ended_at DESC, id DESC LIMIT 1
  `).get(characterId, now, now, lastChatAt);
  const moment = db.prepare(`
    SELECT p.content AS post, c.content AS comment FROM moment_posts p
    JOIN moment_comments c ON c.post_id = p.id AND c.author_type = 'user'
    WHERE p.character_id = ? AND p.status = 'done'
      AND datetime(p.created_at) BETWEEN datetime(?, '-2 hours') AND datetime(?)
      AND datetime(c.created_at) > ? AND datetime(c.created_at) <= datetime(?)
    ORDER BY c.created_at DESC, c.id DESC LIMIT 1
  `).get(characterId, now, now, lastAssistantAt, now);
  const choices = [];
  if (event) choices.push({ id: 'recent_event', name: '回味刚才的事', desc: `想起刚结束的奇遇「${event.title}」。${event.summary || ''}`, weight: 4 });
  if (moment) choices.push({ id: 'moment_comment', name: '延续朋友圈话题', desc: `你发过「${moment.post}」，对方评论了「${moment.comment}」。想就这件事私下聊一句。`, weight: 4 });
  return choices;
}

function weightedChoice(pool, recent) {
  const fresh = pool.filter(m => !recent.includes(m.id));
  const choices = fresh.length ? fresh : pool;
  let n = Math.random() * choices.reduce((sum, m) => sum + (m.weight ?? 1), 0);
  for (const motive of choices) {
    n -= motive.weight ?? 1;
    if (n < 0) return motive;
  }
  return choices.at(-1);
}

export function chooseProactiveMotive(db, character, { affinity, isOath, now = new Date() }) {
  const last = db.prepare(`SELECT id, datetime(created_at) AS created_at FROM raw_messages
    WHERE conversation_id = ? AND role = ? ORDER BY id DESC LIMIT 1`);
  const conversationId = `char_${character.id}`;
  const lastUser = last.get(conversationId, 'user');
  const lastAssistant = last.get(conversationId, 'assistant');
  const lastChatAt = [lastUser?.created_at, lastAssistant?.created_at].filter(Boolean).sort().at(-1) || '';
  const hour = now.getHours();
  const conditions = getCurrentWeather(hour);
  const weather = conditions ? [conditions.weather, conditions.temperature, conditions.windSpeed].filter(Boolean).join('、') : '';
  const freshDream = affinity >= 60 && getFreshUnsharedDream(character.id);
  const sharedDream = freshDream && Math.random() < 0.6 ? freshDream : null;
  let motive;
  if (sharedDream) {
    motive = { id: 'real_dream', name: '做了个梦', desc: `你想分享真正做过的这个梦：「${sharedDream.content}」。`, allowImage: true };
  } else {
    let pool = HOSTILE_MOTIVES;
    if (affinity >= 40) {
      pool = MOTIVES.filter(m => affinity >= (m.minAffinity ?? 40) && (!m.requiresOath || isOath)
        && (!m.hours || m.hours.includes(hour)) && (m.id !== 'weather' || weather));
      if (/雨|雪|大风|风挺大|风特别大|风大得吓人|冻死人|特别冷|热死了|热得融化/.test(weather)) {
        pool = pool.map(m => m.id === 'weather' ? { ...m, weight: 2.5 } : m);
      }
      pool.push(...situationalMotives(db, character.id, lastChatAt, lastAssistant?.created_at || '', now.toISOString()));
    }
    const recent = recentMotiveIds(character.last_proactive_motives);
    // low：沿用原主动聊天的短句生成和频率，纪念物不另起发送任务。
    const reminder = affinity >= 40 && !recent.includes('keepsake') && keepsakeMotive(db, character.id, now);
    motive = reminder || weightedChoice(pool, recent);
  }
  return {
    motive: { id: motive.id, name: motive.name, desc: motive.desc, allowImage: !!motive.allowImage },
    ...(motive.keepsakeId ? { keepsakeId: motive.keepsakeId } : {}),
    sharedDream, weather,
    bridgeHint: bridgeFor(lastUser, lastAssistant, character.proactive_streak, now),
    lastUserAt: lastUser?.created_at || null, lastAssistantAt: lastAssistant?.created_at || null,
  };
}
