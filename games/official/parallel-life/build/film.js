export const FILMS = { youth: '青春定格', prime: '巅峰大劫', final: '终局底片' }
// Only life-changing dilemmas are exposed to film, and at most this many per life.
export const FILM_LIMIT = 6

// Event ids carry their content family (t_<track>_, h_<line>_, v_ love), which picks the fallback location print.
function sceneTrack(life, picked) {
  const [, family, name] = picked.eventId.match(/^([thv])_([a-z]+)/) || []
  if (family === 'v') return 'love'
  return family ? name : life.track || ''
}
// A negative belongs to the action already taken. Keep its prompt and notes frozen while later years advance.
export function choiceFrame(state, key) {
  const { life, profile } = state
  const picked = life.choices[key]
  const age = picked.age
  const years = age < 13 ? 'child' : age < 18 ? 'teenager' : age < 30 ? 'young adult' :
    age < 55 ? 'mature adult' : age < 65 ? 'middle aged' : 'elderly adult'
  const reaction = state.reactions[key]
  const fantasy = life.world === 'isekai' ? 'fantasy world' : ''
  const prompt = ['solo', years, age + ' years old', fantasy, picked.scene, 'candid cinematic still, analog film',
    '人物：' + state.characterName, profile.appearance?.slice(0, 2400), '入镜行动：' + picked.label].filter(Boolean).join(', ')
  return {
    stage: key, choiceId: picked.id, choiceLabel: picked.label, scene: picked.scene, age, track: sceneTrack(life, picked),
    situation: picked.situation, text: picked.text, success: picked.success, risky: picked.risky,
    deltas: { ...picked.deltas }, tags: [...picked.gained], caption: picked.label,
    portrait: profile.expressions.find((e) => e.key === reaction?.emotion)?.url || profile.portrait,
    prompt, status: 'pending', url: ''
  }
}
