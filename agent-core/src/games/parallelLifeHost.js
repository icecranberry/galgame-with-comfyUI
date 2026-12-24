import { userSubject } from '../services/userSubject.js'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { listNamedGameCharacters, findCharacterByDisplayName } from './gameBridge.js'
import { availableStandingImages, standingSlots, playerStandingImages } from '../services/expressionStandingAssets.js'
import { buildCharacterAppearanceSection, buildCharacterPersona } from '../services/characterPersona.js'
import { getImageDir, imageUrlExists, USER_AVATAR_FILE } from '../services/imagePaths.js'
import { saveGameOutput } from './gameMedia.js'
import {
  getActiveWorldSetting,
  getSystemRules,
  getSystemRulesWithWorld,
  getWorldSetting
} from '../db/worldRepository.js'
import { bad, regularFile } from './gamePaths.js'

const gameId = 'parallel-life'
const guestNameOrder = new Intl.Collator('zh-CN-u-co-pinyin', { sensitivity: 'base', numeric: true })

// ICU's pinyin index boundaries put Latin initials alongside the matching Chinese names.
const rosterSortKey = name => name.replace(/^[a-z]/i, letter => '\uFDD0' + letter.toUpperCase() + letter)

export function recordedParallelLifeFrame(state, key) {
  if (typeof key !== 'string' || !state?.media || !Object.hasOwn(state.media, key)) return null
  const frame = state.media[key]
  if (['youth', 'prime', 'final'].includes(key)) return frame
  if (Number.isSafeInteger(frame?.logIndex) && frame.logIndex >= 0 && frame.stage === key && key === 'event-' + frame.logIndex) return frame
  const selection = state.life?.choices?.[frame?.stage]
  return frame && key === 'choice-' + frame.stage && selection && selection.id === frame.choiceId ? frame : null
}
const ranks = new Set(['N', 'R', 'SR', 'SSR'])

export function createParallelLifeHost(repo, assertPermission) {
  const db = repo.db
  // This game keys the picker by name. Keep a namesake character selectable.
  function myLabel() {
    const names = new Set(listNamedGameCharacters(db).map(row => row.name))
    let label = '我'
    while (names.has(label)) label += '（本人）'
    return label
  }
  function player(drawOnly) {
    const slots = standingSlots(db).slice(0, 16)
    const images = playerStandingImages(db, slots)
    const portrait = images.normal || (imageUrlExists('/avatars/user_avatar.png') ? '/avatars/user_avatar.png' : '')
    if (drawOnly) return { characterId: 'user', portrait, expressions: [] }
    const me = userSubject(db)
    return {
      characterId: 'user', portrait,
      imageName: me.display_name,
      persona: me.reference || me.display_name,
      appearance: me.appearance,
      expressions: slots.map(slot => ({ key: slot.name, url: images[slot.id] || '' }))
    }
  }
  function character(name) {
    const row = findCharacterByDisplayName(db, name)
    if (!row) throw bad('这位角色的姓名已变更或无法唯一识别', 404)
    return row
  }
  function finished(sessionId) {
    assertPermission('save:rw')
    const state = repo.session(gameId, sessionId)?.state
    if (!state?.ended || !state.life?.result) throw bad('请先完成这一局人生', 409)
    return state
  }
  return {
    captureWorld() {
      const world = getWorldSetting()
      return {
        hasWorld: !!world,
        worldId: world ? getActiveWorldSetting()?.id : null,
        rules: world ? getSystemRulesWithWorld({ roleplay: false }) : getSystemRules({ roleplay: false })
      }
    },
    roster() {
      assertPermission('bridge:read')
      const normalStandings = new Map(db.prepare(`
        SELECT character_id, image_url FROM expression_standings
        WHERE slot_id = 'normal' AND character_id IS NOT NULL
      `).all().map(({ character_id, image_url }) => [character_id, image_url]))
      const me = player(true)
      const cast = listNamedGameCharacters(db).map(({ id, name, avatar_path, standing_url }) => ({
        name,
        avatar: avatar_path || '',
        portrait: standing_url || avatar_path || '',
        standing: [normalStandings.get(id), standing_url].find(url => url && imageUrlExists(url)) || ''
      })).sort((a, b) => guestNameOrder.compare(rosterSortKey(a.name), rosterSortKey(b.name)))
      return [{ name: myLabel(), portrait: me.portrait, avatar: me.portrait, standing: me.portrait }, ...cast]
    },
    profile(name, { drawOnly = false, characterId } = {}) {
      assertPermission('bridge:read')
      if (characterId === 'user' || (characterId == null && name === myLabel())) return player(drawOnly)
      const c = characterId == null ? character(name) : db.prepare(
        'SELECT id,base_prompt,short_prompt,standing_url,avatar_path FROM characters WHERE id=?'
      ).get(characterId)
      if (!c) throw bad('这位角色已不可用，无法开始这局人生', 404)
      if (drawOnly) return { characterId: c.id, portrait: c.standing_url || c.avatar_path || '', expressions: [] }
      const slots = standingSlots(db).slice(0, 16)
      const images = availableStandingImages(
        db.prepare('SELECT slot_id,image_url FROM expression_standings WHERE character_id=?').all(c.id),
        slots
      )
      return {
        characterId: c.id,
        persona: buildCharacterPersona(c, { variant: 'full', person: name, outfits: null }) || name,
        appearance: buildCharacterAppearanceSection(c, { person: name, includeHeading: false }),
        portrait: images.normal || c.standing_url || c.avatar_path || '',
        expressions: slots.map((slot) => ({ key: slot.name, url: images[slot.id] || '' }))
      }
    },
    collection() {
      assertPermission('save:rw')
      return db
        .prepare(
          `SELECT character_name AS characterName, route, rank, score, age, verdict, session_id AS sessionId
        FROM parallel_life_endings WHERE session_id IN (SELECT session_id FROM game_sessions WHERE game_id='parallel-life')
        ORDER BY score ASC, finished_at ASC`
        )
        .all()
    },
    settle(sessionId, state, persist) {
      assertPermission('save:rw')
      const { rank, score, title } = state.life.result
      const characterId = state.profile.characterId ?? character(state.characterName).id
      if (!ranks.has(rank)) throw bad('人生评级无效')
      db.transaction(() => {
        db.prepare(
          `INSERT INTO parallel_life_endings(session_id,character_id,character_name,route,rank,score,age,verdict,coins,finished_at)
           VALUES(?,?,?,?,?,?,?,?,0,?) ON CONFLICT(session_id) DO NOTHING`
        ).run(sessionId, characterId, state.characterName, state.life.route, rank, score,
          state.life.age, title, Date.now())
        persist()
      }).immediate()
    },
    async filmData(sessionId, stage) {
      assertPermission('bridge:read')
      const state = repo.session(gameId, sessionId)?.state
      const frame = recordedParallelLifeFrame(state, stage)
      if (!frame) throw bad('胶片不存在', 404)
      const url = frame.url || frame.portrait
      const match = /^\/(images|avatars)\/(.+?)($|\?)/.exec(url || '')
      if (!match) return ''
      const dir = match[1] === 'avatars' ? path.dirname(USER_AVATAR_FILE) : getImageDir('history')
      const relative = decodeURIComponent(match[2])
      let file
      try {
        file = regularFile(dir, relative)
      } catch {
        try {
          file = regularFile(dir, relative.replace(/\.png$/i, '.avif'))
        } catch {
          return ''
        }
      }
      const image = await sharp(file)
        .resize({ width: 1000, height: 800, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer()
      return 'data:image/webp;base64,' + image.toString('base64')
    },
    async album(sessionId, png) {
      const state = finished(sessionId)
      if (state.albumUrl) return state.albumUrl
      assertPermission('image:generate')
      if (typeof png !== 'string' || !png.startsWith('data:image/png;base64,') || png.length > 9_000_000)
        throw bad('长卷图片格式有误或过大')
      const bytes = Buffer.from(png.slice(png.indexOf(',') + 1), 'base64')
      const meta = await sharp(bytes, { limitInputPixels: 16_000_000 }).metadata()
      if (meta.format !== 'png' || meta.width > 4000 || meta.height > 10000) throw bad('长卷尺寸无效')
      const alive = () => !!repo.game(gameId)?.enabled && !!repo.session(gameId, sessionId)
      const saved = await saveGameOutput(
        { success: true, images: [png] },
        { outputScope: 'game', gameId, sessionId },
        { sessionExists: alive }
      )
      try {
        const latest = repo.session(gameId, sessionId)
        repo.write(gameId, sessionId, latest.title, { ...latest.state, albumUrl: saved.url }, latest.revision)
      } catch (error) {
        fs.rmSync(path.join(getImageDir('game'), path.basename(saved.url)), { force: true })
        throw error
      }
      return saved.url
    }
  }
}
