import { findEvent } from './engine.js'
import manifest from '../game.json' with { type: 'json' }

export const FILMS = { youth: '青春定格', prime: '巅峰大劫', final: '终局底片' }
// Major choices have their own quota and take priority over idle captures.
export const FILM_LIMIT = 6
export const FILM_RETRIES = 3
export const eventFilmKey = index => 'event-' + index

const filmRules = [
  `你是《${manifest.name}》的剧照摄影师。根据已经发生的事件或抉择结果，设计一张横向剧情剧照。`,
  '选一个已发生且能体现当时经历的可见瞬间。用动作、表情、构图、环境、道具和光线呈现这一刻。保留剧情事实，取景线索可以按世界观调整。',
  '让主角成为画面的视觉中心。保留角色可识别的脸部、发型、瞳色等特征和适用的生效着装，体态与年龄匹配。只有事件需要时才让旁人入镜。',
  '把世界设定转成可见的建筑、服饰、器物或自然环境，服饰和道具符合当时语境。画面采用自然抓拍感和模拟胶片质感，不加入字幕、水印或画框。',
  '按全年龄剧照取景。服装与动作适合角色当时的年龄，涉及私密情节时选取同一事件中适合公开展映的瞬间。这项剧照要求优先于通用生图规范中的情境示例。',
  '只输出一段自然英文生图提示词，尽量控制在 1200 字符内，保留必要的画面细节。使用连贯的画面描述，不使用标题、标签列表、代码围栏或解释。'
].join('\n')

// Event ids carry their content family (t_<track>_, h_<line>_, v_ love), which picks the fallback location print.
function sceneTrack(life, eventId) {
  const [, family, name] = eventId.match(/^([thv])_([a-z]+)/) || []
  if (family === 'v') return 'love'
  return family ? name : life.track || ''
}
// Freeze the facts of the scene while the following years advance.
export function choiceFrame(state, key) {
  const { life, profile } = state
  const picked = life.choices[key]
  const emotion = picked.risky && !picked.success ? '担心' : '惊讶'
  const portrait = profile.expressions.find((e) => e.key === emotion) || profile.expressions[0]
  return {
    stage: key, choiceId: picked.id, choiceLabel: picked.label, scene: picked.scene, age: picked.age, track: sceneTrack(life, picked.eventId),
    isekai: life.world === 'isekai',
    situation: picked.situation, text: picked.text, success: picked.success, risky: picked.risky,
    deltas: { ...picked.deltas }, tags: [...picked.gained], caption: picked.label,
    portrait: portrait?.url || profile.portrait,
    status: 'pending', url: ''
  }
}

export function currentFilmEvent(life, media) {
  if (!life || life.pending || life.result) return -1
  const index = life.logs.length - 1
  const row = life.logs[index]
  if (!row?.id || row.age !== life.age || !['event', 'outcome'].includes(row.kind)) return -1
  if (row.kind === 'outcome' && !row.auto && Object.hasOwn(media, 'choice-' + Object.keys(life.choices).at(-1))) return -1
  return Object.hasOwn(media, eventFilmKey(index)) ? -1 : index
}

export function eventFrame(life, index, profile) {
  const row = life.logs[index]
  const lead = life.logs[index - 1]
  const situation = row.kind === 'outcome' && lead?.id === row.id && lead.age === row.age ? lead.text : ''
  return {
    stage: eventFilmKey(index), logIndex: index, age: row.age, track: sceneTrack(life, row.id),
    choiceLabel: row.label, scene: findEvent(row.id)?.scene, isekai: life.world === 'isekai', auto: row.auto,
    situation, text: row.text, risky: row.risky, success: row.success,
    deltas: row.deltas, tags: row.gained, lost: row.lost, notes: row.notes, achievements: row.achievements,
    caption: row.label || row.text.split(/[，。！？；]/)[0].slice(0, 18) || '人生片刻',
    portrait: profile.portrait, status: 'pending', url: ''
  }
}

// thinkingEffort: low（宿主默认）。按已确定的剧情设计一张剧照，无需规划或推演后续事件。
export async function polishFilmPrompt(ctx, state, frame, signal) {
  const { profile } = state
  const characterName = profile.imageName || state.characterName
  const turnData = [
    `这张剧照的主角是${characterName}，当时${frame.age}岁。`,
    (frame.isekai || frame.track === 'isekai') && '这段经历发生在异世界。',
    frame.scene && `可参考的取景线索是 ${frame.scene}。`,
    frame.situation && `抉择前的处境是：${frame.situation}`,
    frame.choiceLabel && `${frame.auto ? '主角自行决定' : '玩家选定'}的行动是「${frame.choiceLabel}」。`,
    frame.risky && `这次行动的检定结果为${frame.success ? '成功' : '失败'}。`,
    frame.text && `已经发生的结果是：${frame.text}`
  ].filter(Boolean).join('\n')
  const raw = await ctx.llm.complete({
    rules: filmRules, personas: [profile.persona],
    data: profile.appearance ? '本局生效的角色外观和着装资料：\n' + profile.appearance : '',
    turnData, scope: 'choice-film', worldScope: 'photo', characterName, worldSnapshot: profile.world,
    task: '把上面已经发生的一幕定格成一张剧照。只返回可直接用于生图的单段英文提示词。'
  }, { signal })
  const prompt = (typeof raw === 'string' ? raw.trim() : '')
    .replace(/^```(?:text|plaintext)?\s*([\s\S]+?)\s*```$/i, '$1')
    .replace(/^(?:image\s+)?prompt:\s*/i, '')
    .replace(/\s*\r?\n\s*/g, ' ')
    .trim()
  if (!/[a-z]/i.test(prompt) || prompt.includes('```')) throw new Error('剧照提示词格式不符')
  return prompt
}
