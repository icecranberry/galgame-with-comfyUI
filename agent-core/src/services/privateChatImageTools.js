import { chatImageIntent } from './chatImageWillingness.js';
import { normalizePrivateReplyRows } from './privateChatNarration.js';
import { recordUnreadPrivateReply } from './privateChatState.js';
import { getDb } from '../db/index.js';
import { broadcast } from './unifiedStreamBus.js';

export const CHAT_IMAGE_TOOLS = [{ type: 'function', function: {
  name: 'request_chat_image',
  description: `主动向对方分享一张图片，让对方看见你的生活、心情和此刻想展示的样子。你有自己的分享欲：想被关注、想让对方开心、想炫耀小成果、想逗对方或拉近距离，都可以成为发图的理由。主动寻找符合你的人设、当下情绪和关系氛围的分享机会，不必等用户索要图片。
聊到自己的近况、穿搭、食物、风景、正在做的事，或遇到值得展示的表情、动作和小瞬间时，可以顺势主动发图；对方的夸奖、好奇、想念和玩笑也可以激起你的分享欲。即使用户没有提到“图片”“照片”“看看”，只要你此刻想让对方看见，就直接调用。用户明确想看时，积极响应。
决定分享后就在本轮调用，不要只口头说“给你看看”，也不要先问“要不要看”再等待许可。可以配一句符合角色口吻的自然聊天，让图片成为交流的一部分；不必每轮都发，也不要反复分享同一画面。对方回应刚发的照片时，先围绕原图自然接话；只有出现新的可见变化或新的分享对象时，才考虑下一张图，不要照抄最近图片任务的 scene 再调用。用户明确不想收图时尊重其意愿。
你是正在用手机聊天、挑选图片发出的本人。scene 必须用你的第一人称写清“我想发什么、怎么拍的、想让对方看到什么”，不要把自己称为“一位女子”“她”或写成旁观者描写你的小说段落。第一人称是分享者的口吻，不等于每张图都要自拍或都要拍到你。
安排自拍动作时考虑双手实际能做什么：一手持机，另一手做手势，需要抱住的东西可以夹在臂弯或放在腿上；保留对方想看的关键表情、物件和动作。
scene 要自包含：承接这轮及紧邻对话里已经确定的可见细节，例如白T恤、红围巾、杯子颜色；不要只写新动作而漏掉仍在延续的衣着与物件，也不要把这些明确细节换成默认服装或世界观里的泛化装束。
image_source 必须选择：selfie＝此刻用前置镜头或镜子自拍；camera＝此刻用后置镜头拍眼前的事物；album＝翻出以前拍的相册照片；saved＝分享从别处保存的图片。include_self 是布尔值，表示你本人是否在图片里（自拍必须为 true；食物、风景或收藏图通常为 false）。旧照写清当时的场景与拍摄方式；收藏图写清原图的主体和形式，可以是照片、插画等，不要改成你在手机前展示这张图。
参数完整示例：{"image_source":"selfie","include_self":true,"scene":"我想让你看看我刚睡醒的样子。我靠在枕边，单手把手机举到脸上方，用前置镜头近距离拍下我的脸和松散的领口，朝镜头笑一下，只带到身后一点枕头"}。其他完整示例：{"image_source":"camera","include_self":false,"scene":"我把后置镜头朝向刚烤好的饼干，从操作台边近距离拍一块掰开的内馅，我不入镜，想向你炫耀今天的成果"}；{"image_source":"album","include_self":true,"scene":"我想发上次晴天出游时的旧照，那时我穿着白衬衫，在海边举着手机自拍，身后是蓝天和海水"}；{"image_source":"saved","include_self":false,"scene":"我想分享之前存的一张圆脸猫插画，猫缩在纸箱里打瞌睡，简单的浅色背景，看着就让我想起你犯困的样子"}。scene 必须是 1–2000 字符的自然语言画面需求，符合所选来源，说明可见内容、拍摄方式或原图形式及分享心情；有用户要求时准确体现其重点，不写技术 prompt。严格按示例 JSON 格式提交工具参数，必须且只能含 image_source、include_self、scene，不加解释。
每轮最多一张。queued 只表示后台已受理，图片稍后送达，不能宣称已经发送成功或对方已经看见。聊天正文保持角色的自然语言，不暴露工具名、参数或后台流程。`,
  parameters: { type: 'object', properties: {
    image_source: { type: 'string', enum: ['selfie', 'camera', 'album', 'saved'], description: '图片来源：当场自拍、当场后置拍摄、相册旧照、收藏图片。' },
    include_self: { type: 'boolean', description: '角色本人是否入镜；selfie 必须为 true，其他来源按原图实际内容决定。' },
    scene: { type: 'string', minLength: 1, maxLength: 2000, description: '用角色第一人称描述分享意图、画面内容和拍摄方式；旧照交代当时情境，收藏图交代原图形式。' },
  }, required: ['image_source', 'include_self', 'scene'], additionalProperties: false },
} }];

export function validateImageCall(call) {
  if (call.function?.name !== 'request_chat_image') throw new Error('未知工具');
  let args = JSON.parse(call.function.arguments);
  // Some OpenAI-compatible providers wrap native arguments in the function name.
  // Only unwrap this exact envelope; never execute tool-looking chat text.
  if (args && Object.keys(args).length === 1 && Object.hasOwn(args, 'request_chat_image')) args = args.request_chat_image;
  if (!args || Array.isArray(args) || Object.keys(args).length !== 3
      || !Object.keys(args).every(key => ['image_source', 'include_self', 'scene'].includes(key))
      || !['selfie', 'camera', 'album', 'saved'].includes(args.image_source) || typeof args.include_self !== 'boolean'
      || typeof args.scene !== 'string' || !args.scene.trim() || args.scene.length > 2000) {
    throw new Error('必须且只能提供 image_source（selfie/camera/album/saved）、include_self（布尔值）、scene（1–2000 字符）');
  }
  if (args.image_source === 'selfie' && !args.include_self) throw new Error('selfie 自拍必须 include_self=true');
  return { ...args, scene: args.scene.trim() };
}

// Hold only a possible provider marker prefix, not the whole reply. Native tool
// serialization occasionally leaks into content on tool-free continuation.
async function* spokenText(stream) {
  let pending = '';
  for await (const text of stream) {
    pending += text;
    const marker = pending.search(/<[|｜]*DSML[|｜]*/i);
    if (marker >= 0) {
      if (marker) yield pending.slice(0, marker);
      throw Object.assign(new Error('模型把工具协议输出成了聊天正文'), { code: 'CHAT_TOOL_TEXT' });
    }
    const last = pending.lastIndexOf('<');
    const held = last >= 0 && /^<[|｜]*(?:D(?:S(?:M(?:L)?)?)?)?$/i.test(pending.slice(last));
    if (held) { if (last) yield pending.slice(0, last); pending = pending.slice(last); }
    else { yield pending; pending = ''; }
  }
  if (pending) yield pending;
}

function rejectsToolProtocol(error) {
  return [400, 422, 501].includes(error.status)
    && /tool|function.call|unsupported.*(schema|protocol)/i.test(error.message);
}

// A background opener holds its draft so a suggested tool call can be discarded in full.
export async function* streamPrivateChatTools(messages, {
  nativeStream, textStream, accept, record, signal, onUnavailable, skipTools, resume,
  appointment, onDraft, imageMode = 'smart', imagePlan, userInput = '', textOnly = false, ...opts
}) {
  if (resume?.text?.trim()) { signal?.throwIfAborted(); yield resume.text; return; }
  const intent = !imagePlan && imageMode === 'smart' ? chatImageIntent(userInput, appointment?.allowed) : null;
  const smartImages = imageMode === 'smart' && !imagePlan?.disabled && intent !== 'declined';
  let tools = appointment ? [...(smartImages ? CHAT_IMAGE_TOOLS : []), appointment.tool] : CHAT_IMAGE_TOOLS;
  const forceImage = smartImages && !textOnly && !resume && (imagePlan?.stage === 'forced' || intent === 'requested');
  let toolChoice = resume || (!smartImages && !appointment) ? 'none' : 'auto';
  if (forceImage) {
    toolChoice = appointment ? { type: 'function', function: { name: 'request_chat_image' } } : 'required';
  }
  const isAppointment = call => appointment && call.function?.name === appointment.tool.function.name;
  const holdDraft = textOnly || Boolean(appointment?.allowed || (appointment && resume &&
    Object.values(resume.results).some(result => result.tool === appointment.tool.function.name)));
  let assistant = resume?.assistant;
  let visible = false;
  let draft = '';
  try {
    const responseText = async function* () {
      if (resume) { if (assistant?.content) yield assistant.content; return; }
      let started = false;
      while (true) {
        try {
          for await (const event of nativeStream(messages, { ...opts, signal, tools, toolChoice, forceThinking: false })) {
            started = true;
            if (event.type === 'text_delta') yield event.text;
            if (event.type === 'assistant_end') assistant = event.message;
          }
          return;
        } catch (error) {
          // 只在渠道拒绝请求且尚未输出时降级。required 不能误选预约工具。
          if (started || signal?.aborted || !forceImage || !rejectsToolProtocol(error)) throw error;
          if (typeof toolChoice === 'object' && !appointment.allowed) {
            tools = CHAT_IMAGE_TOOLS;
            toolChoice = 'required';
          } else if (toolChoice !== 'auto') {
            toolChoice = 'auto';
          } else throw error;
        }
      }
    };
    for await (const text of spokenText(responseText())) {
      if (holdDraft) {
        draft += text;
        if (!resume && onDraft?.(draft)) return;
      } else {
        visible ||= !!text.trim();
        yield text;
      }
    }
  } catch (error) {
    const rejectedTools = rejectsToolProtocol(error);
    if (!visible && !signal?.aborted && (rejectedTools || (textOnly && error.code === 'CHAT_TOOL_TEXT'))) {
      if (smartImages && toolChoice !== 'none') onUnavailable?.();
      const fallback = textStream(messages, { ...opts, signal });
      yield* (textOnly ? spokenText(fallback) : fallback);
      return;
    }
    throw error;
  }
  signal?.throwIfAborted();
  if (textOnly) {
    // Some providers omit tool definitions from the cached prefix for tool_choice:none.
    // Match the ordinary first request. Never dispatch its calls or publish a draft promising a tool result.
    if (assistant?.tool_calls?.length) yield* spokenText(textStream(messages, { ...opts, signal }));
    else if (draft) yield draft;
    return;
  }
  if (skipTools?.(assistant)) return;
  const calls = toolChoice === 'none' && !resume ? [] : assistant?.tool_calls || [];
  const appointmentCall = holdDraft && calls.some(isAppointment);
  if (!appointmentCall && draft) {
    visible = !!draft.trim();
    yield draft;
  }
  if (!calls.length) return;
  const results = [];
  let appointmentHandled = false;
  let appointmentResult = null;
  for (const call of calls) {
    signal?.throwIfAborted();
    const scheduling = isAppointment(call);
    let result;
    if (resume) result = resume.results[call.id] || { ok: false, error: '该调用未受理，不得重新调用' };
    else if (scheduling && appointment.allowed && !appointmentHandled) {
      appointmentHandled = true;
      result = appointment.accept(call, assistant);
    } else {
      if (scheduling) result = { ok: false, status: appointment.allowed ? 'duplicate' : 'disabled' };
      else {
        try {
          if (!smartImages) throw new Error('本轮灵性配图已关闭');
          result = accept(validateImageCall(call), appointmentCall ? { ...assistant, content: '' } : assistant);
        } catch (error) { result = { ok: false, error: error.message }; }
      }
      record(call, assistant, result);
    }
    if (scheduling && result.status !== 'disabled' && !appointmentResult) appointmentResult = result;
    let replyInstruction;
    if (scheduling) {
      if (result.status === 'disabled') replyInstruction = '本轮预约工具不可用。正常接话，不要确认预约或解释工具。';
      else if (result.status === 'duplicate') replyInstruction = '本次重复预约调用已忽略，请按前一个预约结果回复。';
      else replyInstruction = `忽略调用工具前写的草稿。${appointment.replyInstruction(result)}`;
    }
    results.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify({ ...result,
      reply_instruction: scheduling ? replyInstruction
        : result.status === 'already_shared'
        ? '这张画面已经在前面的消息里分享或正在生成，本轮不重复发图。围绕原图自然接话，不要说又发了一张，不要解释后台状态。'
        : result.ok && result.status !== 'failed'
        ? '图片已在后台受理，无需再次调用。现在只用角色口吻自然接话，表达想分享的内容；不要解释后台状态，不要输出工具协议。'
        : '本轮图片未受理，工具已关闭。只用角色口吻简短说明这次图片没能发出并自然接话，不要再次调用或输出工具协议。',
    }) });
  }
  if (!visible) {
    // Keep the prepared context and provider signatures verbatim; no lorebook reinjection.
    const continuation = [...messages, assistant, ...results];
    const reply = async function* () {
      for await (const event of nativeStream(continuation, { ...opts, signal, tools, toolChoice: 'none', forceThinking: false })) {
        if (event.type === 'text_delta') yield event.text;
      }
    };
    let spoke = false;
    try {
      for await (const text of spokenText(reply())) { spoke ||= !!text.trim(); yield text; }
    } catch (error) {
      if (appointmentResult && !signal?.aborted && !spoke) {
        console.warn('[chat] Appointment reply continuation failed:', error.message);
        yield appointment.fallbackReply(appointmentResult);
        return;
      }
      if (error.code !== 'CHAT_TOOL_TEXT' || signal?.aborted || spoke) throw error;
      // Recover text once without replaying any write or image task.
      yield* spokenText(textStream([...continuation, { role: 'system', content: '刚才的文字回复格式错误。根据已有工具结果按前面的私聊格式自然回应用户，不要调用或模拟工具，禁止输出 DSML、XML、JSON 或后台说明。' }], { ...opts, signal }));
    }
    if (appointmentResult && !spoke) yield appointment.fallbackReply(appointmentResult);
  }
}

export { streamPrivateChatTools as streamPrivateChatImages };

// Resume the accepted native turn with its original signatures and results.
export function getPrivateChatToolResume(db, userRawId, appointmentToolName) {
  const row = db.prepare(`SELECT p.task_id,r.content,t.status FROM private_chat_image_turns p
    JOIN raw_messages r ON r.id=p.raw_id JOIN image_tasks t ON t.id=p.task_id WHERE p.user_raw_id=?`).get(userRawId);
  const accepted = db.prepare(`
    SELECT assistant_json FROM private_chat_tool_calls WHERE user_raw_id=?
      AND (task_id=? OR (json_valid(result_json) AND json_extract(result_json, '$.tool')=?))
    ORDER BY id LIMIT 1
  `).get(userRawId, row?.task_id ?? null, appointmentToolName);
  if (!accepted) return null;
  const calls = db.prepare('SELECT call_id,result_json FROM private_chat_tool_calls WHERE user_raw_id=? AND assistant_json=? ORDER BY id').all(userRawId, accepted.assistant_json);
  return { text: row?.content, assistant: JSON.parse(accepted.assistant_json), results: Object.fromEntries(calls.map(c => {
    const result = JSON.parse(c.result_json);
    if (row && result.task_id === row.task_id) result.status = row.status;
    return [c.call_id, result];
  })) };
}

export function recordPrivateChatTool(db, userRawId, call, assistant, result) {
  db.prepare('INSERT INTO private_chat_tool_calls (user_raw_id,call_id,assistant_json,arguments_json,result_json,task_id) VALUES (?,?,?,?,?,?)')
    .run(userRawId, call.id, JSON.stringify(assistant), call.function.arguments, JSON.stringify(result), result.task_id || null);
}

export function queuePrivateImage(db, { conversationId, userRawId, scene, snapshot, rawId, messageId, execute, notify }) {
  const previous = db.prepare('SELECT * FROM private_chat_image_turns WHERE user_raw_id=?').get(userRawId);
  if (previous) {
    const previousSource = JSON.parse(previous.snapshot_json).imageSource;
    if (previous.scene !== scene || JSON.stringify(previousSource) !== JSON.stringify(snapshot.imageSource)) {
      return { ok: false, error: '每条用户消息最多受理一张图片' };
    }
    return { ok: true, status: 'queued', task_id: previous.task_id };
  }
  // A model may copy the most recent scene verbatim while merely reacting to
  // that photo. Reuse the existing share, without moving it to the new turn.
  const recent = scene && db.prepare(`SELECT p.scene,p.snapshot_json,p.task_id,t.status FROM private_chat_image_turns p
    JOIN image_tasks t ON t.id=p.task_id WHERE p.conversation_id=? ORDER BY p.user_raw_id DESC LIMIT 1`).get(conversationId);
  if (recent && recent.status !== 'failed' && recent.scene === scene
      && JSON.stringify(JSON.parse(recent.snapshot_json).imageSource) === JSON.stringify(snapshot.imageSource)) {
    return { ok: true, status: 'already_shared', task_id: recent.task_id };
  }
  const frozen = structuredClone(snapshot);
  const binding = db.transaction(() => {
    if (!rawId) rawId = db.prepare("INSERT INTO raw_messages (conversation_id,role,content) VALUES (?,'assistant','')").run(conversationId).lastInsertRowid;
    if (!messageId) messageId = db.prepare("INSERT INTO messages (conversation_id,raw_id,role,content,seq) VALUES (?,?,'assistant','',0)").run(conversationId, rawId).lastInsertRowid;
    // Binding lives in the audit table so deleting chat history does not violate image_tasks' edit-task FK.
    const taskId = db.prepare("INSERT INTO image_tasks (conversation_id,prompt_original,prompt_refined,status) VALUES (?,'','','pending')").run(conversationId).lastInsertRowid;
    db.prepare('INSERT INTO private_chat_image_turns (user_raw_id,conversation_id,scene,task_id,raw_id,message_id,snapshot_json) VALUES (?,?,?,?,?,?,?)')
      .run(userRawId, conversationId, scene, taskId, rawId, messageId, JSON.stringify(frozen));
    return { taskId, rawId, messageId };
  })();
  runPrivateImageTask(db, { binding, frozen, execute, notify });
  return { ok: true, status: 'queued', task_id: binding.taskId };
}

export function runPrivateImageTask(db, { binding, frozen, execute, notify }) {
  setImmediate(async () => {
    // 清空或撤回可在受理和执行之间发生。
    if (!db.prepare("SELECT 1 FROM image_tasks WHERE id=? AND status='pending'").get(binding.taskId)) return;
    try {
      await execute(binding, frozen);
    } catch (error) {
      const failed = db.prepare("UPDATE image_tasks SET status='failed', error_message=?, finished_at=datetime('now') WHERE id=?").run(error.message, binding.taskId);
      if (failed.changes) notify('generate_error', { taskId: binding.taskId, error: error.message });
    }
  });
  notify('generate_start', { taskId: binding.taskId, messageId: binding.messageId });
}

export function privateImageNotifier(characterId) {
  return (event, data) => {
    const binding = getDb().prepare(`SELECT p.message_id,p.user_raw_id,r.client_msg_id,t.created_at
      FROM private_image_bindings p
      JOIN messages m ON m.id=p.message_id AND m.conversation_id=p.conversation_id
      JOIN image_tasks t ON t.id=p.task_id AND t.conversation_id=p.conversation_id
      LEFT JOIN raw_messages r ON r.id=p.user_raw_id
      WHERE p.task_id=? AND p.conversation_id=?`).get(data.taskId, `char_${characterId}`);
    if (!binding) return;
    broadcast('private_chat_image', { event, characterId, ...data, messageId: binding.message_id,
      userRawId: binding.user_raw_id, clientMsgId: binding.client_msg_id,
      created_at: binding.created_at.replace(' ', 'T') + '.000Z' });
  };
}

// 已完成的任务保留在相册中。将索引与待处理任务同时移除，迟到的进度和完成事件便无法再命中这轮。
export function clearPrivateImageTurns(db, conversationId, fromRawId = 0) {
  db.prepare(`DELETE FROM image_tasks WHERE conversation_id=? AND status!='done' AND id IN (
    SELECT task_id FROM private_image_bindings WHERE conversation_id=? AND raw_id>=?
  )`).run(conversationId, conversationId, fromRawId);
  db.prepare('DELETE FROM proactive_image_turns WHERE conversation_id=? AND raw_id>=?').run(conversationId, fromRawId);
  db.prepare('DELETE FROM private_chat_image_turns WHERE conversation_id=? AND raw_id>=?').run(conversationId, fromRawId);
  db.prepare(`DELETE FROM private_chat_tool_calls WHERE user_raw_id IN (
    SELECT id FROM raw_messages WHERE conversation_id=? AND id>=?
  )`).run(conversationId, fromRawId);
  // 旧任务曾直接引用气泡。源消息删除时保留相册上的图片与任务元数据。
  db.prepare(`UPDATE image_tasks SET source_msg_id=NULL WHERE source_msg_id IN (
    SELECT id FROM messages WHERE conversation_id=? AND (raw_id>=? OR ?=0)
  )`).run(conversationId, fromRawId, fromRawId);
}

// Re-run a failed share from the snapshot frozen when it was accepted, so the
// retry draws the same scene with the same character and image settings.
export function retryPrivateImage(db, { conversationId, taskId, execute, notify }) {
  const turn = db.prepare(`SELECT p.raw_id,p.message_id,p.snapshot_json,t.prompt_original FROM private_image_bindings p
    JOIN image_tasks t ON t.id=p.task_id AND t.conversation_id=p.conversation_id
    JOIN messages m ON m.id=p.message_id AND m.conversation_id=p.conversation_id
    WHERE p.task_id=? AND p.conversation_id=?`).get(taskId, conversationId);
  if (!turn) return { ok: false, status: 404, error: '找不到这张图片' };
  const frozen = JSON.parse(turn.snapshot_json);
  const reset = db.prepare("UPDATE image_tasks SET status='pending', error_message=NULL, finished_at=NULL WHERE id=? AND status='failed'").run(taskId);
  if (!reset.changes) return { ok: false, status: 409, error: '这张图片没有失败，不能重试' };
  const binding = { taskId, rawId: turn.raw_id, messageId: turn.message_id, prompt: turn.prompt_original || '' };
  runPrivateImageTask(db, { binding, frozen, execute, notify });
  return { ok: true };
}

// A queued picture and its spoken reply are one assistant turn. Preserve the
// image carrier ID even if generation finishes before the text continuation.
export function getSavedPrivateChatReply(db, userRawId) {
  const row = db.prepare(`SELECT p.raw_id, c.display_name FROM private_chat_replies p JOIN raw_messages r ON r.id=p.raw_id
    LEFT JOIN characters c ON r.conversation_id='char_' || c.id WHERE p.user_raw_id=?`).get(userRawId);
  if (!row) return null;
  const parts = db.prepare(`SELECT id,raw_id,role,content,images,speaker FROM messages WHERE raw_id=?
    AND id NOT IN (SELECT message_id FROM private_chat_image_turns WHERE user_raw_id=?) ORDER BY seq,id`).all(row.raw_id, userRawId);
  const saved = normalizePrivateReplyRows(parts, row.display_name)
    .map(m => ({ id: m.id, p: { content: m.content, speaker: m.speaker, images: JSON.parse(m.images || '[]') } }));
  return { rawId: row.raw_id, saved, lastMessageId: saved.at(-1)?.id };
}

export function savePrivateChatReply(db, { characterId, conversationId, userRawId, content, segments, emptyImageCarrier = false, imageStage = null }) {
  return db.transaction(() => {
    const completed = getSavedPrivateChatReply(db, userRawId);
    if (completed) return completed;
    const binding = db.prepare('SELECT raw_id,message_id FROM private_chat_image_turns WHERE user_raw_id=?').get(userRawId);
    let rawId = binding?.raw_id;
    if (rawId && db.prepare('SELECT content FROM raw_messages WHERE id=?').get(rawId)?.content?.trim()) {
      const saved = db.prepare('SELECT id,content,images,speaker FROM messages WHERE raw_id=? AND id<>? ORDER BY seq,id').all(rawId, binding.message_id)
        .map((m, index) => ({ id: m.id, p: { ...segments[index], content: m.content, speaker: m.speaker, images: JSON.parse(m.images || '[]') } }));
      return { rawId, saved, lastMessageId: saved.at(-1)?.id || binding.message_id };
    }
    if (rawId) db.prepare('UPDATE raw_messages SET content=? WHERE id=?').run(content, rawId);
    else rawId = db.prepare("INSERT INTO raw_messages(conversation_id,role,content) VALUES (?,'assistant',?)").run(conversationId, content).lastInsertRowid;
    const parts = segments.length || binding ? segments : [{ content: emptyImageCarrier ? '' : '...', images: [] }];
    const insert = db.prepare("INSERT INTO messages(conversation_id,raw_id,role,content,images,seq,speaker) VALUES (?,?,'assistant',?,?,?,?)");
    const saved = parts.map((p, seq) => ({ p, id: insert.run(conversationId, rawId, p.content, p.images.length ? JSON.stringify(p.images) : null, seq, p.speaker || null).lastInsertRowid }));
    if (binding) db.prepare('UPDATE messages SET seq=? WHERE id=?').run(parts.length, binding.message_id);
    db.prepare('INSERT INTO private_chat_replies(user_raw_id,raw_id,image_policy) VALUES (?,?,?)')
      .run(userRawId, rawId, imageStage);
    if (characterId) recordUnreadPrivateReply(db, characterId, rawId);
    return { rawId, saved, lastMessageId: saved.at(-1)?.id || binding?.message_id };
  })();
}
