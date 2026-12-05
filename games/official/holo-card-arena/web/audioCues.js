/* Mechanism-first routing. Catalogue order is stable within each rarity. */
window.HoloCues = (() => {
  const families = {
    miracle_reversal: 'n_01 n_02 n_03 n_11 n_13 n_14',
    coin_flip_win: 'n_05 n_07 n_09 r_02 r_03 r_05 r_13',
    comic_backfire: 'r_01 r_06',
    silence_seal: 'sr_01 ssr_11',
    pierce_true: 'r_11 sr_03 sr_09 sr_13 ssr_12 ur_02 ur_07',
    debuff_steal: 'n_06 n_10 r_07 r_09 r_14 sr_04 ssr_04 ur_05',
    dot_tick: 'r_10 sr_07 ssr_05',
    heal_shield: 'n_08 sr_05 sr_11 sr_12 sr_14 ssr_01 ssr_06 ssr_07 ssr_09 ur_03 ur_06 ur_09',
    clutch_berserk: 'r_04 r_08 r_12 sr_02 sr_10 ssr_03',
    revive_cheat: 'n_04 ur_01 ur_10',
    signature_cast: 'ssr_02 ssr_08 ssr_10 ur_04 ur_08',
    assist_strike: 'n_12 sr_06 sr_08',
  }
  const skillFamilies = Object.fromEntries(
    Object.entries(families).flatMap(([family, ids]) => ids.split(' ').map((id) => [id, family])),
  )
  function skillCategory(id, cast, event) {
    const family = skillFamilies[id]
    if (family !== 'coin_flip_win') return family
    // Older replays only recorded the resolved effect or its narration.
    const failed =
      cast.gambleWon === false ||
      (cast.gambleWon == null &&
        ((event.type === 'dodge' && id === 'n_05') || /反面|转晕了|炸到了自己|只擦破点皮/.test(event.text)))
    return failed ? 'coin_flip_fail' : family
  }
  function attack(kind, { note, air }) {
    switch (kind) {
      case 'saber':
      case 'blade':
        air(0, 0.103, 5500, 0.25, 1400 / 5500)
        note(1480, 0.048, 0.1, 0.12, 'metal', 1310)
        note(3184, 0.05, 0.065, 0.048, 'sine', 2320)
        break
      case 'caster':
      case 'arcane':
        note(370, 0, 0.095, 0.12, 'sine', 1110)
        ;[1200, 2400, 3600].forEach((hz, i) => note(hz, 0.081 + i * 0.002, 0.21 - i * 0.046, 0.11 / (i + 1)))
        break
      case 'shielder':
      case 'heavy':
        note(95, 0, 0.23, 0.36, 'sine', 42)
        air(0.018, 0.14, 880, 0.29, 0.35, 'lowpass')
        note(209, 0.026, 0.17, 0.12, 'triangle', 164)
        break
      case 'ranger':
        note(870, 0, 0.036, 0.16, 'triangle', 310)
        air(0.019, 0.085, 4500, 0.22, 0.42)
        note(1890, 0.026, 0.087, 0.063, 'sine', 740)
        break
      case 'ex':
        ;[440, 622, 880].forEach((hz, i) => note(hz, i * 0.012, 0.15, 0.095, 'triangle', hz * 1.4))
        break
    }
  }
  function hit(kind, { note, air }) {
    if (kind === 'miss') {
      note(980, 0, 0.19, 0.11, 'sine', 219)
      air(0, 0.085, 4100, 0.1, 0.45)
      return
    }
    if (kind === 'block') {
      note(318, 0, 0.23, 0.17, 'sine', 235)
      note(675, 0.009, 0.14, 0.09)
      return
    }
    if (kind === 'shield_break' || kind === 'ko' || kind === 'crit') {
      const at = kind === 'crit' ? 0.025 : 0
      ;[1460, 2110, 3230, 2630].forEach((hz, i) =>
        note(hz, at + i * 0.017, 0.13 + i * 0.014, 0.115 / (1 + i * 0.31), 'sine', hz * 0.81),
      )
      air(at, 0.095, 5100, 0.23, 0.42)
      note(kind === 'ko' ? 136 : 98, at, kind === 'ko' ? 0.55 : 0.23, 0.34, 'sine', 36)
      return
    }
    air(0, 0.047, 1750, 0.22, 0.46)
    note(145, 0, 0.12, 0.27, 'sine', 52)
    if (kind === 'advantage') {
      note(85, 0.013, 0.22, 0.26, 'sine', 37)
      air(0.009, 0.09, 5800, 0.24, 0.38)
    }
  }
  function skill(kind, { note, air }, rarity) {
    const arp = (notes, spacing, len, gain, wave = 'sine') =>
      notes.forEach((hz, i) => note(hz, i * spacing, len, gain / (1 + i * 0.12), wave))
    switch (kind) {
      case 'miracle_reversal':
        air(0, 0.14, 480, 0.22, 8, 'rising')
        ;[1046, 1319, 1568, 2093].forEach((hz, i) => note(hz, 0.14 + i * 0.018, 0.36, 0.105 / (1 + i * 0.25)))
        break
      case 'coin_flip_win':
      case 'coin_flip_fail':
        ;[0, 0.075, 0.13, 0.168].forEach((at, i) => note(2020 + i * 180, at, 0.075, 0.12 - i * 0.019))
        if (kind === 'coin_flip_win') note(1318, 0.22, 0.28, 0.16, 'sine', 1760)
        else note(295, 0.22, 0.22, 0.19, 'triangle', 82)
        break
      case 'comic_backfire':
        note(258, 0, 0.22, 0.18, 'triangle', 83)
        air(0.12, 0.12, 610, 0.14, 0.44, 'lowpass')
        break
      case 'silence_seal':
        air(0, 0.042, 3100, 0.28, 0.19)
        note(415, 0.034, 0.14, 0.16, 'triangle', 90)
        air(0.068, 0.11, 1750, 0.14, 0.12, 'lowpass')
        break
      case 'pierce_true':
        note(3650, 0, 0.13, 0.11, 'sine', 650)
        air(0.015, 0.11, 6100, 0.23, 0.23)
        break
      case 'debuff_steal':
        arp([790, 592, 395], 0.045, 0.09, 0.13, 'triangle')
        break
      case 'dot_tick':
        air(0, 0.029, 2350, 0.092, 0.37)
        note(290, 0.036, 0.055, 0.071, 'sine', 420)
        break
      case 'heal_shield':
        arp([392, 494, 587, 740], 0.055, 0.34, 0.11)
        break
      case 'clutch_berserk':
        note(90, 0, 0.14, 0.31, 'sine', 44)
        note(102, 0.16, 0.13, 0.23, 'sine', 47)
        note(138, 0.16, 0.35, 0.11, 'triangle', 558)
        break
      case 'revive_cheat':
        air(0, 0.23, 650, 0.17, 4, 'rising')
        arp([392, 587, 880, 1175], 0.076, 0.31, 0.1)
        note(155, 0.26, 0.21, 0.17, 'sine', 311)
        break
      case 'signature_cast':
        air(0, 0.23, 1050, 0.19, 3.8, 'rising')
        ;[220, 330, 440, 554].forEach((hz, i) =>
          note(hz, 0.18 + i * 0.012, 0.39, 0.13 / (1 + i * 0.3), 'triangle'),
        )
        break
      case 'assist_strike':
        air(0, 0.09, 3600, 0.19, 0.38)
        note(1480, 0.065, 0.14, 0.1)
        break
      case 'combo_ultimate':
        arp([330, 494, 740], 0.104, 0.26, 0.2, 'triangle')
        ;[110, 220, 330, 554, 831].forEach((hz, i) =>
          note(hz, 0.32 + i * 0.006, 0.58, 0.2 / (1 + i * 0.48), 'triangle'),
        )
        air(0.32, 0.32, 3900, 0.23, 0.21)
        break
      case 'tag_in':
        air(0, 0.13, 2200, 0.19, 0.35)
        note(930, 0.105, 0.078, 0.13, 'triangle', 440)
        break
    }
    if (['SSR', 'UR'].includes(rarity) && kind !== 'signature_cast') {
      air(0, 0.19, 930, 0.12, 3.4, 'rising')
      note(rarity === 'UR' ? 1320 : 990, 0.09, 0.22, 0.061, 'sine', 1660)
      note(247, 0.14, 0.24, 0.075, 'triangle', 249)
    }
  }
  function material(rarity, foil, action, { note, air }) {
    const hover = action === 'hover',
      k = hover ? 0.34 : 1
    const paper = () => air(0, hover ? 0.08 : 0.15, 1850, 0.31 * k, 0.44, 'pink')
    switch (rarity) {
      case 'N':
        paper()
        break
      case 'R':
        paper()
        note(2850, 0.025, 0.1, 0.062 * k, 'sine', 2500)
        break
      case 'SR':
        air(0, 0.12, 2950, 0.22 * k, 0.37)
        note(430, 0.008, 0.14, 0.113 * k, 'triangle', 360)
        if (action === 'back') {
          note(110, 0.065, 0.37, 0.074, 'sine', 192)
          note(1760, 0.26, 0.072, 0.065)
        }
        break
      case 'SSR':
        note(221, 0, 0.3, 0.22 * k, 'triangle', 194)
        note(1848, 0.035, 0.32, 0.073 * k)
        break
      case 'UR':
        ;[1120, 2720, 3840].forEach((hz, i) => note(hz, i * 0.009, 0.33 + i * 0.035, (0.2 * k) / (1 + i * 1.4)))
        break
    }
    if (foil)
      [2197, 2933, 3699].forEach((hz, i) => note(hz, 0.035 + i * 0.031, 0.17, (0.062 * k) / (1 + i * 0.35)))
  }
  function ui(kind, { note, air }) {
    switch (kind) {
      case 'hover':
        note(1190, 0, 0.031, 0.042, 'sine', 840)
        break
      case 'button':
        air(0, 0.019, 2600, 0.14, 0.45)
        note(960, 0.022, 0.033, 0.091, 'triangle', 590)
        break
      case 'page':
        air(0, 0.17, 2400, 0.25, 0.24, 'pink')
        note(390, 0.084, 0.07, 0.084, 'triangle', 210)
        break
      case 'series':
        ;[554, 659, 831].forEach((hz, i) => note(hz, i * 0.048, 0.16, 0.095))
        break
      case 'buy':
        air(0, 0.13, 2850, 0.25, 1.7)
        note(170, 0.14, 0.2, 0.23, 'triangle', 68)
        break
      case 'shuffle':
        for (let i = 0; i < 9; i++) air(i * 0.024, 0.036, 1600 + i * 170, 0.19, 0.43, 'pink')
        note(510, 0.23, 0.13, 0.15, 'triangle', 240)
        break
      case 'team-in':
        note(760, 0, 0.048, 0.15, 'triangle', 360)
        air(0.028, 0.037, 1450, 0.17, 0.35)
        break
      case 'team-out':
        note(240, 0, 0.14, 0.14, 'sine', 110)
        break
      case 'bond':
        ;[392, 494, 587, 784].forEach((hz, i) => note(hz, i * 0.048, 0.32, 0.12))
        break
      case 'tired':
        air(0, 0.19, 2650, 0.16, 0.4)
        ;[0, 0.13].forEach((at) => note(176, at, 0.072, 0.14, 'triangle'))
        break
      case 'glint':
        note(198, 0, 0.22, 0.16, 'sine', 128)
        note(680, 0.105, 0.06, 0.12, 'sine', 310)
        ;[988, 1480, 1976].forEach((hz, i) => note(hz, 0.17 + i * 0.045, 0.3, 0.092))
        break
      case 'snap':
        air(0, 0.052, 4900, 0.38, 0.28)
        note(282, 0.004, 0.09, 0.18, 'triangle', 90)
        break
      case 'open':
        note(160, 0, 0.17, 0.19, 'sine', 470)
        air(0.14, 0.12, 4200, 0.29, 0.36)
        break
      case 'deal':
        air(0, 0.08, 3100, 0.18, 0.32, 'pink')
        break
      case 'win':
        ;[392, 494, 587, 740, 880].forEach((hz, i) => note(hz, i * 0.045, 0.56, 0.14, 'triangle'))
        ;[1568, 2093, 1760].forEach((hz, i) => note(hz, 0.38 + i * 0.07, 0.19, 0.1))
        break
      case 'lose':
        ;[349, 294, 220].forEach((hz, i) => note(hz, i * 0.12, 0.53, 0.12, 'triangle', hz * 0.985))
        break
    }
  }
  return { skillFamilies, skillCategory, attack, hit, skill, material, ui }
})()
