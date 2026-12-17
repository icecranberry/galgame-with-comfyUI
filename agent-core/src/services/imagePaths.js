import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { assignGalleryImageTimes, rememberGalleryImageTime, forgetGalleryImageTime } from './galleryImageTimes.js';
import { purgeImageRevisions } from './imageRevisions.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// 默认落在 agent-core/data/images；测试或离线脚本可用 IMAGES_DIR 指到别处，
// 避免像「清理测试产物」那样误伤真实图片目录。
const DATA_DIR = process.env.IMAGES_DIR
  ? path.resolve(process.env.IMAGES_DIR)
  : path.resolve(__dirname, '..', '..', 'data', 'images');
const AVATARS_DIR = path.resolve(__dirname, '..', '..', 'data', 'avatars');
export const USER_AVATAR_FILE = path.join(AVATARS_DIR, 'user_avatar.png');

export const IMAGE_CATEGORIES = {
  wardrobe: { dir: 'wardrobe', label: '服装预览' },
  photo_studio: { dir: 'photo_studio', label: '照相馆' },
  chat:      { dir: 'chat',      label: '聊天' },
  moments:   { dir: 'moments',   label: '朋友圈' },
  events:    { dir: 'events',    label: '奇遇' },
  game:      { dir: 'game',      label: '游戏' },
  gifts:     { dir: 'gifts',     label: '送礼' },
  avatargen: { dir: 'avatargen', label: '头像' },
  peek:      { dir: 'peek',      label: '日程' },
  mailbox:   { dir: 'mailbox',   label: '信箱' },
  diary:     { dir: 'diary',     label: '日记' },
  chatbg:    { dir: 'chatbg',    label: '聊天背景' },
  emoji:     { dir: 'emoji',     label: '表情包' },
  items:     { dir: 'items',     label: '道具' },
  standing:  { dir: 'standing',  label: '立绘' },
  expression_standing: { dir: 'expression_standing', label: '表情立绘' },
  newspaper: { dir: 'newspaper', label: '报纸' }, // 《邻舍日报》新闻配图
  media:     { dir: 'media',     label: '传媒' }, // 媒体内容页（论坛 / 报纸 / 暗网 …）的帖子封面
  media_avatars: { dir: 'media_avatars', label: '路人头像' },
  town_service: { dir: 'town_service', label: '小镇生活' }, // 打工与服务共用此目录
  // 建筑功能的写真/合影/纪念品（buildingFeatures/media.js 的 generatePortraitImage 落这里）。
  // 没登记就 getImageDir 直接抛 Unknown image category，三种生成型模板全部走不到结算。
  building_features: { dir: 'building_features', label: '建筑作品' },
};

export const LEGACY_CATEGORY = 'history';
export const LEGACY_DIR = DATA_DIR;
export const LEGACY_URL_PREFIX = '/images';

export const PENDING_DIR = path.join(DATA_DIR, '.pending');

export function getPendingDir() {
  return PENDING_DIR;
}

export function getVersionsDir() {
  return path.join(DATA_DIR, '.versions');
}

export function getImageDir(category) {
  if (category === LEGACY_CATEGORY) return LEGACY_DIR;
  const cat = IMAGE_CATEGORIES[category];
  if (!cat) throw new Error(`Unknown image category: ${category}`);
  return path.join(DATA_DIR, cat.dir);
}

export function buildImageUrl(category, filename) {
  if (category === LEGACY_CATEGORY) return `${LEGACY_URL_PREFIX}/${filename}`;
  const cat = IMAGE_CATEGORIES[category];
  if (!cat) throw new Error(`Unknown image category: ${category}`);
  return `/images/${cat.dir}/${filename}`;
}

export function extractCategoryFromUrl(url) {
  const match = url.match(/^\/images\/([^/]+)\/([^/]+)$/);
  if (match) {
    const folder = match[1];
    for (const [cat, info] of Object.entries(IMAGE_CATEGORIES)) {
      if (info.dir === folder) return cat;
    }
    return null;
  }
  if (url.match(/^\/images\/[^/]+$/)) return LEGACY_CATEGORY;
  return null;
}

/**
 * 本地图片 URL 是否仍能被静态服务命中（存在性检查必须与 app.js 的静态挂载口径一致）：
 * /images/**（含 .pending 子目录与历史根目录）、/avatars/** 映射到磁盘后检查文件；
 * .png URL 命中同名 .avif（压缩后替换）也算存在；处理百分号编码（表情包中文文件名），
 * 解码结果限制在目录内防编码逃逸；映射不了的形态（data:/外链等）一律视为存在。
 */
export function imageUrlExists(url) {
  const cleanUrl = String(url || '').replace(/\?.*$/, '');
  let decoded;
  try { decoded = decodeURIComponent(cleanUrl); } catch { decoded = cleanUrl; }

  if (decoded.startsWith('/avatars/')) {
    const filePath = path.resolve(AVATARS_DIR, '.' + decoded.slice('/avatars'.length));
    return filePath.startsWith(AVATARS_DIR + path.sep) && fs.existsSync(filePath);
  }

  const imgMatch = decoded.match(/^\/images\/(.+)$/);
  if (imgMatch) {
    // 与 imageAvifFallback 相同的接受面：解码后必须仍落在数据目录内（防 %2e%2e 编码逃逸）
    const filePath = path.resolve(DATA_DIR, imgMatch[1]);
    if (!filePath.startsWith(DATA_DIR + path.sep)) return false;
    if (fs.existsSync(filePath)) return true;
    // PNG 已被 AVIF 压缩替换时，按 .png URL 请求会由回退中间件返回 .avif 内容
    if (/\.png$/i.test(filePath)) return fs.existsSync(filePath.replace(/\.png$/i, '.avif'));
    return false;
  }

  return true;
}

export function saveBase64Image(category, filename, dataUri) {
  const dir = getImageDir(category);
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, filename);
  const url = buildImageUrl(category, filename);
  if (fs.existsSync(filePath)) {
    const previous = fs.statSync(filePath);
    assignGalleryImageTimes([{ url, name: filename, mtime: previous.mtimeMs, birthtime: previous.birthtimeMs }]);
  }
  const base64 = dataUri.replace(/^data:image\/\w+;base64,/, '');
  fs.writeFileSync(filePath, Buffer.from(base64, 'base64'));
  rememberGalleryImageTime(url);
  return url;
}

export function deleteImageFileByUrl(url) {
  const cleanUrl = String(url || '').replace(/\?.*$/, '');
  const category = extractCategoryFromUrl(cleanUrl);
  if (!category) return false;

  // 文件名安全提取：**只禁止路径分隔符与控制字符**，其余（含中文——表情包文件名就是中文）
  // 一律放行。踩过的坑：原来用 `[\w.\- ]+` 白名单，而 JS 的 `\w` 不匹配非 ASCII，
  // 于是「char_80_哭_1788362733025.png」被判非法直接 return false —— 中文表情包静默删不掉。
  // 安全性不依赖字符白名单，而由下面的「解析后必须仍在目录内」双保险保证。
  let filename = cleanUrl.split('/').pop() || '';
  try { filename = decodeURIComponent(filename); } catch { /* 非法编码：按原样处理 */ }
  if (!filename || filename === '.' || filename === '..') return false;
  if (/[\\/\u0000-\u001f]/.test(filename)) return false;
  if (path.basename(filename) !== filename) return false;

  const dir = getImageDir(category);
  const filePath = path.join(dir, filename);
  // 双保险：解析后的真实路径必须仍位于目录内
  if (path.resolve(filePath) !== path.resolve(dir, filename)) return false;
  if (!path.resolve(filePath).startsWith(path.resolve(dir) + path.sep)) return false;
  let removed = false;
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    removed = true;
  }
  // AVIF 压缩会把原 PNG 换成同名 .avif；按 .png URL 删除时把孪生文件一并清掉
  const avifTwin = /\.png$/i.test(filename) ? filePath.replace(/\.png$/i, '.avif') : null;
  if (avifTwin && fs.existsSync(avifTwin)) {
    try { fs.unlinkSync(avifTwin); } catch { /* 孪生删除失败不影响主流程 */ }
    removed = true;
  }
  if (removed && !fs.existsSync(filePath) && (!avifTwin || !fs.existsSync(avifTwin))) forgetGalleryImageTime(cleanUrl);
  purgeImageRevisions(cleanUrl);
  return removed;
}

export function getAllImageDirs() {
  const dirs = [{ category: LEGACY_CATEGORY, dir: LEGACY_DIR, urlPrefix: LEGACY_URL_PREFIX }];
  for (const [cat, info] of Object.entries(IMAGE_CATEGORIES)) {
    dirs.push({
      category: cat,
      dir: path.join(DATA_DIR, info.dir),
      urlPrefix: `/images/${info.dir}`,
      label: info.label,
    });
  }
  return dirs;
}
