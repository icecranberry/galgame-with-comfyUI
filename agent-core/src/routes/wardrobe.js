import { Router } from 'express';
import { getWardrobeService } from '../services/wardrobeService.js';

export function createWardrobeRouter() {
  const router = Router();
  router.get('/:id/wardrobe/candidates', (req, res) => {
    try { res.json({ candidates: getWardrobeService().list(req.params.id) }); }
    catch (error) { res.status(error.status || 500).json({ error: error.message }); }
  });
  router.post('/:id/wardrobe/candidates', async (req, res) => {
    try { res.status(202).json({ candidate: await getWardrobeService().submit(req.params.id, req.body || {}) }); }
    catch (error) { res.status(error.status || 500).json({ error: error.message }); }
  });
  router.delete('/:id/wardrobe/candidates/:candidateId', (req, res) => {
    try { getWardrobeService().discard(req.params.id, req.params.candidateId); res.json({ ok: true }); }
    catch (error) { res.status(error.status || 500).json({ error: error.message }); }
  });
  return router;
}
