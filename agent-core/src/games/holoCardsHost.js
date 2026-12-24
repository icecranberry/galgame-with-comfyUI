import { userSubject } from '../services/userSubject.js';
import { playerStandingImages } from '../services/expressionStandingAssets.js';
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { config, getNovelaiApiKey } from '../config.js';
import { buildCharacterImageAppearance, buildCharacterPersona, extractAppearanceIdentityCorpus,
  extractCharacterEnglishName, extractCharacterIdentityTag } from '../services/characterPersona.js';
import { availableStandingImages, standingSlots } from '../services/expressionStandingAssets.js';
import { imageUrlExists, LEGACY_DIR, USER_AVATAR_FILE } from '../services/imagePaths.js';
import { isImageProviderUnavailable } from '../services/imageServiceHealth.js';
import { parseCharacterLoras } from '../services/groupImageLoraMatcher.js';
import { saveGameOutput } from './gameMedia.js';
import { bad, MEDIA_DIR, regularFile } from './gamePaths.js';

const GAME = 'holo-card-arena';
const SAVE = 'holo-card-arena-collection';
const localImage = url => /^\/(?:images|avatars)\//.test(url || '') && imageUrlExists(url);

const cardNegative = 'signature, watermark, text, writing, letters, logo, typography, card frame, border, UI overlay, infographic, collage, split screen, multiple views, low quality, low resolution';
const figureNegative = 'cropped head, cropped face, blurry face, extra people, duplicate character, multiple heads, extra limbs, extra hands, bad hands, fused fingers, extra digits, disembodied hands, warped anatomy, duplicate equipment';
const cardStyles = {
  scene: {
    style: 'solo, dramatic anime game key visual',
    negativePrompt: `${cardNegative}, ${figureNegative}, plain white background, empty background`,
  },
  subject: {
    style: 'solo, anime game key visual',
    negativePrompt: `${cardNegative}, ${figureNegative}, scenery, patterned background, colored background, cast shadow on background, ground plane`,
  },
  background: {
    style: 'scenic, anime game environment key visual',
    negativePrompt: `${cardNegative}, plain white background, people, person, face, character, figure, human silhouette, human reflection, portrait`,
  },
};

function localAsset(url) {
  let pathname;
  try { pathname = decodeURIComponent(url.split('?')[0]); } catch { return null; }
  const roots = { '/images/': LEGACY_DIR, '/avatars/': path.dirname(USER_AVATAR_FILE),
    [`/game-media/${GAME}/${SAVE}/`]: path.join(MEDIA_DIR, GAME, SAVE) };
  for (const [prefix, root] of Object.entries(roots)) {
    if (!pathname.startsWith(prefix)) continue;
    let file = path.resolve(root, pathname.slice(prefix.length));
    if (!file.startsWith(root + path.sep)) return null;
    let stat = fs.statSync(file, { throwIfNoEntry: false });
    if (!stat && prefix === '/images/' && /\.png$/i.test(file)) {
      file = file.replace(/\.png$/i, '.avif');
      stat = fs.statSync(file, { throwIfNoEntry: false });
    }
    if (stat?.isFile()) return { file, stat };
  }
  return null;
}

function forgeStore(db, assertPermission) {
  const statements = new Map();
  const statement = sql => {
    assertPermission('save:rw');
    if (!statements.has(sql)) statements.set(sql, db.prepare(sql));
    return statements.get(sql);
  };
  return {
    migrate() {
      // Move the complete old ledger and remove it from the wallet in one SQLite transaction.
      db.transaction(() => {
        const source = statement("SELECT json_type(state_json,'$.forge') AS type FROM game_sessions WHERE session_id=? AND game_id=?").get(SAVE, GAME);
        if (source?.type !== 'object') return;
        statement(`INSERT OR IGNORE INTO hca_forge_entries(session_id,card_id,status,entry_json)
          SELECT s.session_id,e.key,json_extract(e.value,'$.status'),e.value
          FROM game_sessions s,json_each(s.state_json,'$.forge') e
          WHERE s.session_id=? AND s.game_id=? AND e.type='object'
            AND json_extract(e.value,'$.card.id')=e.key
            AND json_extract(e.value,'$.status') IN ('pending','fallback','ready')`).run(SAVE, GAME);
        statement(`INSERT OR IGNORE INTO hca_forge_tray(session_id,card_id)
          SELECT s.session_id,e.card_id FROM game_sessions s,json_each(s.state_json,'$.tray') t
            JOIN hca_forge_entries e ON e.session_id=s.session_id AND e.card_id=t.value
          WHERE s.session_id=? AND s.game_id=? AND t.type='text' AND e.status IN ('ready','fallback')
            AND COALESCE(json_extract(e.entry_json,'$.textOnly'),0)=0
            AND COALESCE(json_extract(e.entry_json,'$.useStanding'),0)=0
            AND json_type(s.state_json,'$.cards.' || json_quote(e.card_id))='object'`).run(SAVE, GAME);
        statement(`UPDATE game_sessions SET state_json=json_remove(state_json,'$.forge','$.tray'),
          revision=revision+1,updated_at=? WHERE session_id=? AND game_id=?`).run(Date.now(), SAVE, GAME);
      }).immediate();
    },
    pending() {
      return statement(`SELECT card_id AS id,json_extract(entry_json,'$.textOnly') AS textOnly,
        json_extract(entry_json,'$.idle') AS idle FROM hca_forge_entries WHERE session_id=? AND status='pending'`).all(SAVE);
    },
    load(id) {
      const value = statement('SELECT entry_json FROM hca_forge_entries WHERE session_id=? AND card_id=?').pluck().get(SAVE, id);
      return value ? JSON.parse(value) : null;
    },
    save(entry) {
      const id = entry.card.id;
      const put = statement(`INSERT INTO hca_forge_entries(session_id,card_id,status,entry_json) VALUES(?,?,?,?)
        ON CONFLICT(session_id,card_id) DO UPDATE SET status=excluded.status,entry_json=excluded.entry_json`);
      const save = () => put.run(SAVE, id, entry.status, JSON.stringify(entry));
      if (entry.status === 'pending' || entry.textOnly || entry.useStanding) { save(); return; }
      db.transaction(() => {
        // Ownership and the pending-to-finished transition are checked in the same commit.
        statement(`INSERT OR IGNORE INTO hca_forge_tray(session_id,card_id)
          SELECT e.session_id,e.card_id FROM hca_forge_entries e JOIN game_sessions s ON s.session_id=e.session_id
          WHERE e.session_id=? AND e.card_id=? AND e.status='pending'
            AND COALESCE(json_extract(e.entry_json,'$.textOnly'),0)=0
            AND s.game_id=? AND json_type(s.state_json,?)='object'`).run(SAVE, id, GAME, '$.cards.' + JSON.stringify(id));
        save();
      }).immediate();
    },
    tray() {
      return statement(`SELECT t.card_id FROM hca_forge_tray t JOIN hca_forge_entries e USING(session_id,card_id)
          WHERE t.session_id=? AND COALESCE(json_extract(e.entry_json,'$.useStanding'),0)=0
        UNION SELECT card_id FROM hca_forge_entries WHERE session_id=? AND status='pending'
          AND COALESCE(json_extract(entry_json,'$.textOnly'),0)=0
          AND COALESCE(json_extract(entry_json,'$.useStanding'),0)=0`).pluck().all(SAVE, SAVE);
    },
    seen(ids) {
      statement(`DELETE FROM hca_forge_tray WHERE session_id=? AND card_id IN (
        SELECT e.card_id FROM json_each(?) requested JOIN hca_forge_entries e ON e.card_id=requested.value
        WHERE e.session_id=? AND e.status IN ('ready','fallback'))`).run(SAVE, JSON.stringify([].concat(ids)), SAVE);
    },
  };
}

export function createHoloCardsHost(repo, assertPermission, generateGameImage) {
  const db = repo.db;
  const ledger = forgeStore(db, assertPermission);
  // imageSkill initializes ComfyUI's node catalog. Load it only for an active card game.
  let imageQueueIdle;
  let loadingQueue;
  const thumbnailDir = path.join(MEDIA_DIR, GAME, 'thumbnails');
  const inFlight = new Map();
  let renderTail = Promise.resolve();
  function printFile(url) {
    if (url?.startsWith('./assets/')) {
      return regularFile(repo.game(GAME).install_path, 'web/' + url.slice(2));
    }
    return url && localAsset(url)?.file;
  }
  async function cachedThumbnail(key, render) {
    assertPermission('bridge:read');
    if (inFlight.has(key)) return inFlight.get(key);
    const file = path.join(thumbnailDir, key + '.webp');
    try { return await fs.promises.readFile(file); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
    if (inFlight.has(key)) return inFlight.get(key);
    const job = renderTail.then(async () => {
      const bytes = await render();
      if (!bytes) return null;
      await fs.promises.mkdir(thumbnailDir, { recursive: true });
      const temp = file + '.' + randomUUID() + '.tmp';
      try {
        await fs.promises.writeFile(temp, bytes);
        await fs.promises.rename(temp, file);
      } finally { await fs.promises.rm(temp, { force: true }); }
      return bytes;
    });
    renderTail = job.catch(() => {});
    inFlight.set(key, job);
    try { return await job; }
    finally { inFlight.delete(key); }
  }
  async function smallPrintInput(file, size, format, options) {
    const { default: sharp } = await import('sharp');
    return sharp(file, { limitInputPixels: 40_000_000 }).rotate()
      .resize({ width: size, height: size, fit: 'inside', withoutEnlargement: true })
      .toFormat(format, options).toBuffer();
  }
  function cardArt(cardId, part, version) {
    if (!['subject', 'background', 'scene'].includes(part)) throw bad('无效的闪卡图层');
    const assetId = version ? `${cardId}/${part}/${version}` : `${cardId}/${part}`;
    const key = createHash('sha256').update(assetId).digest('hex');
    return { key, url: `/game-media/${GAME}/${SAVE}/${key}.png`, path: path.join(MEDIA_DIR, GAME, SAVE, key + '.png') };
  }
  function available() {
    assertPermission('image:generate');
    return !isImageProviderUnavailable() &&
      (config.comfyui.imageProvider === 'novelai' ? Boolean(getNovelaiApiKey()) : Boolean(config.comfyui.url));
  }
  return {
    ledger,
    printAssetUrl(url) {
      assertPermission('bridge:read');
      const stat = localAsset(url)?.stat;
      return stat ? url + (url.includes('?') ? '&' : '?') + 'print=' + stat.mtimeMs + '-' + stat.size : url;
    },
    cardThumbnail(signature, render) {
      if (!/^[a-f0-9]{64}$/.test(signature)) throw bad('无效的缩略图版本');
      return cachedThumbnail('card-' + signature, async () => {
        const { createCanvas, loadImage, Path2D, DOMMatrix } = await import('@napi-rs/canvas');
        return render({
          createCanvas, Path2D, DOMMatrix,
          async loadImage(url) {
            const file = printFile(url);
            return file ? loadImage(await smallPrintInput(file, 680, 'png')) : null;
          },
        });
      });
    },
    async thumbnailArtwork(url, display) {
      assertPermission('bridge:read');
      if (typeof url !== 'string' || url.length > 1500 ||
          (!url.startsWith('/') && !/^\.\/assets\/series-[1-4]\.webp$/.test(url))) return null;
      const file = printFile(url);
      if (!file) return null;
      const stat = await fs.promises.stat(file);
      const revision = stat.mtimeMs + '-' + stat.size;
      const size = display === 'hd' ? 2048 : display === '1' ? 1080 : 640;
      const key = createHash('sha256').update(JSON.stringify([1, file, revision, size])).digest('hex');
      const options = display === 'hd' ? { quality: 92 } : undefined;
      const bytes = await cachedThumbnail('art-' + key, () => smallPrintInput(file, size, 'webp', options));
      const versioned = /^\.\/assets\//.test(url) ? false : new URLSearchParams(url.split('?')[1]).get('print') === revision;
      return { bytes, versioned };
    },
    roster() {
      assertPermission('bridge:read');
      const slots = standingSlots(db).slice(0, 16);
      const grouped = new Map();
      for (const row of db.prepare('SELECT character_id,slot_id,image_url FROM expression_standings WHERE character_id IS NOT NULL AND image_url IS NOT NULL').all()) {
        if (!grouped.has(row.character_id)) grouped.set(row.character_id, []);
        grouped.get(row.character_id).push(row);
      }
      const characters = db.prepare("SELECT id, COALESCE(NULLIF(TRIM(display_name),''), name) AS name,standing_url,avatar_path,short_prompt FROM characters ORDER BY id").all();
      return characters.map(row => {
        const sprites = availableStandingImages(grouped.get(row.id) || [], slots);
        const persona = row.short_prompt || '';
        const works = Array.from(persona.matchAll(/《([^》]{1,50})》/gu), match => match[1]);
        const traits = persona.match(/温柔|冷静|开朗|傲娇|内向|外向|沉稳|活泼|毒舌|热血|寡言|胆小|好奇/gu) || [];
        return { id: row.id, name: row.name, characterTraits: [...new Set([...works, ...traits])], standingUrl: localImage(row.standing_url) ? row.standing_url : '',
          artUrl: [row.standing_url, sprites.normal, row.avatar_path].find(localImage) || '',
          expressions: slots.map(slot => sprites[slot.id]).filter(localImage), expressionSlots: slots.length };
      });
    },
    profile(characterId, { variant = 'short' } = {}) {
      assertPermission('bridge:read');
      if (characterId === 'user') {
        const me = userSubject(db);
        return { imageName: me.display_name, appearance: me.appearance, persona: me.reference || me.display_name,
          portrait: playerStandingImages(db).normal || (localImage('/avatars/user_avatar.png') ? '/avatars/user_avatar.png' : '') };
      }
      if (!Number.isSafeInteger(characterId)) return null;
      const row = db.prepare('SELECT id,name,display_name,base_prompt,short_prompt FROM characters WHERE id=?').get(characterId);
      if (!row) return null;
      // These are permanent printed editions. Outfit design belongs to the series, independent of the town schedule.
      return { persona: buildCharacterPersona(row, { variant, person: row.display_name || row.name, outfits: null, fallbackToBase: false }),
        appearance: buildCharacterImageAppearance(row),
        identityTag: extractCharacterIdentityTag(row), englishName: extractCharacterEnglishName(row),
        identityCorpus: extractAppearanceIdentityCorpus(row.base_prompt) };
    },
    async saveSeriesCover(data) {
      assertPermission('save:rw');
      if (typeof data !== 'string' || data.length > 500000 ||
          !/^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(data)) throw bad('封面图片格式或大小不正确');
      const { default: sharp } = await import('sharp');
      const bytes = await sharp(Buffer.from(data.split(',')[1], 'base64'), { limitInputPixels: 20_000_000 })
        .rotate().resize(720, 1008, { fit: 'cover' }).png().toBuffer();
      const name = 'series-cover-' + createHash('sha256').update(bytes).digest('hex') + '.png';
      const directory = path.join(MEDIA_DIR, GAME, SAVE);
      await fs.promises.mkdir(directory, { recursive: true });
      await fs.promises.writeFile(path.join(directory, name), bytes);
      return `/game-media/${GAME}/${SAVE}/${name}`;
    },
    async renderSeriesCover(characterId, prompt, signal) {
      assertPermission('bridge:read');
      const resident = db.prepare('SELECT loras FROM characters WHERE id=?').get(characterId);
      if (!resident) throw bad('封面主角已不存在，请重新选择', 409);
      return generateGameImage({ sessionId: SAVE, prompt, width: 832, height: 1216,
        normalizeCountTags: false, negativePrompt: 'text, watermark, letters, card border, packaging mockup' },
      () => ({ loras: parseCharacterLoras(resident) }), { submitRetries: 0, signal });
    },
    available,
    idle() {
      if (!available()) return false;
      if (!imageQueueIdle) {
        loadingQueue ||= import('../services/imageSkill.js')
          .then(module => { imageQueueIdle = module.isImageQueueIdle; })
          .catch(() => { loadingQueue = null; });
        return false;
      }
      return imageQueueIdle();
    },
    cached(cardId, part, version) {
      assertPermission('save:rw');
      const art = cardArt(cardId, part, version);
      return fs.existsSync(art.path) ? art.url : '';
    },
    discardFailedRedraw(cardId, version) {
      if (!version || ledger.load(cardId)?.failedRedraw !== version) return;
      for (const part of ['subject', 'background', 'scene']) {
        fs.rmSync(cardArt(cardId, part, version).path, { force: true });
      }
    },
    async render(card, prompt, callbacks, part) {
      assertPermission('bridge:read');
      assertPermission('image:generate');
      const entry = ledger.load(card.id);
      if (!entry || entry.status !== 'pending') throw bad('这张牌没有等待显影的底片', 409);
      const art = cardArt(card.id, part, entry.version);
      if (fs.existsSync(art.path)) return { url: art.url };
      const providerKey = config.comfyui.imageProvider === 'novelai' ? '' :
        createHash('sha256').update(String(config.comfyui.url).replace(/\/+$/, '')).digest('hex');
      if (providerKey && entry.remote?.providerKey === providerKey && entry.remote.part === part) {
        const { resumeComfyWorkflow } = await import('../services/comfyClient.js');
        const recovered = await resumeComfyWorkflow(entry.remote.promptId, callbacks.onProgress, callbacks);
        if (recovered?.images?.length) {
          return saveGameOutput({ success: true, images: recovered.images }, {
            outputScope: 'game', gameId: GAME, sessionId: SAVE, cardArtKey: art.key, cardCutout: part === 'subject', signal: callbacks.signal });
        }
      }
      const resident = part !== 'background' && Number.isSafeInteger(card.characterId)
        ? db.prepare('SELECT loras FROM characters WHERE id=?').get(card.characterId) : null;
      const size = card.rarity === 'SSR' ? { width: 1000, height: 1456 } : { width: 832, height: 1216 };
      const { style, negativePrompt } = cardStyles[part];
      // Only replace the default artist on card art. NovelAI uses its own artist field.
      const customArtist = config.comfyui.artist?.trim();
      const artist = customArtist && customArtist !== '@ebora' ? `${style}, ${customArtist}` : style;
      return generateGameImage({ sessionId: SAVE, ...size, negativePrompt, normalizeCountTags: false,
        prompt: providerKey ? prompt : `${style}, ${prompt}` },
      () => ({ artist, loras: resident ? parseCharacterLoras(resident) : [] }),
      { ...callbacks, onProgress(event) {
        if (providerKey && event.phase === 'submitted' && event.promptId) callbacks.onSubmitted?.({ providerKey, part, promptId: event.promptId });
        callbacks.onProgress?.(event);
      }, cardArtKey: art.key, cardCutout: part === 'subject', submitRetries: 0 });
    },
  };
}
