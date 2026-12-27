import express from 'express';
import { createPhotoStudioService, getRecognizedPoseCatalog, photoStudioCapability, POSE_GALLERY_DIR } from '../services/photoStudioService.js';
import { getStudioBackgrounds, generateStudioBackground } from '../services/photoStudioBackgrounds.js';
import { describeStudioPose } from '../services/photoStudioPose.js';
import { queryStudioCatalog } from '../services/photoStudioCatalog.js';
import { createPhotoStudioFinishService } from '../services/photoStudioFinish.js';
import { broadcast } from '../services/unifiedStreamBus.js';
import { createPhotoStudioQueue } from '../services/photoStudioQueue.js';
import { config } from '../config.js';
import { POSE_3D_ID, photoStudioPose3DCapability, pose3DCapabilityResult, validatePose3DInput } from '../services/photoStudioPose3D.js';

import { createStudioTaskReporter } from '../services/photoStudioTasks.js';

const router = express.Router();
const reportTask = createStudioTaskReporter();
function publish(event, data) {
  broadcast(event, data);
  reportTask(data);
}
const studio = createPhotoStudioService({ publish });
const finishes = createPhotoStudioFinishService();

async function boundedCapability(check, fallback) {
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(check),
      new Promise(resolve => { timer = setTimeout(() => resolve(fallback), 6000); }),
    ]);
  } catch (error) {
    console.warn('[photoStudio] 能力探测失败:', error.message);
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

export const photoStudioQueue = createPhotoStudioQueue({
  studio: { ...studio, preview: input => studio.preview(input, { batch: true }) },
  finishes, publish,
});
router.post('/batches', async (req, res) => {
  try {
    let request = req.body || {};
    if (request.input?.poseId === POSE_3D_ID && typeof request.id === 'string' && /^[a-zA-Z0-9_-]{8,80}$/.test(request.id)) {
      const previous = photoStudioQueue.get(request.id);
      if (previous) return res.status(202).json({ batch: previous });
      const pose3d = validatePose3DInput(request.input);
      request = { ...request, input: { ...request.input, pose3d } };
    }
    res.status(202).json({ batch: await photoStudioQueue.submit(request) });
  }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.get('/batches/:id', (req, res) => {
  const batch = photoStudioQueue.get(req.params.id);
  if (!batch) return res.status(404).json({ error: '找不到这组连拍' });
  res.json({ batch });
});
router.post('/batches/:id/stop', (req, res) => {
  try { res.json({ batch: photoStudioQueue.stop(req.params.id) }); }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.get('/finishes', (_req, res) => res.json({ finishes: finishes.list(), defaults: finishes.defaults() }));
router.put('/finish-defaults', (req, res) => {
  try { res.json({ defaults: finishes.setDefaults(req.body || {}) }); }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.post('/jobs/:id/finish/retry', async (req, res) => {
  try { res.json({ job: await studio.retryFinish(req.params.id) }); }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.put('/jobs/:id/finish', express.raw({ type: 'image/png', limit: '32mb' }), async (req, res) => {
  try {
    let recipe;
    try { recipe = JSON.parse(decodeURIComponent(req.get('X-Studio-Recipe') || '')); }
    catch { return res.status(400).json({ error: '装裱参数无效' }); }
    const reuse = req.get('X-Studio-Reuse') ?? 'true';
    if (!['true', 'false'].includes(reuse)) return res.status(400).json({ error: '新片沿用参数无效' });
    const finish = await finishes.store(req.params.id, recipe, req.body, { reuseForNewPhotos: reuse === 'true' });
    publish('photo_studio_ready', { job: studio.job(req.params.id) });
    res.json({ finish, defaults: finishes.defaults() });
  } catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.use('/assets', express.static(POSE_GALLERY_DIR, { maxAge: '7d', index: false, dotfiles: 'deny' }));
router.get('/catalog', async (req, res) => {
  try {
    const poses = await getRecognizedPoseCatalog();
    if (!Object.keys(req.query).length) return res.json({ poses });
    const { entries, ...pagination } = queryStudioCatalog(poses, req.query, { poses: true });
    res.json({ poses: entries, ...pagination });
  } catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.get('/capability', async (req, res) => {
  res.set('Cache-Control', 'no-store');
  try {
    const [capability, pose3d] = await Promise.all([
      boundedCapability(photoStudioCapability, { available: false, engine: 'Anima', error: '默认 Anima 暗房检查超时，请重试' }),
      boundedCapability(() => photoStudioPose3DCapability(config.comfyui.url, { refresh: req.query.refreshPose3D === '1' }),
        pose3DCapabilityResult('3D 摄影棚能力检查超时，请重试')),
    ]);
    res.json({ ...capability, pose3d });
  } catch (error) {
    const message = `能力检查失败：${error.message}`;
    res.status(500).json({ available: false, engine: 'Anima', error: message, pose3d: pose3DCapabilityResult(message) });
  }
});
router.get('/characters', (_req, res) => res.json({ characters: studio.listCharacters() }));
router.get('/backgrounds', (req, res) => {
  try {
    const catalog = getStudioBackgrounds();
    if (!Object.keys(req.query).length) return res.json(catalog);
    const { entries, ...pagination } = queryStudioCatalog(catalog.entries, req.query);
    res.json({ ...catalog, entries, ...pagination });
  } catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.post('/describe-pose', async (req, res) => {
  try { res.json(await describeStudioPose(req.body || {})); }
  catch (error) { res.status(error.status || 502).json({ error: error.message }); }
});
router.post('/background-draft', async (req, res) => {
  try { res.json(await generateStudioBackground(req.body?.description)); }
  catch (error) { res.status(error.status || 502).json({ error: error.message }); }
});
router.get('/jobs', (_req, res) => res.json({ jobs: studio.list(), batch: photoStudioQueue.current() }));
router.post('/prompt-preview', async (req, res) => {
  try { res.json(await studio.preview(req.body || {})); }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.post('/clothing-draft', async (req, res) => {
  try { res.json(await studio.clothingDraft(req.body || {})); }
  catch (error) { res.status(error.status || 502).json({ error: error.message }); }
});
router.get('/jobs/:id', (req, res) => {
  const job = studio.job(req.params.id);
  if (!job) return res.status(404).json({ error: '找不到这次拍摄' });
  res.json({ job });
});
router.get('/jobs/:id/pose3d', async (req, res) => {
  try { res.set('Cache-Control', 'no-store').json({ pose3d: await studio.pose3DDetail(req.params.id) }); }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
router.post('/jobs', async (req, res) => {
  try { res.status(202).json({ job: await studio.submit(req.body || {}) }); }
  catch (error) { res.status(error.status || 500).json({ error: error.message }); }
});
export default router;
