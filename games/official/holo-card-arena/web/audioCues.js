(function (root) {
  'use strict'

  // Skill slots are stable across card-specific names and saved battles.
  const skillFamilies = Object.freeze({
    // N tier
    n_01: 'combo', n_02: 'tag', n_03: 'shield', n_04: 'tag', n_05: 'pierce',
    n_06: 'assist', n_07: 'coin', n_08: 'heal', n_09: 'coin', n_10: 'assist',
    n_11: 'pierce', n_12: 'assist', n_13: 'berserk', n_14: 'debuff', n_15: 'tag',
    // R tier
    r_01: 'combo', r_02: 'coin', r_03: 'coin', r_04: 'reap', r_05: 'coin',
    r_06: 'combo', r_07: 'tag', r_08: 'berserk', r_09: 'assist', r_10: 'dot',
    r_11: 'pierce', r_12: 'shield', r_13: 'coin', r_14: 'combo', r_15: 'debuff',
    // SR tier
    sr_01: 'silence', sr_02: 'revive', sr_03: 'pierce', sr_04: 'combo', sr_05: 'tag',
    sr_06: 'combo', sr_07: 'flame', sr_08: 'debuff', sr_09: 'coin', sr_10: 'buff',
    sr_11: 'berserk', sr_12: 'coin', sr_13: 'dot', sr_14: 'coin', sr_15: 'debuff',
    // SSR tier
    ssr_01: 'force_field', ssr_02: 'pierce', ssr_03: 'heal', ssr_04: 'frost',
    ssr_05: 'flame', ssr_06: 'signature', ssr_07: 'force_field', ssr_08: 'combo',
    ssr_09: 'pierce', ssr_10: 'assist', ssr_11: 'signature', ssr_12: 'reap',
    ssr_13: 'debuff',
    // UR tier
    ur_01: 'reap', ur_02: 'slash', ur_03: 'force_field', ur_04: 'signature',
    ur_05: 'miracle', ur_06: 'miracle', ur_07: 'slash', ur_08: 'berserk',
    ur_09: 'miracle', ur_10: 'rift', ur_11: 'silence'
  })
  // Saved replays keep their original cast titles after a skill slot is updated.
  const legacySrFamilies = new Map(Object.entries({
    戒律沉默: 'berserk', 血怒狂战: 'dot', 破甲突刺: 'silence', 先手压制: 'coin', 铁壁反震: 'assist',
    追击连斩: 'shield', 炙热烙印: 'pierce', 见切反击: 'debuff', 弱点狙击: 'heal', 战意高昂: 'debuff',
    护盾冲击: 'combo', 精准截击: 'berserk', 连环爆破: 'tag', 稳扎稳打: 'combo', 缚影咒: 'debuff'
  }))

  function skillCategory(id, cast, event) {
    const name = String(cast?.title || cast?.name || '')
    if (name === '华彩庇护' || name === '星穹降临') return 'force_field'
    if (event?.cue === 'backfire') return 'backfire'
    if (cast && cast.gambleWon === false) return 'coin_fail'
    if (cast && cast.gambleWon === true) return 'coin_win'
    if (event?.cue === 'coin') return event.result === 'fail' ? 'coin_fail' : 'coin_win'
    if (event?.type === 'revive') return 'revive'
    if (event?.type === 'seal' || event?.type === 'silence' || event?.type === 'stun' || event?.type === 'sleep') return 'silence'
    // A cast can be attached to a different fighter's hit. Only classify the
    // caster's own action by its outcome. Ongoing damage has its own contact cue.
    if (cast?.actor && cast.actor === event?.target && event.actor !== event.target &&
        (id === 'ur_01' || id === 'ur_10')) return 'revive'
    if (event && event.actor === cast?.actor) {
      if (event.ward) return 'force_field'
      if (id === 'sr_02' && event.damage && event.actor !== event.target) return 'slash'
      if (event.cue === 'status' && ['ur_04', 'ur_07', 'ur_11'].includes(id)) return 'buff'
    }
    const base = legacySrFamilies.get(name) || skillFamilies[id]
    if (base === 'coin') return event?.result === 'fail' ? 'coin_fail' : 'coin_win'
    if (base === 'shield') return cast?.rarity === 'SSR' || cast?.rarity === 'UR' ? 'signature' : 'buff'
    if (base) return base
    if (/封|禁|睡|晕|默/.test(name)) return 'silence'
    if (/愈|奶|血|复|泉/.test(name)) return 'heal'
    if (/币|掷|骰/.test(name)) return 'coin_win'
    if (/破|穿|锐|刺/.test(name)) return 'pierce'
    if (/狂|燃|血怒|暴/.test(name)) return 'berserk'
    if (/援|护|卫|替/.test(name)) return 'assist'
    return 'tag'
  }

  const UI_CUE_MAP = Object.freeze({
    hover: 'ui_hover',
    button: 'ui_click',
    page: 'ui_page',
    series: 'ui_series',
    buy: 'ui_buy',
    shuffle: 'ui_shuffle',
    'team-in': 'ui_team_in',
    'team-out': 'ui_team_out',
    bond: 'ui_bond',
    tired: 'ui_tired',
    glint: 'ui_glint',
    snap: 'pack_snap',
    open: 'pack_open',
    win: 'battle_win',
    lose: 'battle_lose'
  })

  const ATTACK_CUE_MAP = Object.freeze({
    saber: 'atk_saber',
    caster: 'atk_caster',
    shielder: 'atk_shielder',
    ranger: 'atk_ranger',
    ex: 'atk_ex'
  })

  const CARD_CLASS_CUE_MAP = Object.freeze({
    saber: 'card_saber',
    caster: 'card_caster',
    shielder: 'card_shielder',
    ranger: 'card_ranger',
    ex: 'card_ex'
  })

  const SKILL_CUE_MAP = Object.freeze({
    slash: 'skill_slash',
    rift: 'skill_rift',
    flame: 'skill_flame',
    frost: 'skill_frost',
    reap: 'skill_reap',
    buff: 'skill_buff',
    debuff: 'skill_debuff',
    debuff_chill: 'skill_debuff',
    miracle: 'skill_miracle',
    miracle_wave: 'skill_miracle',
    coin_win: 'skill_coin_win',
    coin_flip_win: 'skill_coin_win',
    coin_fail: 'skill_coin_fail',
    coin_flip_fail: 'skill_coin_fail',
    backfire: 'skill_backfire',
    silence: 'skill_silence',
    silence_seal: 'skill_silence',
    pierce: 'skill_pierce',
    pierce_strike: 'skill_pierce',
    dot: 'skill_dot',
    dot_aura: 'skill_dot',
    heal: 'skill_heal',
    heal_cleanse: 'skill_heal',
    berserk: 'skill_berserk',
    berserk_rage: 'skill_berserk',
    revive: 'skill_revive',
    revive_phoenix: 'skill_revive',
    signature: 'skill_signature',
    signature_burst: 'skill_signature',
    force_field: 'skill_buff',
    assist: 'skill_assist',
    team_assist: 'skill_assist',
    combo: 'skill_combo',
    combo_ultimate: 'skill_combo',
    shield: 'skill_buff',
    shield_wall: 'skill_buff',
    tag: 'skill_tag',
    tag_in: 'skill_tag'
  })

  // All card flips share one uniform physical card stock sound regardless of rarity/foil
  function cardFoleySpec(rarity, foil, action) {
    if (action === 'deal') return { cueKey: 'pack_deal', gainScale: 0.92, pitchOffset: 0 }
    if (action === 'break') return { cueKey: 'reveal_break', gainScale: 1.0, pitchOffset: 0 }
    if (action === 'hover') return { cueKey: 'card_flip', gainScale: 0.34, pitchOffset: 0.08 }
    if (action === 'back' || action === 'exit') return { cueKey: 'card_flip', gainScale: 0.88, pitchOffset: -0.05 }
    return { cueKey: 'card_flip', gainScale: 1.0, pitchOffset: 0.02 }
  }

  function resolveUiCue(kind) {
    return UI_CUE_MAP[kind] || 'ui_click'
  }

  function resolveAttackCue(kind) {
    return ATTACK_CUE_MAP[kind] || 'atk_saber'
  }

  function resolveCardClassCue(classId) {
    return CARD_CLASS_CUE_MAP[classId] || 'card_saber'
  }

  function resolveSkillCue(kind) {
    return SKILL_CUE_MAP[kind] || 'skill_tag'
  }

  const api = Object.freeze({
    skillFamilies,
    skillCategory,
    UI_CUE_MAP,
    ATTACK_CUE_MAP,
    CARD_CLASS_CUE_MAP,
    SKILL_CUE_MAP,
    cardFoleySpec,
    resolveUiCue,
    resolveAttackCue,
    resolveCardClassCue,
    resolveSkillCue
  })

  root.HoloCues = api
  if (typeof module === 'object' && module.exports) module.exports = api
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this))
