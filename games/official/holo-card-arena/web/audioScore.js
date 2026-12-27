(function (root) {
  'use strict'

  const BGM_TRACKS = Object.freeze({
    lounge: Object.freeze({ file: 'bgm/lounge.mp3', gain: 0.44, fadeIn: 0.55, fadeOut: 0.70, filterHz: 19500 }),
    battle: Object.freeze({ file: 'bgm/battle.mp3', gain: 0.23, fadeIn: 0.24, fadeOut: 0.36, filterHz: 20500 })
  })

  function sceneTrackId(scene) {
    return scene === 'arena' || scene === 'battle' ? 'battle' : 'lounge'
  }

  function sceneTrack(scene, intense) {
    const id = sceneTrackId(scene)
    const track = { id, ...BGM_TRACKS[id] }
    if (id === 'battle' && intense) track.filterHz = 21500
    return track
  }

  // Linear gains are calibrated for each recording in its actual mix.
  // Times in seconds refer to the original file, even at double battle speed.
  // offset trims leading silence. peak marks the gesture to sync to the stage.
  const entry = (tier, bus) => (name, gain, cooldown, extra) =>
    Object.freeze({ file: `sfx/${name}.ogg`, tier, bus, gain, cooldown, ...extra })
  const ui = entry('boot', 'ui')
  const pack = entry('boot', 'pack')
  const hit = entry('combat', 'combat')
  const cast = entry('skill', 'combat')
  const SFX_MANIFEST = Object.freeze({
    ui_hover: ui('ui_hover', .63, .055),
    ui_click: ui('ui_click', .46, .03, { room: .04 }),
    ui_page: ui('ui_page', .42, .05, { offset: .056 }),
    ui_series: ui('ui_series', .62, .06),
    ui_buy: ui('ui_buy_confirm', .60, .05),
    ui_shuffle: ui('ui_shuffle', .72, .08),
    ui_team_in: ui('ui_team_in', .76, .04, { offset: .09 }),
    ui_team_out: ui('ui_team_out', .62, .04),
    ui_bond: ui('ui_bond', 1.04, .08),
    ui_tired: ui('ui_tired', 1.18, .05),
    ui_glint: pack('ui_glint', .39, .12),

    pack_tear_loop: pack('pack_tear_loop', .59, 0, { offset: .69, peak: .86, highShelfDb: -4 }),
    pack_snap: pack('pack_snap', .77, .05, { offset: .17, duckDb: -2, duckHold: .14 }),
    pack_open: pack('pack_open', .44, .08, { duckDb: -2, duckHold: .22 }),
    pack_deal: pack('pack_deal', 1.14, .035),
    pack_fan: pack('pack_fan', 1.04, .1, { duckDb: -2, duckHold: .23 }),
    card_flip: pack('card_flip', .61, .035, { offset: .023 }),
    card_saber: ui('card_saber', .44, .06, { offset: .065 }),
    card_caster: ui('card_caster', .62, .06, { offset: .04 }),
    card_shielder: ui('card_shielder', .51, .06, { offset: .20 }),
    card_ranger: ui('card_ranger', 1.30, .06),
    card_ex: ui('card_ex', 1.19, .06, { offset: .09 }),

    reveal_new: pack('reveal_new', .72, .06),
    reveal_cutin: pack('reveal_cutin', 1.03, .1, { duckDb: -3, duckHold: .44 }),
    reveal_foil: pack('reveal_foil_glass', 1.07, .06, { peak: .57, duckDb: -4, duckHold: .74 }),
    reveal_break: pack('reveal_break', .36, .08, { peak: .53, duckDb: -4, duckHold: .66 }),
    // Double reveals include the seal, foil and final lock in one voice.
    reveal_foil_break: pack('reveal_foil_break_glass', 1.04, .1, { peak: .68, duckDb: -5.5, duckHold: 1.25 }),
    reveal_double_compact: pack('reveal_double_compact', 1.04, .1, { peak: .408, duckDb: -5.5, duckHold: .85 }),

    // The fanfare hits at 18 ms. Duck through the last brass note after the VS lead-in.
    battle_start: hit('battle_start', .64, .15, { peak: .018, room: .22, duckDb: -9.5, duckHold: 2 }),
    battle_unveil: hit('battle_unveil', .38, .15, { peak: .141 }),
    battle_win: ui('battle_win', .99, .2, { duckDb: -6, duckHold: 1.18 }),
    battle_lose: ui('battle_lose', 1.11, .2, { duckDb: -5, duckHold: .85 }),

    atk_saber: hit('atk_saber', .54, .04, { peak: .03 }),
    atk_caster: hit('atk_caster', 1.12, .04, { peak: .098 }),
    atk_shielder: hit('atk_shielder', .33, .04, { peak: .158 }),
    atk_ranger: hit('atk_ranger', .86, .04, { peak: .027 }),
    atk_ex: hit('atk_ex', .62, .05, { peak: .26 }),

    hit_normal: hit('hit_normal', 1.02, .08, { peak: .228 }),
    hit_normal_1: hit('hit_normal_1', 1.19, .08),
    hit_normal_2: hit('hit_normal_2', 1.06, .08),
    hit_crit: hit('hit_crit', .76, .1, { duckDb: -2.5, duckHold: .17 }),
    hit_advantage: hit('hit_advantage', 1.23, .09),
    hit_block: hit('hit_block', 1.03, .08, { peak: .182 }),
    hit_shield_break: hit('hit_shield_break', 1.03, .11, { peak: .386, duckDb: -3.5, duckHold: .24 }),
    hit_shield_only: hit('hit_shield_only', .83, .11, { peak: .386, duckDb: -3, duckHold: .18 }),
    hit_miss: hit('hit_miss', .76, .08),
    hit_mine: hit('hit_mine', .75, .12, { duckDb: -2, duckHold: .16 }),
    hit_burn: hit('hit_burn', 1.25, .09),
    hit_curse: hit('hit_curse', 1.17, .09),
    hit_cost: hit('hit_cost', .36, .09),
    hit_ko: hit('hit_ko', .83, .14, { duckDb: -4, duckHold: .20 }),
    // Starts on the unfreeze frame. The glass crest is already in the first
    // 45 ms of the mix, followed by the card's first turn through the air.
    hit_ko_release: hit('hit_ko_release', .57, .14, { duckDb: -6, duckHold: .35 }),

    skill_slash: cast('skill_slash', 1.11, .05, { peak: .426 }),
    skill_rift: cast('skill_rift', 1.00, .06, { peak: 1.24, duckDb: -4, duckHold: .5 }),
    skill_flame: cast('skill_flame', 1.14, .05, { peak: .700, duckDb: -3, duckHold: .35 }),
    skill_frost: cast('skill_frost', .93, .05, { peak: .690, duckDb: -3, duckHold: .3 }),
    skill_reap: cast('skill_reap', .91, .05, { peak: .558 }),
    // Status applications skip the lead. Keep the shield bloom and the full
    // reverse bass swell after their respective contact markers.
    skill_buff: cast('skill_force_field', .96, .05, { peak: .165 }),
    skill_debuff: cast('skill_debuff', 1.12, .045, { peak: .216, duckDb: -2, duckHold: .42 }),
    skill_miracle: cast('skill_miracle', .42, .05, { peak: .50, duckDb: -3, duckHold: .38 }),
    // Use one toss up to the result frame. Only the outcome changes recording.
    skill_coin_win: cast('skill_coin_win', .52, .05, { leadKey: 'skill_coin_fail' }),
    skill_coin_fail: cast('skill_coin_fail', 1.15, .05, { peak: .614 }),
    skill_backfire: cast('skill_backfire', .95, .06, { peak: .567 }),
    skill_silence: cast('skill_silence', 1.03, .05, { peak: .746 }),
    skill_pierce: cast('skill_pierce', .98, .04, { peak: .418 }),
    skill_dot: cast('skill_dot', 1.32, .04, { peak: .169 }),
    skill_heal: cast('skill_heal', 1.14, .04, { peak: .235 }),
    skill_berserk: cast('skill_berserk', .36, .05, { peak: .158, highShelfDb: -2 }),
    skill_revive: cast('skill_revive', .46, .06, { peak: .38, duckDb: -3.5, duckHold: .34 }),
    skill_signature: cast('skill_signature', 1.05, .05, { peak: .790, duckDb: -3.5, duckHold: .34 }),
    skill_assist: cast('skill_assist', 1.16, .045, { peak: .198 }),
    skill_combo: cast('skill_combo', .36, .04, { peak: .235, highShelfDb: -2 }),
    skill_tag: cast('skill_tag', 1.28, .045, { peak: .344 }),
    skill_rare_aura: cast('skill_rare_aura', 1.15, .06, { duckDb: -2, duckHold: .38 })
  })

  function orderedLoadList(priorityScene) {
    const firstBgmId = sceneTrackId(priorityScene)
    const tiers = { boot: [], combat: [], skill: [] }
    for (const [key, entry] of Object.entries(SFX_MANIFEST)) {
      tiers[entry.tier].push({ key, file: entry.file })
    }
    const bgms = Object.entries(BGM_TRACKS)
      .sort(([a], [b]) => (a === firstBgmId ? -1 : b === firstBgmId ? 1 : 0))
      .map(([id, spec]) => ({ key: `bgm:${id}`, file: spec.file }))
    return { boot: tiers.boot, combat: tiers.combat, skill: tiers.skill, bgm: bgms }
  }

  const api = Object.freeze({
    BGM_TRACKS,
    SFX_MANIFEST,
    sceneTrackId,
    sceneTrack,
    orderedLoadList
  })

  root.HoloAudioScore = api
  if (typeof module === 'object' && module.exports) module.exports = api
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this))
