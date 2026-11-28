export const FILMS = { youth: '青春定格', prime: '巅峰大劫', final: '终局底片' }

// A negative belongs to the action already taken. Keep its prompt and notes frozen while later years advance.
export function choiceFrame(state, stage, choice) {
  const { life, profile } = state
  const picked = life.choices[stage]
  const age = picked.age
  const log = life.logs.findLast((row) => row.age === age)
  const scene = picked.direction || choice.direction || choice.label
  const action = picked.sceneTags || choice.sceneTags
  const years = age < 13 ? 'child' : age < 18 ? 'teenager' : age < 30 ? 'young adult' :
    age < 55 ? 'mature adult' : age < 65 ? 'middle aged' : 'elderly adult'
  const reaction = state.reactions[stage]
  const prompt = ['solo', years, age + ' years old', action || scene, 'candid cinematic still, analog film',
    '人物：' + state.characterName, profile.appearance?.slice(0, 2400), '入镜行动：' + picked.label].filter(Boolean).join(', ')
  return {
    stage, choiceId: picked.id, choiceLabel: picked.label, track: picked.track || choice.track, scene, age,
    text: log?.text || '',
    deltas: { ...log?.deltas }, tags: [...(life.tags || [])], caption: picked.label,
    portrait: profile.expressions.find((e) => e.key === reaction.emotion)?.url || profile.portrait,
    prompt, status: 'pending', url: ''
  }
}
