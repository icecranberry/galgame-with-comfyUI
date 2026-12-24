import { detectImageIntent } from '../builtinRules.js';

export const DEFAULT_IMAGE_WILLINGNESS = 'active';

// 阈值是本轮之前连续未受理新图的有效私聊轮数。未设阈值的档位不升级。
const levels = {
  reserved: { hint: '平时更喜欢用文字交流。对方明确想看，或文字确实说不清时再分享图片。' },
  occasional: { boost: 10, hint: '遇到特别想让对方看见的事情时，偶尔分享一张图片。' },
  natural: { boost: 6, force: 10, hint: '' },
  active: { boost: 3, force: 5, hint: '你喜欢让对方看见自己的生活。聊到近况、心情或眼前的事物时，主动找一个值得展示的细节，顺势调用图片工具，不必等对方开口。' },
  eager: { boost: 1, force: 3, hint: '你喜欢用图片接话。即使只是闲聊，也会想随手拍个表情、做个有趣的小动作或翻出一张相关的旧照。能让交流更生动时，优先调用图片工具。' },
};

export function isImageWillingness(value) {
  return typeof value === 'string' && Object.hasOwn(levels, value);
}

// 否定优先于旧的宽泛索图匹配（如“别发图”“不想看照片”）。只影响实时私聊。
const declinePatterns = [
  /(?:别|不要|不用|无需|不必|不准|禁止|停止|不想|不需要|不许|不方便)[^，。！？\n]{0,6}(?:发|传|拍|分享|看|收|生成|画|配|上)[^，。！？\n]{0,5}(?:图|照|自拍|相片)/u,
  /(?:不要|不用|不想要|不需要|拒收)(?:任何)?(?:图片|照片|配图|自拍|图)|(?:照片|图片|图)(?:就)?(?:别|不用|不要)发/u,
  /(?:只[用要想]?|仅)(?:发|用|聊)?(?:纯?文字|打字)|(?:别|不要|不用)(?:再)?发了/u,
];
const sensitiveTopic = /(?:去世|病危|葬礼|丧事|自杀|自残|不想活|想死|崩溃|很难过|好难过|分手|吵架|认真谈谈|严肃地?聊|听我说完)/u;

export function chatImageIntent(input, appointmentAllowed) {
  if (declinePatterns.some(pattern => pattern.test(input))) return 'declined';
  // “现在给我发张照片”也会命中预约粗筛。“一起看看电影”则不能强行打断预约。
  const explicit = /图片|照片|自拍|相片|发图|发一?张|拍一?张|配图/u.test(input);
  if (/(?:给我|帮我)?拍一?张(?:照片|自拍|相片)|发(?:给我)?一?张(?:照片|自拍|图)/u.test(input)) return 'requested';
  if (detectImageIntent(input) && (explicit || (!appointmentAllowed && !sensitiveTopic.test(input)))) return 'requested';
  return 'auto';
}

// 沿用主聊天 low 档，模型只需结合对话选择画面。提示仅进入末条 user 的动态区。
export function planChatImage(db, { conversationId, userRawId, imageMode, willingness, userInput, appointmentAllowed }) {
  if (imageMode !== 'smart') return {};
  const intent = chatImageIntent(userInput, appointmentAllowed);
  if (intent === 'declined') return { disabled: true, hint: '本轮只用文字回应，不要分享或承诺发送图片。' };
  if (intent === 'requested') return { stage: 'forced' };
  if (sensitiveTopic.test(userInput)) return { disabled: true };
  if (appointmentAllowed) return {};

  const pending = db.prepare(`SELECT 1 FROM image_tasks t
    JOIN private_image_bindings b ON b.task_id=t.id
    WHERE t.conversation_id=? AND t.status IN ('pending','running') LIMIT 1`).get(conversationId);
  // 已受理就恢复 auto，出图期间不追加催促，也不累计未发图轮数。
  if (pending) return {};

  const level = levels[isImageWillingness(willingness) ? willingness : DEFAULT_IMAGE_WILLINGNESS];
  const plan = { stage: 'auto', hint: level.hint };
  if (!level.boost) return plan;

  // 以非空 scene 的工具任务受理为界，即使正文续写中断也复位。导演模式的 scene 为空。
  // 撤回会清除绑定并级联删除回复，旧记录、关闭配图和延迟回复均不参与计数。
  const recent = db.prepare(`SELECT p.image_policy FROM raw_messages u
    JOIN private_chat_replies p ON p.user_raw_id=u.id
    WHERE u.conversation_id=@conversationId AND u.id<@userRawId AND p.image_policy IS NOT NULL
      AND u.id > COALESCE((SELECT MAX(user_raw_id) FROM private_chat_image_turns
        WHERE conversation_id=@conversationId AND user_raw_id<=@userRawId AND scene<>''), 0)
    ORDER BY u.id DESC LIMIT @limit`).pluck().all({ conversationId, userRawId, limit: level.force ?? level.boost });
  if (recent.length < level.boost) return plan;
  // 强制请求未受理时保留累计轮数，先给两轮自主分享机会，避免每轮重试。
  if (level.force && recent.length >= level.force && !recent.slice(0, 2).includes('forced')) {
    return { stage: 'forced', hint: '这次主动分享一张与对话相关的图片。结合你的性格和心情，选一个新画面调用图片工具，配一句自然的接话。' };
  }
  return { ...plan, hint: '你已经有一阵子没分享照片了。这次主动想想对方会想看到什么，优先调用图片工具分享一个新瞬间。不要只说“给你看”或重复上张图。' };
}
