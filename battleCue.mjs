const classCue = { saber: 'melee', shielder: 'melee', ranger: 'ranged', caster: 'magic', ex: 'phase' }

export function battleCue(e) {
  if (e.type === 'reflect') return 'reflect'
  if (e.cue) return e.cue
  if (['heal', 'relay', 'skip'].includes(e.type)) return e.type
  if (['burn', 'mine', 'poison'].includes(e.type) || e.type === 'skill' && e.text?.includes('延时雷引爆')) return 'dot'
  if (e.type === 'overheat' || !(e.damage || e.absorbed || e.type === 'dodge')) return 'status'
  if (e.actor === e.target) return 'dot'
  if (e.type === 'burst') return 'magic'
  return classCue[e.actorClass] || 'melee'
}
