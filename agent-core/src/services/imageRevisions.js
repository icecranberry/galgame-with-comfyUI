import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { fileURLToPath } from 'url';
import { getDb } from '../db/index.js';
import { getVersionsDir } from './imagePaths.js';
import { assignGalleryImageTimes, rememberGalleryImageTime } from './galleryImageTimes.js';
import { hasOpenEditTask } from './imageEditTasks.js';
import { registerRevisionKind, saveRevision, listRevisions, purgeRevisions } from './revisions.js';

const AGENT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const STRAY_FILE_AGE_MS = 60 * 60 * 1000;

const toStored = p => path.relative(AGENT_ROOT, p);
const fromStored = p => path.resolve(AGENT_ROOT, p);
const versionPath = file => path.join(getVersionsDir(), file);
const cleanUrl = url => String(url || '').replace(/\?.*$/, '');

function httpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// 图片压缩会把 x.png 换成同名 x.avif，URL 不变；两个都在时对外返回的是 avif
export function avifTwin(storedPath) {
  return /\.png$/i.test(storedPath) ? storedPath.replace(/\.png$/i, '.avif') : null;
}

function currentFile(storedPath) {
  const twin = avifTwin(storedPath);
  if (twin && fs.existsSync(twin)) return twin;
  return fs.existsSync(storedPath) ? storedPath : null;
}

function copyToVersions(filePath) {
  const file = randomUUID() + path.extname(filePath);
  fs.mkdirSync(getVersionsDir(), { recursive: true });
  fs.copyFileSync(filePath, versionPath(file));
  return file;
}

registerRevisionKind('image', {
  exists: payload => fs.existsSync(versionPath(payload.file)),
  purge: payload => fs.rmSync(versionPath(payload.file), { force: true }),
  orphaned: row => !currentFile(fromStored(row.payload.path)),

  restore(row) {
    if (hasOpenEditTask(row.target)) throw httpError('这张图还有未完成的编辑任务，请先确认或放弃', 409);
    const storedPath = fromStored(row.payload.path);
    const current = currentFile(storedPath);
    if (!current) throw httpError('原图已不存在', 404);

    const archived = copyToVersions(current);
    const s = fs.statSync(current);
    const dest = path.join(path.dirname(storedPath),
      path.basename(storedPath, path.extname(storedPath)) + path.extname(row.payload.file));
    const staging = dest + '.restoring';
    try {
      fs.copyFileSync(versionPath(row.payload.file), staging);
      saveRevision({ kind: 'image', target: row.target, action: 'restore', payload: { file: archived, path: row.payload.path } });
      fs.renameSync(staging, dest);
    } catch (err) {
      fs.rmSync(staging, { force: true });
      fs.rmSync(versionPath(archived), { force: true });
      throw err;
    }
    if (current !== dest) fs.rmSync(current, { force: true });
    assignGalleryImageTimes([{ url: row.target, name: path.basename(current), mtime: s.mtimeMs, birthtime: s.birthtimeMs }]);
    rememberGalleryImageTime(row.target);
    return { url: row.target };
  },

  sweep() {
    const dir = getVersionsDir();
    if (!fs.existsSync(dir)) return;
    const referenced = new Set(getDb().prepare("SELECT payload FROM revisions WHERE kind = 'image'").all()
      .map(r => JSON.parse(r.payload).file));
    const now = Date.now();
    for (const name of fs.readdirSync(dir)) {
      if (referenced.has(name)) continue;
      const filePath = path.join(dir, name);
      try {
        if (now - fs.statSync(filePath).mtimeMs > STRAY_FILE_AGE_MS) fs.rmSync(filePath, { force: true });
      } catch {}
    }
  },
});

/** 原图即将被覆盖前调用：把当前文件存成一个历史版本 */
export function archiveImage({ url, targetPath, action }) {
  const current = targetPath && currentFile(targetPath);
  if (!current) return null;
  const file = copyToVersions(current);
  return saveRevision({ kind: 'image', target: cleanUrl(url), action, payload: { file, path: toStored(targetPath) } });
}

export function listImageRevisions(url) {
  return listRevisions('image', cleanUrl(url)).map(row => ({
    id: row.id,
    action: row.action,
    createdAt: row.created_at,
    url: `/images/.versions/${row.payload.file}`,
  }));
}

export function purgeImageRevisions(url) {
  purgeRevisions('image', cleanUrl(url));
}
