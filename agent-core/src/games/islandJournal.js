import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { createCanvas } from '@napi-rs/canvas';
import { bad, inside, regularFile, validId } from './gamePaths.js';
import { findCharacterByDisplayName, listNamedGameCharacters, recentGameLife } from './gameBridge.js';
import { getSystemRules, getSystemRulesWithWorld, getWorldSetting } from '../db/worldRepository.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { buildCharacterPersona, buildCharacterImageAppearance, buildOutfitInjectionBlocks } from '../services/characterPersona.js';
import { getActiveOutfits } from '../services/outfitService.js';
import { availableStandingImages, standingSlots } from '../services/expressionStandingAssets.js';
import { getTownEconomyContext } from '../services/town/townEconomyRuntime.js';
import { PLAYER_ITEM_SQL } from '../services/itemLifecycle.js';
import { getImageDir, USER_AVATAR_FILE, buildImageUrl } from '../services/imagePaths.js';
import { invalidateGalleryCache } from '../services/galleryCache.js';
import { applyMemoryActions } from '../services/memory/memoryRepository.js';

function playerWallet() {
  const { economy, scope, player } = getTownEconomyContext();
  const account = economy.ensureAccount({ ...scope, accountType: 'actor', actorId: player.actorId, ownerKey: `actor:${player.actorId}` });
  return { economy, scope, account };
}

function portraitPath(url) {
  if (typeof url !== 'string') return null;
  const match = /^\/(avatars|images)\/([^?#]+)(?:\?.*)?$/.exec(url);
  if (!match) return null;
  const root = match[1] === 'avatars' ? path.dirname(USER_AVATAR_FILE) : getImageDir('history');
  try {
    const file = decodeURIComponent(match[2]);
    try { return regularFile(root, file); }
    catch { return regularFile(root, file.replace(/\.png$/i, '.avif')); }
  } catch { return null; }
}

function traveloguePage(state) {
  const canvas = createCanvas(1000, 1280), g = canvas.getContext('2d');
  const font = (size, family = 'serif') => `${size}px "Microsoft YaHei", "Noto Sans CJK SC", ${family}`;
  g.fillStyle = '#FBF6EC'; g.fillRect(0, 0, 1000, 1280);
  g.strokeStyle = '#2C6E73'; g.lineWidth = 2; g.strokeRect(42, 42, 916, 1196);
  g.fillStyle = '#2C6E73'; g.font = 'bold 24px serif'; g.fillText('MINI TOUR  /  TRAVEL JOURNAL', 84, 114);
  g.font = font(64); g.fillText('纸盒环岛手账', 80, 222);
  g.fillStyle = '#7B4B2A'; g.font = font(27); g.fillText(`与${state.companion}的三天两夜`, 84, 289, 812);
  let y = 372;
  function paragraph(text, size, leading) {
    g.font = font(size);
    let line = '';
    for (const c of text) {
      if (g.measureText(line + c).width > 810) { g.fillText(line, 84, y); y += leading; line = ''; }
      line += c;
    }
    if (line) { g.fillText(line, 84, y); y += leading; }
  }
  g.fillStyle = '#2B2623';
  paragraph(state.ending.narration, 31, 52);
  y += 26; paragraph('“' + state.ending.dialogue + '”', 26, 43);
  y = Math.max(y + 50, 815);
  g.fillStyle = '#2C6E73';
  for (let day = 0; day < 3; day++) {
    const stops = state.log.slice(day * 4, day * 4 + 4).map(stop => stop.name);
    g.font = font(22); g.fillText(`第 ${day + 1} 日   ${stops.join('  ·  ')}`, 84, y, 820); y += 51;
  }
  g.fillStyle = '#D94E3B'; g.font = font(25); g.fillText(`环岛邮戳  ${state.stamps.length} / 6`, 84, 1168);
  return canvas.toBuffer('image/png');
}

// These capabilities exist only in the in-process context of the bundled game.
export function createIslandJournalHost({ db, repo, gameId, gameDataDir, assertPermission }) {
  const title = name => `与${name}的纸盒环岛手账`;
  const alive = sessionId => {
    assertPermission('save:rw');
    const saved = repo.session(gameId, sessionId);
    if (!saved) throw bad('这张车票已经收起', 404);
    return saved;
  };
  function snapshot(name) {
    assertPermission('bridge:read');
    const character = findCharacterByDisplayName(db, name);
    if (!character) throw bad('请选择一位可以按姓名识别的同行邻舍', 404);
    const slots = standingSlots(db);
    const rows = db.prepare('SELECT slot_id,image_url FROM expression_standings WHERE character_id=?').all(character.id);
    const sprites = availableStandingImages(rows, slots);
    const world = !!getWorldSetting();
    const outfits = buildOutfitInjectionBlocks(getActiveOutfits(character.id));
    const appearance = buildCharacterImageAppearance(character);
    const cameraAppearance = !outfits && /[a-z]{3}/i.test(appearance) && !/[\u3400-\u9fff]/u.test(appearance) ? appearance.slice(0, 1800) : '';
    const life = recentGameLife(db, character.id);
    const recent = [
      ...(life.moments || []).map(m => `最近的朋友圈写道：「${m.content}」`),
      ...(life.schedules || []).flatMap(s => s.activities.map(a => `${s.date} ${a.time}，${a.activity}${a.location ? '，地点是' + a.location : ''}。${a.detail}`)),
    ].join('\n');
    return {
      avatar: character.avatar_path, standing: sprites.normal || character.standing_url || character.avatar_path,
      expressions: Object.fromEntries(slots.map(s => [s.name, sprites[s.id]]).filter(([, url]) => url)),
      profile: {
        world, prefix: world ? getSystemRulesWithWorld({ roleplay: false }) : getSystemRules({ roleplay: false }),
        integration: world ? getWorldIntegrationRule('event') : '',
        persona: buildCharacterPersona(character, { variant: 'full', outfits: null }) || name,
        outfit: outfits ? [outfits.lead, outfits.tail].join('\n') : '', cameraAppearance, recent, emotions: slots.map(s => s.name),
      },
    };
  }
  function commit(sessionId, state, revision, operationId, delta = 0) {
    assertPermission('save:rw');
    return db.transaction(() => {
      const { economy, scope, account } = playerWallet();
      state.gold = account.available;
      if (delta) {
        const sourceKey = `game:${gameId}:${sessionId}:${operationId}`;
        if (delta < 0 && account.available < -delta) throw bad('小镇钱包中的可用金币不足', 409);
        const receipt = economy[delta > 0 ? 'mint' : 'burn']({
          ...scope, accountId: account.accountId, amount: Math.abs(delta), sourceKey, idempotencyKey: sourceKey,
          reasonCode: delta > 0 ? 'island_travel_supply' : 'island_travel_shop',
        });
        state.gold = receipt.accounts.find(a => a.accountId === account.accountId).available;
      }
      return repo.write(gameId, sessionId, title(state.companion), state, revision);
    }).immediate();
  }
  async function postcard(sessionId, photoId, data) {
    const saved = alive(sessionId);
    const photo = saved.state.photos.find(p => p.id === photoId);
    if (!photo) throw bad('相纸不属于这次旅行', 404);
    const name = `postcard-${validId(photoId)}.png`;
    const dir = inside(gameDataDir, validId(sessionId)), target = inside(dir, name);
    const url = `/game-media/${gameId}/${sessionId}/${name}`;
    if (fs.existsSync(target)) return url;
    if (typeof data !== 'string' || data.length > 1400000 || !/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(data)) throw bad('明信片需要有效的景箱画面');
    const base = sharp(Buffer.from(data.slice(data.indexOf(',') + 1), 'base64'), { limitInputPixels: 4000000 });
    const picture = await base.resize(960, 680, { fit: 'cover' }).png().toBuffer();
    const figure = portraitPath(saved.state.expressions[photo.emotion]) || portraitPath(saved.state.standing) || portraitPath(saved.state.avatar);
    const overlays = [];
    if (figure) {
      const person = await sharp(figure).rotate().resize(370, 550, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true }).catch(() => null);
      if (person) overlays.push({ input: person.data, left: 950 - person.info.width, top: 680 - person.info.height });
    }
    const png = await sharp(picture).composite(overlays).png().toBuffer();
    alive(sessionId);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(target, png);
    return url;
  }
  function publish(sessionId, state, revision) {
    alive(sessionId);
    const character = findCharacterByDisplayName(db, state.companion);
    if (!character) throw bad('无法识别同行角色，手账已保留，可稍后重试', 409);
    const folder = getImageDir('game');
    fs.mkdirSync(folder, { recursive: true });
    const newFiles = [];
    function place(name, bytes) {
      const target = inside(folder, name);
      if (!fs.existsSync(target) && !fs.existsSync(target.replace(/\.png$/, '.avif'))) {
        const temp = inside(folder, `journal-${randomUUID()}.tmp`);
        try { fs.writeFileSync(temp, bytes); fs.renameSync(temp, target); newFiles.push(target); }
        finally { fs.rmSync(temp, { force: true }); }
      }
      return buildImageUrl('game', name);
    }
    try {
      for (const photo of state.photos) {
        if (photo.status === 'ready' && photo.url) continue;
        if (!photo.fallback) throw bad('还有一张相纸正在显影，请稍候装订', 409);
        const file = regularFile(gameDataDir, `${validId(sessionId)}/postcard-${validId(photo.id)}.png`);
        photo.url = place(`island-${sessionId}-${photo.id}.png`, fs.readFileSync(file));
        photo.status = 'postcard';
      }
      state.bookUrl = place(`island-${sessionId}-journal.png`, traveloguePage(state));
      state.phase = 'bound'; state.ended = true;
      const result = db.transaction(() => {
        const stops = [...new Set(state.log.map(s => s.name))].join('、');
        applyMemoryActions({ conversationId: `char_${character.id}`, sourceRawStartId: null, sourceRawEndId: null,
          dedupeKey: `game:${gameId}:${sessionId}`, actions: [{ action: 'create', memory: {
            memoryType: 'event', subject: 'character', importance: 2, tags: ['棋盘旅行', '环岛手账'],
            judgment: `和玩家玩了《纸盒环岛手账》。在微缩棋盘上一起经过${stops}，收集了${state.stamps.length}枚邮戳。${state.ending.narration}`,
          } }] });
        return repo.write(gameId, sessionId, title(state.companion), state, revision);
      }).immediate();
      invalidateGalleryCache();
      return result;
    } catch (error) {
      for (const file of newFiles) fs.rmSync(file, { force: true });
      throw error;
    }
  }
  return {
    characters() {
      assertPermission('bridge:read');
      return listNamedGameCharacters(db).map(c => ({ name: c.name, avatar: c.avatar_path, standing: c.standing_url }));
    },
    snapshot, commit, postcard, publish,
    provisions() {
      assertPermission('bridge:read');
      return { gold: playerWallet().account.available, townBag: db.prepare(`SELECT name, COUNT(*) AS count FROM backpack_items
        WHERE ${PLAYER_ITEM_SQL} AND collected_at IS NOT NULL AND status='ready' GROUP BY name ORDER BY MAX(id) DESC`).all() };
    },
  };
}
