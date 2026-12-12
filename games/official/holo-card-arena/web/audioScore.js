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

  const normalHit = { tier: 'combat', bus: 'combat', gain: 0.84, attack: 0.002, tailGain: 0.72, maxDuration: 0.30, jitter: 0.025, room: 0.08, cooldown: 0.09 }
  const SFX_MANIFEST = Object.freeze({
    // Seconds into the existing decoded files: offset skips quiet lead-in;
    // peak marks the measured accent for synchronization without changing pitch.
    ui_hover: { file: 'sfx/ui_hover.ogg', tier: 'boot', bus: 'ui', gain: 0.24, jitter: 0.04, room: 0, cooldown: 0.055 },
    ui_click: { file: 'sfx/ui_click.ogg', tier: 'boot', bus: 'ui', gain: 0.46, jitter: 0.03, room: 0.04, cooldown: 0.03 },
    ui_page: { file: 'sfx/ui_page.ogg', tier: 'boot', bus: 'ui', gain: 0.48, jitter: 0.04, room: 0.05, cooldown: 0.05 },
    ui_series: { file: 'sfx/ui_series.ogg', tier: 'boot', bus: 'ui', gain: 0.50, jitter: 0.03, room: 0.08, cooldown: 0.06 },
    ui_buy: { file: 'sfx/ui_buy_confirm.ogg', tier: 'boot', bus: 'ui', gain: 0.72, jitter: 0.01, room: 0.12, cooldown: 0.05 },
    ui_shuffle: { file: 'sfx/ui_shuffle.ogg', tier: 'boot', bus: 'ui', gain: 0.52, jitter: 0.03, room: 0.08, cooldown: 0.08 },
    ui_team_in: { file: 'sfx/ui_team_in.ogg', tier: 'boot', bus: 'ui', gain: 0.54, offset: 0.09, jitter: 0.04, room: 0.06, cooldown: 0.04 },
    ui_team_out: { file: 'sfx/ui_team_out.ogg', tier: 'boot', bus: 'ui', gain: 0.48, jitter: 0.04, room: 0.05, cooldown: 0.04 },
    ui_bond: { file: 'sfx/ui_bond.ogg', tier: 'boot', bus: 'ui', gain: 0.56, jitter: 0.02, room: 0.16, cooldown: 0.08 },
    ui_tired: { file: 'sfx/ui_tired.ogg', tier: 'boot', bus: 'ui', gain: 0.46, jitter: 0.03, room: 0.05, cooldown: 0.06 },
    ui_glint: { file: 'sfx/ui_glint.ogg', tier: 'boot', bus: 'pack', gain: 0.36, peak: 0.14, jitter: 0.05, room: 0.14, cooldown: 0.12 },

    pack_tear_loop: { file: 'sfx/pack_tear_loop.ogg', tier: 'boot', bus: 'pack', gain: 0.58, highShelfDb: -4, jitter: 0, room: 0.06, cooldown: 0 },
    pack_snap: { file: 'sfx/pack_snap.ogg', tier: 'boot', bus: 'pack', gain: 0.72, offset: 0.17, jitter: 0.03, room: 0.10, cooldown: 0.05 },
    pack_open: { file: 'sfx/pack_open.ogg', tier: 'boot', bus: 'pack', gain: 0.68, jitter: 0.02, room: 0.18, cooldown: 0.08 },
    pack_deal: { file: 'sfx/pack_deal.ogg', tier: 'boot', bus: 'pack', gain: 0.52, jitter: 0.06, room: 0.08, cooldown: 0.035 },

    // Uniform physical card flip for all cards + per-class sound when clicking into a card
    card_flip: { file: 'sfx/card_flip.ogg', tier: 'boot', bus: 'pack', gain: 0.54, jitter: 0.035, room: 0.08, cooldown: 0.04 },
    card_saber: { file: 'sfx/card_saber.ogg', tier: 'boot', bus: 'ui', gain: 0.60, cooldown: 0.06 },
    card_caster: { file: 'sfx/card_caster.ogg', tier: 'boot', bus: 'ui', gain: 0.88, cooldown: 0.06 },
    card_shielder: { file: 'sfx/card_shielder.ogg', tier: 'boot', bus: 'ui', gain: 0.42, offset: 0.20, cooldown: 0.06 },
    card_ranger: { file: 'sfx/card_ranger.ogg', tier: 'boot', bus: 'ui', gain: 0.95, cooldown: 0.06 },
    card_ex: { file: 'sfx/card_ex.ogg', tier: 'boot', bus: 'ui', gain: 1.25, cooldown: 0.06 },

    // Reveal stingers: new, foil (渡闪), break (界限突破), and simultaneous foil + break
    reveal_new: { file: 'sfx/reveal_new.ogg', tier: 'boot', bus: 'pack', gain: 0.64, jitter: 0.02, room: 0.18, cooldown: 0.06 },
    reveal_foil: { file: 'sfx/reveal_foil_glass.ogg', tier: 'boot', bus: 'pack', gain: 0.84, peak: 0.46, jitter: 0.015, room: 0.24, cooldown: 0.06, duckDb: -4.5, duckHold: 0.35 },
    reveal_break: { file: 'sfx/reveal_break.ogg', tier: 'boot', bus: 'pack', gain: 0.48, peak: 0.53, jitter: 0.01, room: 0.24, cooldown: 0.08, duckDb: -6.0, duckHold: 0.40 },
    reveal_foil_break: { file: 'sfx/reveal_foil_break_glass.ogg', tier: 'boot', bus: 'pack', gain: 1.02, peak: 0.46, jitter: 0.01, room: 0.28, cooldown: 0.10, duckDb: -7.5, duckHold: 0.55 },

    battle_start: { file: 'sfx/battle_start.ogg', tier: 'boot', bus: 'combat', gain: 0.70, jitter: 0.01, room: 0.22, cooldown: 0.15, duckDb: -9.5, duckHold: 0.42 },
    battle_win: { file: 'sfx/battle_win.ogg', tier: 'boot', bus: 'ui', gain: 0.78, jitter: 0.01, room: 0.24, cooldown: 0.20, duckDb: -7, duckHold: 0.45 },
    battle_lose: { file: 'sfx/battle_lose.ogg', tier: 'boot', bus: 'ui', gain: 0.68, jitter: 0.01, room: 0.22, cooldown: 0.20, duckDb: -6, duckHold: 0.40 },

    // Distinct per-class basic attacks
    atk_saber: { file: 'sfx/atk_saber.ogg', tier: 'combat', bus: 'combat', gain: 0.50, peak: 0.12, cooldown: 0.04 },
    atk_caster: { file: 'sfx/atk_caster.ogg', tier: 'combat', bus: 'combat', gain: 1.06, peak: 0.09, cooldown: 0.04 },
    atk_shielder: { file: 'sfx/atk_shielder.ogg', tier: 'combat', bus: 'combat', gain: 0.30, peak: 0.16, cooldown: 0.04 },
    atk_ranger: { file: 'sfx/atk_ranger.ogg', tier: 'combat', bus: 'combat', gain: 0.98, cooldown: 0.04 },
    atk_ex: { file: 'sfx/atk_ex.ogg', tier: 'combat', bus: 'combat', gain: 0.45, peak: 0.26, cooldown: 0.05 },

    hit_normal: { ...normalHit, file: 'sfx/hit_normal.ogg' },
    hit_normal_1: { ...normalHit, file: 'sfx/hit_normal_1.ogg' },
    hit_normal_2: { ...normalHit, file: 'sfx/hit_normal_2.ogg' },
    hit_crit: { file: 'sfx/hit_crit.ogg', tier: 'combat', bus: 'combat', gain: 0.94, attack: 0.002, tailGain: 0.68, maxDuration: 0.42, jitter: 0.02, room: 0.12, duckDb: -2.5, duckHold: 0.09, cooldown: 0.12 },
    hit_advantage: { file: 'sfx/hit_advantage.ogg', tier: 'combat', bus: 'combat', gain: 0.85, attack: 0.002, tailGain: 0.76, maxDuration: 0.32, jitter: 0.025, room: 0.10, cooldown: 0.10 },
    hit_block: { file: 'sfx/hit_block.ogg', tier: 'combat', bus: 'combat', gain: 0.75, tailGain: 0.72, maxDuration: 0.32, jitter: 0.025, room: 0.10, cooldown: 0.09 },
    hit_shield_break: { file: 'sfx/hit_shield_break.ogg', tier: 'combat', bus: 'combat', gain: 0.94, attack: 0.002, tailGain: 0.80, maxDuration: 0.52, jitter: 0.02, room: 0.14, duckDb: -3.5, duckHold: 0.14, cooldown: 0.13 },
    hit_miss: { file: 'sfx/hit_miss.ogg', tier: 'combat', bus: 'combat', gain: 0.62, jitter: 0.05, room: 0.12, cooldown: 0.08 },
    hit_mine: { file: 'sfx/hit_mine.ogg', tier: 'combat', bus: 'combat', gain: 0.62, tailGain: 0.65, maxDuration: 0.42, jitter: 0.04, room: 0.18, cooldown: 0.12 },
    hit_burn: { file: 'sfx/hit_burn.ogg', tier: 'combat', bus: 'combat', gain: 0.46, jitter: 0.05, room: 0.08, cooldown: 0.09 },
    hit_curse: { file: 'sfx/hit_curse.ogg', tier: 'combat', bus: 'combat', gain: 0.49, jitter: 0.025, room: 0.14, cooldown: 0.09 },
    hit_cost: { file: 'sfx/hit_cost.ogg', tier: 'combat', bus: 'combat', gain: 0.53, jitter: 0.03, room: 0.06, cooldown: 0.09 },
    hit_ko: { file: 'sfx/hit_ko.ogg', tier: 'combat', bus: 'combat', gain: 0.98, attack: 0.002, tailGain: 0.78, maxDuration: 0.50, jitter: 0.012, room: 0.14, cooldown: 0.15, duckDb: -4.5, duckHold: 0.21 },
    hit_ko_release: { file: 'sfx/hit_ko_release.ogg', tier: 'combat', bus: 'combat', gain: 0.82, highShelfDb: -2, maxDuration: 0.76, jitter: 0.025, room: 0.26, cooldown: 0.16, duckDb: -6, duckHold: 0.35 },

    // Skill activation / chant cues + buff/debuff status application cues
    skill_slash: { file: 'sfx/skill_slash.ogg', tier: 'skill', bus: 'combat', gain: 0.76, jitter: 0.016, room: 0.16, cooldown: 0.05 },
    skill_rift: { file: 'sfx/skill_rift.ogg', tier: 'skill', bus: 'combat', gain: 0.67, room: 0.20, cooldown: 0.06, duckDb: -4, duckHold: 0.39, rareAura: false },
    skill_flame: { file: 'sfx/skill_flame.ogg', tier: 'skill', bus: 'combat', gain: 0.658, jitter: 0.02, room: 0.12, cooldown: 0.05 },
    skill_frost: { file: 'sfx/skill_frost.ogg', tier: 'skill', bus: 'combat', gain: 0.74, jitter: 0.012, room: 0.19, cooldown: 0.05 },
    skill_reap: { file: 'sfx/skill_reap.ogg', tier: 'skill', bus: 'combat', gain: 0.73, jitter: 0.025, room: 0.17, cooldown: 0.05 },
    skill_buff: { file: 'sfx/skill_force_field.ogg', tier: 'combat', bus: 'combat', gain: 0.675, jitter: 0.015, room: 0.16, cooldown: 0.05, rareAura: false },
    skill_debuff: { file: 'sfx/skill_debuff.ogg', tier: 'combat', bus: 'combat', gain: 0.645, jitter: 0.03, room: 0.24, cooldown: 0.045 },
    skill_miracle: { file: 'sfx/skill_miracle.ogg', tier: 'skill', bus: 'combat', gain: 0.84, jitter: 0.02, room: 0.24, cooldown: 0.05 },
    skill_coin_win: { file: 'sfx/skill_coin_win.ogg', tier: 'skill', bus: 'combat', gain: 0.74, jitter: 0.03, room: 0.14, cooldown: 0.05 },
    skill_coin_fail: { file: 'sfx/skill_coin_fail.ogg', tier: 'skill', bus: 'combat', gain: 0.68, jitter: 0.03, room: 0.10, cooldown: 0.05 },
    skill_backfire: { file: 'sfx/skill_backfire.ogg', tier: 'skill', bus: 'combat', gain: 0.39, jitter: 0.03, room: 0.16, cooldown: 0.05 },
    skill_silence: { file: 'sfx/skill_silence.ogg', tier: 'skill', bus: 'combat', gain: 0.72, jitter: 0.03, room: 0.18, cooldown: 0.05 },
    skill_pierce: { file: 'sfx/skill_pierce.ogg', tier: 'skill', bus: 'combat', gain: 0.76, jitter: 0.04, room: 0.18, cooldown: 0.04 },
    skill_dot: { file: 'sfx/skill_dot.ogg', tier: 'skill', bus: 'combat', gain: 0.70, jitter: 0.04, room: 0.15, cooldown: 0.05 },
    skill_heal: { file: 'sfx/skill_heal.ogg', tier: 'skill', bus: 'combat', gain: 0.76, jitter: 0.025, room: 0.20, cooldown: 0.05 },
    skill_berserk: { file: 'sfx/skill_berserk.ogg', tier: 'skill', bus: 'combat', gain: 0.68, highShelfDb: -3, jitter: 0.03, room: 0.18, cooldown: 0.05 },
    skill_revive: { file: 'sfx/skill_revive.ogg', tier: 'skill', bus: 'combat', gain: 0.84, jitter: 0.02, room: 0.24, cooldown: 0.06, duckDb: -4.5, duckHold: 0.24 },
    skill_signature: { file: 'sfx/skill_signature.ogg', tier: 'skill', bus: 'combat', gain: 0.82, jitter: 0.025, room: 0.22, cooldown: 0.05 },
    skill_assist: { file: 'sfx/skill_assist.ogg', tier: 'skill', bus: 'combat', gain: 0.74, jitter: 0.035, room: 0.16, cooldown: 0.045 },
    skill_combo: { file: 'sfx/skill_combo.ogg', tier: 'skill', bus: 'combat', gain: 0.65, highShelfDb: -3, jitter: 0.04, room: 0.16, cooldown: 0.04 },
    skill_tag: { file: 'sfx/skill_tag.ogg', tier: 'skill', bus: 'combat', gain: 0.72, jitter: 0.03, room: 0.16, cooldown: 0.045 },
    skill_rare_aura: { file: 'sfx/skill_rare_aura.ogg', tier: 'skill', bus: 'combat', gain: 0.44, jitter: 0.02, room: 0.22, cooldown: 0.06 }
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
