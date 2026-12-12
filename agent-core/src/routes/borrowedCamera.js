import express from 'express';
import { config } from '../config.js';
import { getDb } from '../db/index.js';
import { createBorrowedCamera } from '../services/borrowedCamera.js';
import { planBorrowedShot, renderBorrowedShot } from '../services/borrowedCameraCapture.js';

const router = express.Router();
let camera;
let timer;

function service() {
  return camera ??= createBorrowedCamera({
    db: getDb(), plan: planBorrowedShot, render: renderBorrowedShot,
    scheduleEnabled: () => config.features.schedule !== false,
  });
}

function tick() {
  service().tick().catch(error => console.error('[borrowed-camera] 调度失败', error.message));
}

export function startBorrowedCameraScheduler() {
  if (timer) return;
  service().recover();
  timer = setInterval(tick, 60000);
  timer.unref();
  tick();
}

function id(value) {
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw Object.assign(new Error('胶卷编号无效'), { status: 400 });
  }
  return Number(value);
}

function endpoint(handler) {
  return (req, res) => {
    try {
      res.set('Cache-Control', 'no-store').json(handler(req));
    } catch (error) {
      if (!error.status) console.error('[borrowed-camera]', error.message);
      res.status(error.status || 500).json({ error: error.status ? error.message : '胶卷读写失败' });
    }
  };
}

router.get('/', endpoint(req => service().list(req.query.before == null ? undefined : id(req.query.before))));
router.post('/', endpoint(req => service().borrow(req.body?.characterId, req.body?.theme)));
router.post('/:id/:action', endpoint(req => {
  const film = service().act(id(req.params.id), req.params.action, req.body?.shotId);
  if (req.params.action === 'shoot') tick();
  return film;
}));

export default router;
