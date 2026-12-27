/**
 * 图片压缩调度器
 *
 * - 定时任务：平时小压缩（30min / 3张），凌晨大压缩（10min / 15张）
 * - 立即压缩：全量处理直到最新文件，SSE 推送进度，可取消
 * - 状态持久化：cursor 机制记录处理进度，重启续传
 * - 多目录支持：历史平铺 + chat/moments/events/gifts/avatargen/peek 子目录
 * - 两种压缩模式：
 *   OxiPng — 无损重编码 PNG (compressionLevel=9, palette, effort=10)，覆盖原文件
 *   AVIF   — 转 AVIF quality=50, effort=4，删除原 PNG
 */

import sharp from 'sharp';
import { writeImageWithWorkflow } from './imageWorkflowMetadata.js';
import { readdir, stat, unlink, rename } from 'fs/promises';
import { dirname, resolve, join } from 'path';
import { fileURLToPath } from 'url';
import { existsSync, readFileSync, statSync, writeFileSync } from 'fs';
import { broadcast } from './unifiedStreamBus.js';
import { startBackgroundTask } from './imageEditTasks.js';
import { config, updateCompressConfig } from '../config.js';
import { getAllImageDirs, buildImageUrl } from './imagePaths.js';
import { assignGalleryImageTimes } from './galleryImageTimes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const STATE_FILE = resolve(__dirname, '..', '..', 'data', 'image-compressor-state.json');

// ── 默认状态 ──
const DEFAULT_STATE = {
  groups: {},        // { flat: { lastProcessedFile, totalProcessed }, chat: { ... }, ... }
  totalProcessed: 0,
  totalOriginalBytes: 0,
  totalCompressedBytes: 0,
  lastRun: null,
};

// ── 运行时状态 ──
let state = { ...DEFAULT_STATE };
let schedulerTimer = null;
let schedulerProcessing = false;

let batchTask = null;

// ── 状态持久化 ──

function loadState() {
  try {
    if (existsSync(STATE_FILE)) {
      const raw = readFileSync(STATE_FILE, 'utf-8');
      const loaded = JSON.parse(raw);

      // 检测旧格式并自动升级
      if (loaded.lastProcessedFile && !loaded.groups) {
        const oldFile = loaded.lastProcessedFile;
        state = { ...DEFAULT_STATE };
        state.groups.history = { lastProcessedFile: oldFile, totalProcessed: loaded.totalProcessed || 0 };
        state.totalProcessed = loaded.totalProcessed || 0;
        state.totalOriginalBytes = loaded.totalOriginalBytes || 0;
        state.totalCompressedBytes = loaded.totalCompressedBytes || 0;
        state.lastRun = loaded.lastRun || null;
        console.log('[imageCompressor] State upgraded from legacy format');
      } else {
        state = { ...DEFAULT_STATE, ...loaded };
        if (!state.groups) state.groups = {};
      }
      validateCursorsAgainstDisk();
      batchTask = null;
    }
  } catch (e) {
    console.warn('[imageCompressor] Failed to load state, using defaults:', e.message);
    state = { ...DEFAULT_STATE };
  }
}

function saveState() {
  try {
    const toSave = { ...state };
    writeFileSync(STATE_FILE, JSON.stringify(toSave, null, 2), 'utf-8');
  } catch (e) {
    console.error('[imageCompressor] Failed to save state:', e.message);
  }
}

function ensureGroup(groupKey) {
  if (!state.groups[groupKey]) {
    state.groups[groupKey] = { lastProcessedFile: null, totalProcessed: 0 };
  }
}

/**
 * 数据复制/迁移后，文件创建时间会变成复制时间，旧 cursor 指向的文件不再是同一物理文件。
 * 如果 cursor 文件的创建时间晚于状态里最后一次运行时间，说明状态来自旧安装，丢弃该组 cursor。
 */
function validateCursorsAgainstDisk() {
  const lastRunMs = state.lastRun ? Date.parse(state.lastRun) : 0;
  if (!lastRunMs) return;
  const dirs = new Map(getAllImageDirs().map(d => [d.category, d.dir]));
  for (const [folder, group] of Object.entries(state.groups)) {
    if (!group?.lastProcessedFile) continue;
    const dir = dirs.get(folder);
    if (!dir) continue;
    const filePath = join(dir, group.lastProcessedFile);
    let currentBirthtimeMs = 0;
    if (existsSync(filePath)) {
      try { currentBirthtimeMs = statSync(filePath).birthtimeMs; } catch {}
    }
    if (isCursorFileStaleAfterCopy(lastRunMs, currentBirthtimeMs)) {
      const staleTotal = group.totalProcessed || 0;
      state.groups[folder] = { lastProcessedFile: null, totalProcessed: 0 };
      state.totalProcessed = Math.max(0, (state.totalProcessed || 0) - staleTotal);
      console.warn(`[imageCompressor] Cursor for ${folder} invalidated after data copy/migration`);
    }
  }
}

// ── 文件列表（多目录扫描）──

async function listAllPngFiles() {
  const dirs = getAllImageDirs();
  const allFiles = [];

  for (const { category, dir } of dirs) {
    if (!existsSync(dir)) continue;
    const files = await readdir(dir);
    const pngs = files.filter(f => /\.png$/i.test(f));

    const BATCH = 64;
    for (let i = 0; i < pngs.length; i += BATCH) {
      const batch = pngs.slice(i, i + BATCH);
      const results = await Promise.all(
        batch.map(async (name) => {
          const fullPath = join(dir, name);
          try {
            const s = await stat(fullPath);
            return { name, fullPath, folder: category, mtime: s.mtimeMs, birthtime: s.birthtimeMs,
              url: buildImageUrl(category, name), size: s.size };
          } catch { return null; }
        })
      );
      for (const r of results) if (r) allFiles.push(r);
    }
  }

  // 即使尚未打开相册，也要在转码改变文件时间之前冻结首次时间。
  assignGalleryImageTimes(allFiles);
  allFiles.sort((a, b) => a.mtime - b.mtime);
  return allFiles;
}

// ── 单张压缩 ──

async function compressOne(fileInfo, type = config.compression.type) {
  const { name, fullPath: inputPath, folder, size } = fileInfo;
  const baseName = name.replace(/\.png$/i, '');
  const dir = dirname(inputPath);
  const isAvif = type === 'avif';

  const result = {
    filename: name,
    folder,
    originalSize: size,
    compressedSize: 0,
    success: false,
    elapsed: 0,
  };

  const t0 = performance.now();

  try {
    if (isAvif) {
      const outPath = join(dir, `${baseName}.avif`);
      const tmpPath = join(dir, `${name}.tmp`);
      await writeImageWithWorkflow(
        sharp(inputPath).avif({ quality: 50, effort: 4 }), inputPath, tmpPath, 'avif',
      );
      await rename(tmpPath, outPath);

      const outStat = await stat(outPath);
      result.compressedSize = outStat.size;
      result.success = true;

      ensureGroup(folder);
      state.groups[folder].lastProcessedFile = name;
      state.groups[folder].totalProcessed = (state.groups[folder].totalProcessed || 0) + 1;
      state.totalProcessed++;
      state.totalOriginalBytes += size;
      state.totalCompressedBytes += result.compressedSize;
      state.lastRun = new Date().toISOString();
      saveState();

      await unlink(inputPath);
    } else {
      const tmpPath = join(dir, `${name}.tmp`);
      await writeImageWithWorkflow(
        sharp(inputPath).png({ compressionLevel: 9, palette: true, effort: 10 }), inputPath, tmpPath, 'png',
      );

      const tmpStat = await stat(tmpPath);
      result.compressedSize = tmpStat.size;

      if (tmpStat.size >= size) {
        await unlink(tmpPath);
        console.log(`[imageCompressor] Skipped ${name}: compressed size (${tmpStat.size}) >= original (${size})`);
        result.success = false;
        result.error = 'no_reduction';
      } else {
        await rename(tmpPath, inputPath);
        result.success = true;
      }

      ensureGroup(folder);
      state.groups[folder].lastProcessedFile = name;
      state.groups[folder].totalProcessed = (state.groups[folder].totalProcessed || 0) + 1;
      state.totalProcessed++;
      state.totalOriginalBytes += size;
      state.totalCompressedBytes += result.compressedSize;
      state.lastRun = new Date().toISOString();
      saveState();
    }

    return result;
  } catch (err) {
    result.elapsed = Math.round(performance.now() - t0);
    result.error = err.message;
    result.success = false;

    const tmpPath = join(dir, `${name}.tmp`);
    try { if (existsSync(tmpPath)) await unlink(tmpPath); } catch {}

    return result;
  }
}

// ── 获取待处理文件列表 ──

function isCursorFileStaleAfterCopy(lastRunMs, fileBirthtimeMs) {
  return !fileBirthtimeMs || fileBirthtimeMs > lastRunMs;
}

function selectPendingFilesAfterCursors(candidates, folderCursors) {
  const folderFileMap = {};
  for (const file of candidates) {
    if (!folderFileMap[file.folder]) folderFileMap[file.folder] = [];
    folderFileMap[file.folder].push(file);
  }

  const pending = [];
  for (const [folder, files] of Object.entries(folderFileMap)) {
    files.sort((a, b) => a.mtime - b.mtime);
    const cursor = folderCursors[folder];
    if (cursor) {
      const cursorIdx = files.findIndex(f => f.name === cursor);
      const startIdx = cursorIdx >= 0 ? cursorIdx + 1 : 0;
      pending.push(...files.slice(startIdx));
    } else {
      pending.push(...files);
    }
  }

  pending.sort((a, b) => a.mtime - b.mtime);
  return pending;
}

async function getPendingFiles(limit, cursorOnly = false, includeRecent = false, ignoreCursor = false) {
  const allFiles = await listAllPngFiles();
  if (allFiles.length === 0) return [];

  // 每个 folder 内跳过 cursor 之前的文件
  const folderCursors = {};
  for (const [folder, group] of Object.entries(state.groups)) {
    folderCursors[folder] = group.lastProcessedFile || null;
  }

  const now = Date.now();
  const safeBoundary = now - 5 * 60 * 1000;

  const candidates = [];
  for (const file of allFiles) {
    if (!includeRecent && file.mtime >= safeBoundary) continue;

    candidates.push(file);
  }

  if (ignoreCursor) {
    const pending = [...candidates];
    pending.sort((a, b) => a.mtime - b.mtime);
    return limit > 0 && !cursorOnly ? pending.slice(0, limit) : pending;
  }

  const pending = selectPendingFilesAfterCursors(candidates, folderCursors);

  if (limit > 0 && !cursorOnly) {
    return pending.slice(0, limit);
  }
  return pending;
}

// ── 批量压缩 ──

async function compressBatch(limit) {
  const files = await getPendingFiles(limit);
  if (files.length === 0) return { processed: 0, files: [] };

  const results = [];
  for (const file of files) {
    const result = await compressOne(file);
    results.push(result);
  }

  return { processed: results.filter(r => r.success).length, files: results };
}

// ── 定时调度器 ──

const SCHEDULE_CONFIG = {
  peak:   { interval: 10 * 60 * 1000, batch: 3  },
  offPeak: { interval: 10 * 60 * 1000, batch: 15 },
  offPeakStart: 2,
  offPeakEnd: 5,
};

function isOffPeak() {
  const hour = new Date().getHours();
  return hour >= SCHEDULE_CONFIG.offPeakStart && hour < SCHEDULE_CONFIG.offPeakEnd;
}

function getScheduleConfig() {
  return isOffPeak() ? SCHEDULE_CONFIG.offPeak : SCHEDULE_CONFIG.peak;
}

async function schedulerTick() {
  if (schedulerProcessing) return;
  if (!config.compression.enabled) return;
  if (batchTask?.processing) return;

  schedulerProcessing = true;
  try {
    const cfg = getScheduleConfig();
    const result = await compressBatch(cfg.batch);
    if (result.processed > 0) {
      console.log(`[imageCompressor] Scheduled: ${result.processed} files compressed (${isOffPeak() ? 'off-peak' : 'peak'})`);
    }
  } catch (err) {
    console.error('[imageCompressor] Scheduler tick error:', err.message);
  } finally {
    schedulerProcessing = false;
  }
}

function reschedule() {
  if (schedulerTimer) clearInterval(schedulerTimer);
  if (!config.compression.enabled) return;

  schedulerTimer = setTimeout(() => {
    schedulerTick();
    schedulerTimer = setInterval(() => {
      schedulerTick();
      const cfg = getScheduleConfig();
      if (schedulerTimer._interval !== cfg.interval) {
        clearInterval(schedulerTimer);
        schedulerTimer = setInterval(schedulerTick, cfg.interval);
      }
    }, getScheduleConfig().interval);
  }, 60_000);
}

// ── 立即压缩（全量，SSE 推送进度）──

async function runFullCompression(batch, card, type) {
  function report(phase, file = '', error) {
    batch.phase = phase;
    batch.currentFile = file;
    const { id, current, total } = batch;
    broadcast('image_compress_progress', { id, phase, current, total, currentFile: file, error,
      errors: batch.processing ? [] : batch.errors });
    if (batch.processing) card.onProgress({ phase, stage: phase === 'scanning' ? '扫描图库' : '压缩 ' + current + '/' + total,
      progress: total ? current / total : null });
  }
  const stats = { compressed: 0, skipped: 0, savedBytes: 0 };
  try {
    report('scanning');
    const pending = await getPendingFiles(0, true, true, true);
    batch.total = pending.length;
    for (const file of pending) {
      if (batch.cancelled) break;
      report('running', file.name);
      const result = await compressOne(file, type);
      if (result.success) {
        stats.compressed++;
        stats.savedBytes += result.originalSize - result.compressedSize;
      } else if (result.error === 'no_reduction') stats.skipped++;
      else batch.errors.push({ file: file.name, error: result.error });
      batch.current++;
    }
    batch.processing = false;
    report(batch.cancelled ? 'cancelled' : 'complete');
    card.succeed({ ...stats, cancelled: batch.cancelled, current: batch.current, total: batch.total,
      failed: batch.errors.length, errors: batch.errors.slice(0, 10) });
  } catch (error) {
    batch.processing = false;
    report('error', '', error.message);
    card.fail(error, { ...stats, current: batch.current, total: batch.total, failed: batch.errors.length });
  }
}

// ── 公共 API ──

export function getState() {
  return {
    enabled: config.compression.enabled,
    compressionType: config.compression.type,
    totalProcessed: state.totalProcessed,
    totalOriginalBytes: state.totalOriginalBytes,
    totalCompressedBytes: state.totalCompressedBytes,
    lastRun: state.lastRun,
    task: batchTask ? {
      id: batchTask.id,
      phase: batchTask.phase,
      current: batchTask.current,
      total: batchTask.total,
      currentFile: batchTask.currentFile,
      errors: batchTask.errors?.length || 0,
      processing: batchTask.processing,
    } : null,
  };
}

export function updateServiceConfig({ enabled, type }) {
  if (enabled !== undefined || type !== undefined) {
    updateCompressConfig({ enabled, type });
  }
  reschedule();
  return getState();
}

export function startFullCompression() {
  if (batchTask?.processing || schedulerProcessing) return { error: '已有压缩任务进行中', busy: true };
  const type = config.compression.type;
  const card = startBackgroundTask({ action: 'compress', meta: { type }, durable: true });
  // 扫描之前就占用批次，避免重复提交和定时压缩同时处理同一源文件。
  batchTask = { id: card.id, onProgress: card.onProgress, cancelled: false, current: 0, total: 0, errors: [], processing: true };
  void runFullCompression(batchTask, card, type);
  return { started: true, task_id: card.id };
}

export function cancelCompression(id) {
  if (!batchTask?.processing || (id && batchTask.id !== id)) {
    return { error: '该压缩任务已结束' };
  }
  batchTask.cancelled = true;
  batchTask.onProgress({ phase: 'stopping', stage: '当前文件处理后停止',
    progress: batchTask.total ? batchTask.current / batchTask.total : null });
  return { cancelled: true };
}

export function startScheduler() {
  loadState();
  console.log(`[imageCompressor] 压缩术式已载入。${config.compression.enabled ? '已启用' : '已关闭'}，工具 ${config.compression.type}，累计处理 ${state.totalProcessed} 张`);
  reschedule();
}

// 仅测试用：暴露纯逻辑，避免测试直接依赖真实 data 目录。
export const __test = {
  isCursorFileStaleAfterCopy,
  selectPendingFilesAfterCursors,
};
