import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import { listNamedGameCharacters, findCharacterByDisplayName, recentTavernMaterial } from './gameBridge.js'
import { availableStandingImages, standingSlots } from '../services/expressionStandingAssets.js'
import { buildCharacterAppearanceSection, buildCharacterPersona } from '../services/characterPersona.js'
import { createTownActorRegistry } from '../services/town/townActorRegistry.js'
import { createEconomyService } from '../services/town/economyService.js'
import { broadcastTownStateUpdated } from '../services/town/townBus.js'
import { getImageDir, USER_AVATAR_FILE } from '../services/imagePaths.js'
import { saveGameOutput } from './gameMedia.js'
import {
  getActiveWorldSetting,
  getSystemRules,
  getSystemRulesWithWorld,
  getWorldSetting
} from '../db/worldRepository.js'
import { bad, regularFile } from './gamePaths.js'

const gameId = 'parallel-life'
const rewards = { N: 2, R: 5, SR: 10, SSR: 20 }

export function createParallelLifeHost(repo, assertPermission) {
  const db = repo.db
  function character(name) {
    const row = findCharacterByDisplayName(db, name)
    if (!row) throw bad('这位邻舍的姓名已变更或无法唯一识别', 404)
    return row
  }
  function finished(sessionId) {
    assertPermission('save:rw')
    const state = repo.session(gameId, sessionId)?.state
    if (!state?.ended || !state.reactions?.final) throw bad('请先完成这一局平行人生', 409)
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
      return listNamedGameCharacters(db).map(({ name, avatar_path, standing_url }) => ({
        name,
        portrait: standing_url || avatar_path || ''
      }))
    },
    profile(name) {
      assertPermission('bridge:read')
      const c = character(name)
      const slots = standingSlots(db).slice(0, 16)
      const images = availableStandingImages(
        db.prepare('SELECT slot_id,image_url FROM expression_standings WHERE character_id=?').all(c.id),
        slots
      )
      const recent = recentTavernMaterial(db, c.id, { includePrivate: false })
      const recentText = [
        ...(recent.moments || []).map((m) => '朋友圈写道「' + m.content + '」。'),
        ...(recent.schedules || []).flatMap((day) =>
          day.activities.map(
            (a) =>
              day.date + ' ' + a.time + '，' + [a.location, a.activity, a.detail].filter(Boolean).join('，') + '。'
          )
        )
      ].join('\n')
      return {
        characterId: c.id,
        persona: buildCharacterPersona(c, { variant: 'full', person: name, outfits: null }) || name,
        appearance: buildCharacterAppearanceSection(c, { person: name, includeHeading: false }),
        recent: recentText,
        portrait: images.normal || c.standing_url || c.avatar_path || '',
        expressions: slots.map((slot) => ({ key: slot.name, url: images[slot.id] || '' }))
      }
    },
    talents(characterId) {
      assertPermission('save:rw')
      const row = db
        .prepare('SELECT talents_json,forged FROM parallel_life_talents WHERE character_id=?')
        .get(characterId)
      return row && { talents: JSON.parse(row.talents_json), forged: !!row.forged }
    },
    cacheTalents(characterId, talents, forged) {
      assertPermission('save:rw')
      db.prepare(
        `INSERT INTO parallel_life_talents(character_id,talents_json,forged) VALUES(?,?,?)
        ON CONFLICT(character_id) DO UPDATE SET talents_json=excluded.talents_json, forged=excluded.forged`
      ).run(characterId, JSON.stringify(talents), Number(forged))
    },
    collection() {
      assertPermission('save:rw')
      return db
        .prepare(
          `SELECT character_name AS characterName, route, rank, score, age, verdict, coins, session_id AS sessionId
        FROM parallel_life_endings WHERE session_id IN (SELECT session_id FROM game_sessions WHERE game_id='parallel-life')
        ORDER BY score DESC, finished_at DESC`
        )
        .all()
    },
    settle(sessionId, state, persist) {
      assertPermission('save:rw')
      const { rank, score } = state.life.result
      const characterId = state.profile.characterId ?? character(state.characterName).id
      if (!Object.hasOwn(rewards, rank)) throw bad('人生评级无效')
      const coins = db
        .transaction(() => {
          const existing = db.prepare('SELECT coins FROM parallel_life_endings WHERE session_id=?').get(sessionId)
          if (existing) {
            persist(existing.coins)
            return existing.coins
          }
          const first = !db
            .prepare('SELECT 1 FROM parallel_life_endings WHERE character_id=? AND rank=? LIMIT 1')
            .get(characterId, rank)
          const award = first || rank === 'SSR' ? rewards[rank] : 0
          if (award) {
            const registry = createTownActorRegistry(db)
            const world = registry.getWorldState()
            const scope = { worldId: world.worldId, worldEpoch: world.epoch }
            const player = registry.resolveAgentKey('me')
            const economy = createEconomyService({
              db,
              clock: { now: Date.now },
              getWorldEpoch: registry.getWorldEpoch,
              getActor: registry.getActor
            })
            const wallet = economy.ensureAccount({
              ...scope,
              ownerKey: 'actor:' + player.actorId,
              accountType: 'actor',
              actorId: player.actorId
            })
            const sourceKey = 'game:parallel-life:' + sessionId
            economy.mint({
              ...scope,
              idempotencyKey: sourceKey,
              sourceKey,
              reasonCode: 'parallel_life_reward',
              accountId: wallet.accountId,
              amount: award
            })
          }
          db.prepare(
            'INSERT INTO parallel_life_endings(session_id,character_id,character_name,route,rank,score,age,verdict,coins,finished_at) VALUES(?,?,?,?,?,?,?,?,?,?)'
          ).run(
            sessionId,
            characterId,
            state.characterName,
            state.life.route,
            rank,
            score,
            state.life.age,
            state.reactions.final.finalVerdictTitle,
            award,
            Date.now()
          )
          persist(award)
          return award
        })
        .immediate()
      if (coins) broadcastTownStateUpdated({ reason: 'parallel_life_reward' })
      return coins
    },
    async filmData(sessionId, stage) {
      assertPermission('bridge:read')
      if (!['prime', 'final'].includes(stage)) throw bad('胶片不存在', 404)
      const state = repo.session(gameId, sessionId)?.state
      const frame = state?.media?.[stage]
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
    },
    async remember(sessionId) {
      const { characterName, profile, reactions, life } = finished(sessionId)
      const { applyMemoryActions } = await import('../services/memory/memoryRepository.js')
      const c = profile.characterId
        ? db.prepare('SELECT id FROM characters WHERE id=?').get(profile.characterId)
        : character(characterName)
      if (!c) throw bad('这位邻舍已离开，无法写入角色记忆', 404)
      const judgment =
        '我和玩家一起玩了《平行人生重开录》，围观的是虚构的平行人生。屏幕里的我获得了' +
        life.result.rank +
        '评级「' +
        reactions.final.finalVerdictTitle +
        '」。' +
        reactions.final.finalChronicleSummary +
        ' 当时我说：「' +
        reactions.final.watchPartyReaction +
        '」'
      applyMemoryActions({
        conversationId: 'char_' + c.id,
        sourceRawStartId: null,
        sourceRawEndId: null,
        dedupeKey: 'game:parallel-life:' + sessionId,
        actions: [
          {
            action: 'create',
            memory: {
              memoryType: 'event',
              subject: 'character',
              judgment,
              tags: ['平行人生重开录', '一起玩游戏'],
              importance: 2
            }
          }
        ]
      })
    }
  }
}
