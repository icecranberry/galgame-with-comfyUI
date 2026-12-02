import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { bad, inside, OFFICIAL_DIR, regularFile, validId } from './gamePaths.js';
import { findCharacterByDisplayName, listNamedGameCharacters } from './gameBridge.js';
import { getSystemRules, getSystemRulesWithWorld, getWorldSetting } from '../db/worldRepository.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { buildCharacterPersona, buildCharacterImageAppearance, buildOutfitInjectionBlocks } from '../services/characterPersona.js';
import { getActiveOutfits } from '../services/outfitService.js';
import { availableStandingImages, standingSlots } from '../services/expressionStandingAssets.js';
import { getImageDir, USER_AVATAR_FILE, buildImageUrl } from '../services/imagePaths.js';
import { invalidateGalleryCache } from '../services/galleryCache.js';
import { encodeImageWithWorkflow } from '../services/imageWorkflowMetadata.js';
import { POLAROID_WIDTH, POLAROID_HEIGHT, POLAROID_WINDOW } from '../../../games/official/island-travel-journal/shared/polaroid.mjs';

const font = (size, family = 'serif') => `${size}px "Microsoft YaHei", "Noto Sans CJK SC", ${family}`;
const cover = path.join(OFFICIAL_DIR, 'island-travel-journal', 'web', 'cover.webp');

// Character cards do not have a dedicated gender column. Use explicit terms
// in the appearance or self-description, leaving ambiguous cards to the model.
function cameraSubject(character, appearance) {
  for (const text of [appearance, character.short_prompt, character.base_prompt]) {
    if (!text) continue;
    const male = /\b(?:1boy|male|man|boy)\b|男性|男孩|少年|男生/i.test(text);
    const female = /\b(?:1girl|female|woman|girl)\b|女性|女孩|少女|女生/i.test(text);
    if (male !== female) return male ? '1boy' : '1girl';
  }
  return '';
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

function renderTravelogue(state) {
  const canvas = createCanvas(1000, 1280), g = canvas.getContext('2d');
  g.fillStyle = '#FBF6EC'; g.fillRect(0, 0, 1000, 1280);
  g.strokeStyle = '#2C6E73'; g.lineWidth = 2; g.strokeRect(42, 42, 916, 1196);
  g.fillStyle = '#2C6E73'; g.font = 'bold 24px serif'; g.fillText('MINI TOUR  /  TRAVEL JOURNAL', 84, 114);
  g.font = font(64); g.fillText('纸盒环岛手账', 80, 222);
  g.fillStyle = '#7B4B2A'; g.font = font(27); g.fillText(`${state.companion}的环岛来信  ·  共 ${state.log.length} 站`, 84, 289, 812);
  let y = 365;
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
  paragraph(state.ending.narration, 29, 45);
  y += 26; paragraph('“' + state.ending.dialogue + '”', 24, 38);
  y = Math.max(y + 40, 856);
  g.fillStyle = '#2C6E73';
  for (let i = 0; i < state.log.length; i += 3) {
    const stops = state.log.slice(i, i + 3).map((stop, j) => `${i + j + 1}  ${stop.name}`);
    g.font = font(22); g.fillText(stops.join('    ·    '), 84, y, 820); y += 44;
  }
  g.fillStyle = '#AB4E37'; g.font = font(24);
  g.fillText(`本趟邮戳 ${state.stamps.length} 枚   ·   新点亮 ${state.newStamps?.length || 0} 枚   ·   带回海玻璃 ${state.reward || 0} 枚`, 84, 1168, 832);
  return canvas.toBuffer('image/png');
}

// The six landmarks are painted into the game's own cover. Frame the nearest
// one when no browser was open to photograph the actual 3D scene.
const landmarkCenters = [[.37, .54], [.69, .61], [.74, .38], [.6, .36], [.33, .24], [.26, .45]];
let coverImage, grain;
const { width: windowWidth, height: windowHeight } = POLAROID_WINDOW;
const handwriting = size => `${size}px "KaiTi", "STKaiti", "Kaiti SC", "Noto Serif CJK SC", "Microsoft YaHei", serif`;

async function offlineScene(photo) {
  coverImage ??= loadImage(cover).catch(error => { coverImage = null; throw error; });
  const image = await coverImage;
  const canvas = createCanvas(windowWidth, windowHeight);
  const [cx, cy] = landmarkCenters[Math.floor((Number(photo.tile) || 0) / 4)] || landmarkCenters[0];
  const w = Math.min(image.width * .45, image.height * .64 * windowWidth / windowHeight);
  const h = w * windowHeight / windowWidth;
  const x = Math.min(image.width - w, Math.max(0, image.width * cx - w / 2));
  const y = Math.min(image.height - h, Math.max(0, image.height * cy - h / 2));
  canvas.getContext('2d').drawImage(image, x, y, w, h, 0, 0, windowWidth, windowHeight);
  return canvas;
}

function paperGrain() {
  if (grain) return grain;
  grain = createCanvas(64, 64);
  const ink = grain.getContext('2d'), sheet = ink.createImageData(64, 64);
  let seed = 137;
  for (let i = 0; i < sheet.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    sheet.data[i] = 78; sheet.data[i + 1] = 55; sheet.data[i + 2] = 31;
    sheet.data[i + 3] = (seed >>> 30) * 2;
  }
  ink.putImageData(sheet, 0, 0);
  return grain;
}

function fitText(g, value, limit) {
  const chars = [...String(value || '').replace(/\s+/gu, ' ').trim()].slice(0, 160);
  if (g.measureText(chars.join('')).width <= limit) return chars.join('');
  while (chars.length && g.measureText(chars.join('') + '…').width > limit) chars.pop();
  return chars.join('') + '…';
}

function paintStamp(g, photo) {
  const index = (photo.tile - 2) / 4;
  g.save(); g.translate(651, 790); g.rotate(-.11);
  g.strokeStyle = '#ae7161'; g.fillStyle = '#a26559'; g.lineWidth = 2.3;
  g.beginPath(); g.arc(0, 0, 33, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 1; g.setLineDash([2.5, 3.5]);
  g.beginPath(); g.arc(0, 0, 28, 0, Math.PI * 2); g.stroke();
  g.textAlign = 'center'; g.font = handwriting(30);
  g.fillText(['潮', '汤', '狐', '铃', '灯', '祭'][index] || '岛', 0, 10);
  g.restore();
}

function paintSeaGlassTape(g) {
  g.save(); g.translate(625, 32); g.rotate(.075);
  g.fillStyle = '#bfd7cb'; g.beginPath(); g.moveTo(-57,-10);
  g.lineTo(51,-12); g.lineTo(48,-5); g.lineTo(52,1); g.lineTo(48,10);
  g.lineTo(-55,12); g.lineTo(-52,5); g.lineTo(-57,0); g.closePath(); g.fill();
  g.strokeStyle = '#eaf0d8'; g.lineWidth = 1.5;
  for (let x = -48; x < 45; x += 14) {
    g.beginPath(); g.arc(x, 2, 7, Math.PI, 2 * Math.PI); g.stroke();
  }
  g.fillStyle = '#69a89c'; g.strokeStyle = '#eef8e6'; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(3,-10); g.lineTo(12,-4); g.lineTo(10,5); g.lineTo(0,8); g.lineTo(-6,0);
  g.closePath(); g.fill(); g.stroke(); g.restore();
}

// Both frame and restore keep the photo window independent of its caption:
// a captured preview can arrive before the journal writer has supplied the inscription.
export function composePolaroid(image, state, photo, { fromPrint = false } = {}) {
  const canvas = createCanvas(POLAROID_WIDTH, POLAROID_HEIGHT), g = canvas.getContext('2d');
  const { x, y, width, height } = POLAROID_WINDOW;
  const paper = g.createLinearGradient(0, 0, POLAROID_WIDTH, POLAROID_HEIGHT);
  paper.addColorStop(0, '#fbf8ee'); paper.addColorStop(1, '#f5efe0');
  g.fillStyle = paper; g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = g.createPattern(paperGrain(), 'repeat'); g.fillRect(0, 0, canvas.width, canvas.height);
  if (fromPrint) {
    // Copy only the exposed film, including the original vignette and emulsion.
    g.drawImage(image, x, y, width, height, x, y, width, height);
  } else {
    const scale = Math.max(width / image.width, height / image.height);
    const sw = width / scale, sh = height / scale;
    g.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, x, y, width, height);
    g.fillStyle = photo.specialFilm ? 'rgba(244,190,121,.105)' : 'rgba(249,234,202,.035)';
    g.fillRect(x, y, width, height);
    const vignette = g.createRadialGradient(x + width / 2, y + height * .47, width * .21,
      x + width / 2, y + height / 2, width * .70);
    vignette.addColorStop(0, 'rgba(39,40,32,0)'); vignette.addColorStop(1, 'rgba(39,40,32,.16)');
    g.fillStyle = vignette; g.fillRect(x, y, width, height);
    g.globalAlpha = .35;
    g.fillStyle = g.createPattern(paperGrain(), 'repeat'); g.fillRect(x, y, width, height);
    g.globalAlpha = 1;
    g.strokeStyle = 'rgba(44,54,44,.17)'; g.lineWidth = 2;
    g.strokeRect(x + 1, y + 1, width - 2, height - 2);
  }
  if (photo.specialFilm) paintSeaGlassTape(g);
  const hasStamp = photo.kind === 'stamp';
  const right = hasStamp ? 596 : 712;
  g.fillStyle = '#314d47'; g.font = handwriting(43);
  const station = fitText(g, photo.name || '环岛留影', right - x - 106);
  g.fillText(station, x, 750);
  const stationWidth = g.measureText(station).width;
  g.fillStyle = '#746a55'; g.font = handwriting(25);
  g.fillText(fitText(g, photo.slot, 82), x + stationWidth + 18, 748);
  g.fillStyle = '#776e5d'; g.font = font(22);
  g.fillText(fitText(g, `${state.companion}  ·  第 ${photo.day || 1} 日`, right - x), x, 802);
  if (hasStamp) paintStamp(g, photo);
  g.strokeStyle = 'rgba(128,127,98,.3)'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(x, 842); g.lineTo(x + width, 842); g.stroke();
  g.font = handwriting(32); g.fillStyle = '#40675d';
  const caption = [...String(photo.caption || photo.stampCaption || '')].slice(0, 15).join('');
  g.fillText(fitText(g, caption, width - 14), x + 3, 901);
  return canvas.encode('png');
}

async function mountPortrait(canvas, state, photo) {
  const figure = portraitPath(state.expressions?.[photo.emotion]) || portraitPath(state.standing) || portraitPath(state.avatar);
  if (!figure) return;
  const pixels = await sharp(figure).rotate().resize(225, 314, { fit: 'inside' }).png().toBuffer().catch(() => null);
  if (!pixels) return;
  const portrait = await loadImage(pixels);
  const sample = createCanvas(8, 8).getContext('2d');
  sample.drawImage(portrait, 0, 0, 8, 8);
  const alpha = sample.getImageData(0, 0, 8, 8).data;
  const opaque = [0, 2, 5, 7, 16, 23, 40, 47, 56, 58, 61, 63].filter(i => alpha[i * 4 + 3] > 224).length >= 10;
  const g = canvas.getContext('2d'), x = canvas.width - portrait.width - 17, y = canvas.height - portrait.height - (opaque ? 16 : 0);
  g.save(); g.shadowColor = 'rgba(42,50,40,.24)'; g.shadowBlur = 7; g.shadowOffsetY = 3;
  if (opaque) {
    g.fillStyle = '#f5efe1'; g.fillRect(x - 5, y - 5, portrait.width + 10, portrait.height + 12);
    g.shadowColor = 'transparent';
  }
  g.drawImage(portrait, x, y); g.restore();
}

function storeAtomically(target, bytes, replace = false) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const temp = path.join(path.dirname(target), `.journal-${randomUUID()}.tmp`);
  try {
    fs.writeFileSync(temp, bytes);
    if (replace || !fs.existsSync(target)) fs.renameSync(temp, target);
  } finally { fs.rmSync(temp, { force: true }); }
}

function albumFile(filename) {
  const target = inside(getImageDir('game'), filename);
  return {
    exists: () => fs.existsSync(target) || fs.existsSync(target.replace(/\.png$/, '.avif')),
    url: buildImageUrl('game', filename),
    save(bytes) { storeAtomically(target, bytes); invalidateGalleryCache(); },
  };
}

// The image provider has published its own fresh PNG(s). Keep its first URL and
// the exact workflow text chunks, then discard any unselected batch outputs.
export async function frameAlbumPolaroid(result, state, photo, active) {
  const root = getImageDir('game');
  const urls = new Set([result.url, ...(result.urls || [])]);
  const files = [...urls].map(url => {
    const name = /^\/images\/game\/(\d+_[a-f\d-]{36}\.png)$/i.exec(url)?.[1];
    if (!name) throw bad('冲印服务返回了无效的相册文件', 502);
    return inside(root, name);
  });
  let framed = false;
  try {
    const raw = await fs.promises.readFile(regularFile(root, path.basename(files[0])));
    const pixels = await sharp(raw).rotate().resize(windowWidth, windowHeight, { fit: 'cover' }).png().toBuffer();
    const paper = await composePolaroid(await loadImage(pixels), state, photo);
    const output = await encodeImageWithWorkflow(sharp(paper).png(), raw, 'png');
    if (!active()) throw bad('这张相纸已经收起', 409);
    storeAtomically(files[0], output, true);
    framed = true;
    return { url: result.url, urls: [result.url] };
  } finally {
    for (const file of files.slice(framed ? 1 : 0)) fs.rmSync(file, { force: true });
    invalidateGalleryCache();
  }
}

// These capabilities exist only in the in-process context of the bundled game.
export function createIslandJournalHost({ db, repo, gameId, gameDataDir, assertPermission }) {
  const stagedShots = new Map();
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
    return {
      avatar: character.avatar_path, standing: sprites.normal || character.standing_url || character.avatar_path,
      expressions: Object.fromEntries(slots.map(s => [s.name, sprites[s.id]]).filter(([, url]) => url)),
      profile: {
        world, prefix: world ? getSystemRulesWithWorld({ roleplay: false }) : getSystemRules({ roleplay: false }),
        integration: world ? getWorldIntegrationRule('event') : '',
        persona: buildCharacterPersona(character, { variant: 'full', outfits: null }) || name,
        outfit: outfits ? [outfits.lead, outfits.tail].join('\n') : '', cameraAppearance,
        cameraSubject: cameraSubject(character, appearance), emotions: slots.map(s => s.name),
      },
    };
  }
  function commitTripAndDesk(sessionId, state, revision, desk, deskRevision) {
    assertPermission('save:rw');
    if (sessionId === 'island-desk') throw bad('无效的行程编号');
    return db.transaction(() => {
      repo.write(gameId, 'island-desk', '岸边的采集桌', desk, deskRevision);
      return repo.write(gameId, sessionId, `与${state.companion}的纸盒环岛手账`, state, revision);
    }).immediate();
  }
  function getPhoto(sessionId, photoId) {
    const { state } = alive(sessionId);
    const photo = state.photos?.find(p => p.id === photoId);
    if (!photo) throw bad('相纸不属于这次旅行', 404);
    return { state, photo };
  }
  async function composePostcard(state, photo, data, portraitMounted) {
    let picture;
    if (data === undefined) {
      picture = await offlineScene(photo);
    } else {
      if (typeof data !== 'string' || data.length > 1400000 || !/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(data)) {
        throw bad('相纸需要有效的景箱画面');
      }
      const source = Buffer.from(data.slice(data.indexOf(',') + 1), 'base64');
      const pixels = await sharp(source, { limitInputPixels: 4000000 })
        .resize(windowWidth, windowHeight, { fit: 'cover' }).png().toBuffer();
      picture = createCanvas(windowWidth, windowHeight);
      picture.getContext('2d').drawImage(await loadImage(pixels), 0, 0);
    }
    if (!data || !portraitMounted) await mountPortrait(picture, state, photo);
    return composePolaroid(picture, state, photo);
  }
  function shotFile(sessionId, photoId) {
    const name = `polaroid-${validId(photoId)}.png`;
    return { target: inside(gameDataDir, `${validId(sessionId)}/${name}`), url: `/game-media/${gameId}/${sessionId}/${name}` };
  }
  async function stagePostcard(sessionId, photoId, image, portraitMounted = false) {
    const { state, photo } = getPhoto(sessionId, photoId);
    const { target, url } = shotFile(sessionId, photoId);
    if (fs.existsSync(target)) return url;
    if (stagedShots.has(target)) return stagedShots.get(target);
    const shot = composePostcard(state, photo, image, portraitMounted).then(picture => {
      alive(sessionId);
      storeAtomically(target, picture);
      return url;
    }).finally(() => stagedShots.delete(target));
    stagedShots.set(target, shot);
    return shot;
  }
  async function postcard(sessionId, photoId, image, portraitMounted = false) {
    const { state, photo } = getPhoto(sessionId, photoId);
    if (photo.url && photo.status !== 'developing') return photo.url;
    const { target } = shotFile(sessionId, photoId);
    const album = albumFile(`island-${sessionId}-${photoId}.png`);
    if (album.exists()) return album.url;
    // An upload and an offline development failure can finish in either order.
    // Prefer the player's in-game shot when it is already being prepared.
    if (stagedShots.has(target)) await stagedShots.get(target).catch(() => {});
    const picture = fs.existsSync(target)
      ? await composePolaroid(await loadImage(target), state, photo, { fromPrint: true })
      : await composePostcard(state, photo, image, portraitMounted);
    alive(sessionId);
    if (!album.exists()) album.save(picture);
    return album.url;
  }
  function traveloguePage(sessionId, state) {
    alive(sessionId);
    const album = albumFile(`island-${validId(sessionId)}-journal.png`);
    if (!album.exists()) album.save(renderTravelogue(state));
    return album.url;
  }
  return {
    characters() {
      assertPermission('bridge:read');
      return listNamedGameCharacters(db).map(c => ({ name: c.name, avatar: c.avatar_path, standing: c.standing_url }));
    },
    snapshot, commitTripAndDesk, stagePostcard, postcard, traveloguePage,
  };
}
