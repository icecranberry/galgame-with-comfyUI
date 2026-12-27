# Audio Credits — Holo Card Arena (`holo-card-arena`)

Music and sound effects are credited below under their respective licenses.

## Background Music (`bgm/`)

- **`lounge.mp3`** — *"Laid-Back Jazz-Funk Hip-Hop"*, supplied by the user as `Laid-Back Jazz-Funk Hip-Hop.mp3`.
  Artist and license information were not supplied with the file.
  The web copy omits the embedded album cover. The audio frames are unchanged.
- **`battle.mp3`** — *"ZERO"* by nons works ([original video](https://www.youtube.com/watch?v=DxNvp46sLa4), [artist's MP3](https://drive.google.com/file/d/1NbxW2Vn9tLDikYO0qBKjM8hVbRSR0_Nz/view)).
  Used as game BGM under the [artist’s terms](https://www.youtube.com/@nonsworks/about).

## Sound Effects (`sfx/`)

### In-game selection

The game uses 35 V2 mixes, 32 earlier edits, a new battle transition and six revised cues for button hover, button clicks, knockout release, shields, negative status effects and victory. The wrapper grip has no separate sound. The following names refer to files in `sfx/` without the `.ogg` extension. The full source lists for both sessions are retained below, including sources for superseded versions.

| Group | Earlier edits in use | V2 mixes in use |
| --- | --- | --- |
| UI | ui_page, ui_series, ui_buy_confirm, ui_shuffle, ui_team_in, ui_team_out, ui_glint | ui_bond, ui_tired |
| Packs and reveals | pack_tear_loop, pack_snap, pack_open, card_flip, reveal_new, reveal_break | pack_deal, pack_fan, reveal_cutin, reveal_foil_glass, reveal_foil_break_glass, reveal_double_compact |
| Card inspection | card_saber, card_caster, card_shielder, card_ranger, card_ex | — |
| Battle and weapons | battle_start, atk_saber, atk_caster, atk_shielder, atk_ranger, atk_ex | battle_lose |
| Impacts | hit_crit, hit_cost, hit_ko | hit_normal, hit_normal_1, hit_normal_2, hit_advantage, hit_block, hit_shield_break, hit_shield_only, hit_miss, hit_mine, hit_burn, hit_curse |
| Skills | skill_miracle, skill_coin_win, skill_berserk, skill_revive, skill_combo | skill_slash, skill_rift, skill_flame, skill_frost, skill_reap, skill_coin_fail, skill_backfire, skill_silence, skill_pierce, skill_dot, skill_heal, skill_signature, skill_assist, skill_tag, skill_rare_aura |

### Battle entrance

`battle_start.ogg` is the original 1.90 s brass fanfare restored from `ec1b06ca`. Its opening percussion lands on the VS collision and the brass continues as the panels open. The separate `battle_unveil.ogg` combines the credited `swing`, `rush`, `fan`, `flick` and `whoosh` cuts as the two panels part.

### Button hover

`ui_hover.ogg` (“软垫低音”, take I) combines a short synthesized downward pulse and filtered air with the credited `weight`, `tap` and `slap` cuts.

### Button clicks

`ui_click.ogg` (“白瓷棋子”, take F) layers the credited `bead`, `shard`, `knock` and `weight` cuts with two short, damped resonances.

### Shields and positive status effects

`skill_force_field.ogg` uses brass, crystal and choir textures generated with OpenAI Sound, a synthesized low resonance and the credited `bellTree`, `chimes`, `chord`, `fan`, `glassHarm`, `harpLow`, `iceChime`, `iron`, `rock`, `shard`, `softdrum`, `star`, `swing`, `weight` and `winds` cuts. The glass bloom follows the 165 ms contact point so that on-hit buffs retain it without the windup.

### Negative status effects

`skill_debuff.ogg` layers stone, strained metal and bowed textures generated with OpenAI Sound over a synthesized bass swell and the credited `crack`, `deep`, `icechips`, `log`, `rock`, `rush`, `split`, `swing` and `weight` cuts. Reversed drum and air layers pull inward after the 216 ms contact point, including when applied after a hit. The attack cue is separate.

### Victory

`battle_win.ogg` (“王者加冕”, take A) layers an orchestral brass fanfare generated with OpenAI Sound, synthesized bass and harmonics, a panel entrance cue made with `shouzhuo-sfx`, and the credited `bassdrum`, `bellTree`, `blade`, `card`, `cello`, `cresc`, `deep`, `fan`, `flick`, `foilSnap`, `gongSwell`, `hammer`, `rush`, `star`, `tap`, `thunder`, `weight` and `winds` cuts.

### Knockout release

`hit_ko_release.ogg` uses the earlier glass and aluminium foil crack, the fading debris from the V2 edit, and the credited `weight`, `crack`, `rumble`, `swing`, `rush`, `whoosh` and `flick` cuts below. Original synthesized percussion and a generated air sweep follow the card’s motion. The mix starts when the frozen card breaks free. The separate `hit_ko.ogg` still plays at contact.

### V2 · Five cards, five tumblers

These stereo mixes use 48 kHz Ogg Vorbis. Each combines edited recordings, original synthesis, filtering, transient shaping and spatial processing. Motion cues follow the stage clock. The compact double reveal places its three accents at 192, 408 and 624 ms at the original pitches.

The following 76 source cuts come from 71 recordings. BigSoundBank lists the selected entries as CC0 and provides its [site license](https://bigsoundbank.com/licenses.html). The Freesound and OpenGameArt recordings below were selected under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Freesound wrapper recordings use the site's public high-quality MP3 excerpts. The instrumental samples come from the CC0 Community Edition of VSCO 2. The source list was checked on 2026-12-26. Artist credits identify the material and do not imply endorsement.

| Source | Creator | Mix source keys |
| --- | --- | --- |
| [1 pendulum chime](https://bigsoundbank.com/1-pendulum-chime-s3360.html) | Joseph SARDIN & Axeline T. | clock |
| [Anvil #1](https://bigsoundbank.com/anvil-1-s3589.html) | Pablo BERGEL | iron |
| [Blowtorch and heating](https://bigsoundbank.com/blowtorch-and-heating-s0931.html) | Joseph SARDIN | torch |
| [Broken christmas ball #3](https://bigsoundbank.com/broken-christmas-ball-3-s1123.html) | Joseph SARDIN | shard |
| [Chimes "Butterfly" #4](https://bigsoundbank.com/chimes-butterfly-4-s2090.html) | Joseph SARDIN | chimes |
| [Complete whip #2](https://bigsoundbank.com/complete-whip-2-s2962.html) | Joseph SARDIN | whip |
| [Cracking ice #1](https://bigsoundbank.com/cracking-ice-1-s2205.html) | Joseph SARDIN | icechips |
| [Cracking ice #4](https://bigsoundbank.com/cracking-ice-4-s2208.html) | Joseph SARDIN | ice |
| [Electric shock](https://bigsoundbank.com/electric-shock-s0134.html) | Joseph SARDIN | spark |
| [Firecracker with wick #2](https://bigsoundbank.com/firecracker-with-wick-2-s1138.html) | Joseph SARDIN | crack |
| [Gasoline fire #3](https://bigsoundbank.com/gasoline-fire-3-s1342.html) | Joseph SARDIN | burst, flicker |
| [Gavel, 2 blows](https://bigsoundbank.com/gavel-2-blows-s1589.html) | Joseph SARDIN | wood, knock |
| [Gong, strong #1](https://bigsoundbank.com/gong-strong-1-s1483.html) | Joseph SARDIN | gong |
| [Great Page that Turns #1](https://bigsoundbank.com/great-page-that-turns-1-s0362.html) | DenisChardonnet | turn |
| [Medium chain #2](https://bigsoundbank.com/medium-chain-2-s0361.html) | DenisChardonnet | chain |
| [Metal ball, bounce #2](https://bigsoundbank.com/metal-ball-bounce-2-s2243.html) | Joseph SARDIN | bead |
| [A Mirror Explodes](https://bigsoundbank.com/mirror-explodes-s0387.html) | Joseph SARDIN | mirror |
| [Punch #11](https://bigsoundbank.com/punch-11-s2466.html) | Joseph SARDIN | slap |
| [Punch #13](https://bigsoundbank.com/punch-13-s2468.html) | Joseph SARDIN | punch |
| [Punch #1](https://bigsoundbank.com/punch-s0105.html) | charlesdu76 | weight |
| [Whistling of the Wind #1](https://bigsoundbank.com/sifflement-du-vent-1-s0147.html) | Joseph SARDIN | wind |
| [Sword](https://bigsoundbank.com/sword-s0129.html) | Joseph SARDIN | draw |
| [Sword Through the Air](https://bigsoundbank.com/sword-through-the-air-s0128.html) | Joseph SARDIN | blade |
| [Thunder #3](https://bigsoundbank.com/thunder-3-s3114.html) | Joseph SARDIN & Axeline T. | thunder |
| [Thunder #6](https://bigsoundbank.com/thunder-6-s3179.html) | Joseph SARDIN & Axeline T. | storm |
| [Torn paper #9](https://bigsoundbank.com/torn-paper-9-s3246.html) | Joseph SARDIN & Axeline T. | rip |
| [Whoosh #1](https://bigsoundbank.com/whoosh-1-s0572.html) | Joseph SARDIN | whoosh |
| [Whoosh #10](https://bigsoundbank.com/whoosh-10-s1798.html) | Joseph SARDIN | swing |
| [Winder #6](https://bigsoundbank.com/winder-6-s2667.html) | Joseph SARDIN | spring |
| [up close personal foil wrapper-001.wav](https://freesound.org/people/CVLTIV8R/sounds/800118/) | CVLTIV8R | foil, foilSnap |
| [Open Tea Bag Paper Package](https://freesound.org/people/Erbsland-Music/sounds/634143/) | Erbsland-Music | grip, seam |
| [Bag Opening](https://freesound.org/people/Soundburst/sounds/632768/) | Soundburst | tear, open |
| [20 Sword Sound Effects (Attacks and Clashes)](https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes) | StarNinjas | drawB, clash, ping |
| [54 Casino sound effects (cards, dice, chips)](https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips) | Kenney | fan, card, cardA, cardB, drawCard |
| [Breaking Rock](https://opengameart.org/content/breaking-rock) | themightyglider | rock |
| [Card Game sounds](https://opengameart.org/content/card-game-sounds) | HaelDB | flick, tap |
| [Fire Crackling](https://opengameart.org/content/fire-crackling) | AntumDeluge | embers |
| [Flare ignition](https://opengameart.org/content/flare-ignition) | qubodup | ignition |
| [Glass Break](https://opengameart.org/content/glass-break) | Till Behrend (Submitted by TinyWorlds) | break |
| [Ice breaking/shattering](https://opengameart.org/content/ice-breakingshattering) | IgnasD | split |
| [Muffled Distant Explosion](https://opengameart.org/content/muffled-distant-explosion) | NenadSimic | rumble |
| [Swishes Sound Pack](https://opengameart.org/content/swishes-sound-pack) | artisticdude | rush |
| [VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/) | Versilian Studios / Sam Gossner / Ivy Audio (Simon Dalzell) | bassdrum, softdrum, brake, log, bellTree, gongSwell, bow, scrape, cresc, glassHarm, hammer, harp, harpLow, star, iceChime, woodlock, rattle, slit, cello, chord, winds, deep |

### Earlier edits and unused files

The credits below document the earlier edits. The game uses the original weapon and class recordings, including the OpenTracks material credited below. The three legacy files `ui_buy.ogg`, `reveal_foil.ogg` and `reveal_foil_break.ogg` are outside the active score.

- **`ui_buy_confirm.ogg`, `reveal_foil_glass.ogg`, `reveal_foil_break_glass.ogg`** — synthesized for Holo Card Arena without third-party samples.
- **Original synthesis** — `skill_heal`, `skill_revive`, `skill_slash`, `skill_rift`, `skill_reap`, `skill_flame`, `skill_frost`, `hit_burn`, `hit_curse` and `hit_cost` use synthesized tones, percussion and filtered noise.
- **New mixes of the credited effects below** — `hit_normal_1` and `hit_normal_2` vary the timing and pitch of `hit_normal` and add synthesized contacts. `hit_crit`, `hit_ko`, `skill_combo`, `skill_berserk`, `skill_force_field`, `skill_debuff`, `atk_caster`, `atk_ex` and `card_ranger` add synthesized accents to the original edits. The superseded opening and loss cues combined the card flip with original percussion and chords. The previous victory edit used the brass fanfare with added bass, percussion and a glass chime.
- **UI, Packs & Card Material Foley**:
  - *54 Casino sound effects (cards, dice, chips)* by Kenney ([OpenGameArt](https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *51 UI sound effects (buttons, switches and clicks)* by Kenney ([OpenGameArt](https://opengameart.org/content/51-ui-sound-effects-buttons-switches-and-clicks)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Kenney Interface Sounds* (`Calinou/kenney-interface-sounds`, original by Kenney) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *10 Book Page Flips* by StarNinjas ([OpenGameArt](https://opengameart.org/content/10-book-page-flips)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Various Paper Sound Effects* by Luckius ([OpenGameArt](https://opengameart.org/content/various-paper-sound-effects)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *202 More Sound Effects* (Plastic, Money, Velcro) by OwlishMedia ([OpenGameArt](https://opengameart.org/content/202-more-sound-effects)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *RPG Sound Pack* by artisticdude ([OpenGameArt](https://opengameart.org/content/rpg-sound-pack)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Fanfares, Magic & Reveal Climax (`battle_*`, `reveal_*`, remaining `skill_*`)**:
  - *150 Combat Sound Effects* compiled by untamedpixels (segments used: Kenney Impact Sounds, Kenney RPG Audio, Kenney Sci-fi Sounds, lentikula Spell Impacts & Sci-Fi Weapon Shots — excluding retro/chiptune segments) ([OpenGameArt](https://opengameart.org/content/150-combat-sound-effects)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Magic Words / Healing Sound Effect* & *Power-Up Sound Effects* by Spring Spring ([OpenGameArt](https://opengameart.org/content/magic-words-healing-sound-effect), [OpenGameArt](https://opengameart.org/content/power-up-sound-effects)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Bell Dings/Chimes* by PWL ([OpenGameArt](https://opengameart.org/content/bell-dingschimes)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Completion sound* by HaelDB ([OpenGameArt](https://opengameart.org/content/completion-sound)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Teleport spell* by Ogrebane ([OpenGameArt](https://opengameart.org/content/teleport-spell)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Freeze Spell* by artisticdude ([OpenGameArt](https://opengameart.org/content/freeze-spell-0)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Earth Element Magic Spell* by qubodup and *Swishes Sound Pack* by artisticdude ([OpenGameArt](https://opengameart.org/content/earth-element-magic-spell), [OpenGameArt](https://opengameart.org/content/swishes-sound-pack)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *20 Sword Sound Effects (Attacks and Clashes)* & *10 Impact/Shield Blocks* by StarNinjas ([OpenGameArt](https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes), [OpenGameArt](https://opengameart.org/content/10-impactshield-blocks)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *75 CC0 Breaking/Falling/Hit SFX* by rubberduck ([OpenGameArt](https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *100 CC0 SFX* & *100 CC0 SFX #2* by rubberduck ([OpenGameArt](https://opengameart.org/content/100-cc0-sfx), [OpenGameArt](https://opengameart.org/content/100-cc0-sfx-2)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Magic Spell SFX* by JaggedStone ([OpenGameArt](https://opengameart.org/content/magic-spell-sfx)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Space Ship Shield Sounds* by bart ([OpenGameArt](https://opengameart.org/content/space-ship-shield-sounds)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Classic fanfare lick* by fvcalderan ([OpenGameArt](https://opengameart.org/content/classic-fanfare-lick)) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *Battle Sound Effects* (`Bow.wav`) by remaxim ([OpenGameArt](https://opengameart.org/content/battle-sound-effects)) — [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)

### Combat contact, knockout, and status foley

All source recordings below are [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The game versions are trimmed, filtered, faded, mixed, and level-matched in mono at 44.1 kHz for Ogg Vorbis playback.

- **Metal hits** by Brian MacIntosh (BMacZero). `thud3.wav` forms `hit_normal`. `bong1.wav`, `thud2.wav` and `clink2.wav` supply layers for `hit_block`, `hit_crit`, `hit_advantage`, `hit_shield_break`, `hit_ko`, and `skill_debuff`. [Metal Impact Sounds](https://opengameart.org/content/metal-impact-sounds)
- **Swishes** by artisticdude. `swish-9.wav` and `swish-12.wav` make up `hit_miss`, and the first also trails `hit_crit`. [Swishes Sound Pack](https://opengameart.org/content/swishes-sound-pack)
- **Low log drum** by NenadSimic. `hit_crit` and `hit_ko` use its low end. [Muffled Distant Explosion](https://opengameart.org/content/muffled-distant-explosion)
- **Glass and aluminium foil** by Till Behrend (submitted by TinyWorlds) and Denis Chardonnet. `glass_breaking.wav` supplies `hit_shield_break` and `hit_ko_release`. The latter layers in a short recording of crinkling aluminium foil. [Glass Break](https://opengameart.org/content/glass-break), [Aluminium Foil #2](https://bigsoundbank.com/aluminium-foil-2-s0347.html)
- **Mine explosion** layers recordings by Spring Spring, Iwan “qubodup” Gabovitch, and themightyglider (based on j1987). [Mechanical Explosion](https://opengameart.org/content/mechanical-explosion), [Dull Explosion](https://opengameart.org/content/dull-explosion), [Simple Fuse Sound](https://opengameart.org/content/simple-fuse-sound)
- **Chimes** by PWL. `bell_ding4.wav` forms the base of `skill_debuff`. [Bell Dings/Chimes](https://opengameart.org/content/bell-dingschimes)
- **Force field deployment** by bart. `skill_force_field.ogg` uses a trimmed and filtered excerpt of `space shield sounds - 4.wav` for shields and buffs. [Space Ship Shield Sounds](https://opengameart.org/content/space-ship-shield-sounds)

### Class Card Select and Attacks

The cues below were encoded to Ogg Vorbis and level-matched for in-game playback. The caster card cue and shielder card cue retain the selected edits.

| In-game cue | Source and creator | License |
| --- | --- | --- |
| `card_saber.ogg` | `leather/sword-table-leg-scrape-04.wav` from [Fantasy Weapons and Apparel SFX Library](https://opengameart.org/content/fantasy-weapons-and-apparel-sfx-library) by Vehicle | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `atk_saber.ogg` | [Large sword swing](https://freesound.org/people/Squirrel_404/sounds/737748/) by Squirrel_404, mixed with `sword.6.ogg` from [20 Sword Sound Effects (Attacks and Clashes)](https://opengameart.org/content/20-sword-sound-effects-attacks-and-clashes) by StarNinjas. The wind layer's quiet lead-in was trimmed and the two layers were mixed to start together. | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) for Large sword swing and [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) for Sword.6 |
| `card_caster.ogg` | `Healing Full` from [Magic SFX Sample](https://opengameart.org/content/magic-sfx-sample) by ViRiX Dreamcore (David McKee). Trimmed 0.1 seconds from the start and 1.0 second from the end, with an 8 ms fade-in and a 0.3-second fade-out. | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| `atk_caster.ogg` | [Magic Smite](https://freesound.org/people/spookymodem/sounds/249819/) by spookymodem. The first 0.82 seconds were removed and an 8 ms fade-in was applied. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `card_shielder.ogg` | [Buffer Spell](https://freesound.org/people/deleted_user_3277771/sounds/176741/) by deleted_user_3277771, excerpt from 2.10 to 4.40 seconds | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `atk_shielder.ogg` | [Shield Bash Impact](https://freesound.org/people/Hybrid_V/sounds/319590/) by Hybrid_V | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `card_ranger.ogg` | [Guitar in D](https://freesound.org/people/wkinton/sounds/171501/) by wkinton | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `atk_ranger.ogg` | [Bow and Arrow (弓と矢), track 1](https://opentracks.com/en/se/detail/294/track/1) by T.Waraya. The first 0.27 seconds were removed and a 4 ms fade-in was applied. | [OpenTracks sound license](https://opentracks.com/en/help/articles/license/) |
| `card_ex.ogg` | [Magic Spell (Small Positive)](https://freesound.org/people/Nakhas/sounds/506939/) by Nakhas. Trimmed 0.3 seconds from the start. | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `atk_ex.ogg` | [Dark Magic Wand Spell Cast 008](https://freesound.org/people/Bisqo/sounds/855443/) by Bisqo | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

Large sword swing uses [Sword_whoosh_sound.mp3](https://freesound.org/people/Artninja/sounds/700220/) by Artninja ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)) and [Weapon, Sword, Metal sword, Swing, fast, impact](https://freesound.org/people/julianmateo_/sounds/522701/) by julianmateo_ ([CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)).

Use the bundled OpenTracks cue as part of Holo Card Arena gameplay. Please obtain a separate copy from the source page for use in other projects. Extracting and reusing the bundled cue outside the game is prohibited under the [OpenTracks game-use terms](https://opentracks.com/help/articles/game_trpg/).
