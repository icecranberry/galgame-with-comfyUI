import { Router } from 'express';
import {
  listBackpack, listActiveEffects, openChest, listRecoverableItems, recoverUsedItem,
  useItem, discardItem, collectItem, removeActiveEffect, injectCharacterState,
} from '../services/itemService.js';
import { startGiftNarrative, getGiftNarrative } from '../services/itemGiftNarrative.js';

const router = Router();

// GET /api/items — 背包内容（已收下）+ 待收下道具 + 宝箱冷却状态 + 生效中的效果
router.get('/', (req, res) => {
  try {
    const backpack = listBackpack();
    res.json({ ...backpack, activeEffects: listActiveEffects() });
  } catch (err) {
    console.error('[items] list error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/items/chest/open — 有库存先蓄力两秒，缺货现场生成。
router.post('/chest/open', async (req, res) => {
  try {
    const result = await openChest();
    if (!result.ok) {
      return res.status(409).json({ error: result.error, cooldownRemaining: result.cooldownRemaining });
    }
    res.json(result);
  } catch (err) {
    console.error('[items] open chest error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

router.get('/recovery/items', (req, res) => {
  try {
    res.json({ items: listRecoverableItems() });
  } catch (err) {
    console.error('[items] list recoverable items error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

router.post('/recovery/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: '道具编号无效' });
  try {
    const result = recoverUsedItem(id);
    if (!result.ok) return res.status(409).json({ error: result.error });
    res.json(result);
  } catch (err) {
    console.error('[items] recover used item error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/items/inject — 神说内部路由：直接给角色注入状态或变装（默认 24 小时）
router.post('/inject', (req, res) => {
  try {
    const { character_id, kind, name, description, hours } = req.body || {};
    const result = injectCharacterState({ characterId: character_id, kind, name, description, hours });
    if (!result.ok) return res.status(400).json({ error: result.error });
    res.json(result);
  } catch (err) {
    console.error('[items] inject error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/items/:id/collect — 收下道具（收下后才出现在背包、才可使用）
router.post('/:id/collect', (req, res) => {
  try {
    const result = collectItem(Number(req.params.id));
    if (!result.ok) return res.status(404).json({ error: result.error });
    res.json(result);
  } catch (err) {
    console.error('[items] collect error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/items/:id/use — 使用道具（body: { character_id }）
router.post('/:id/use', (req, res) => {
  try {
    const { character_id } = req.body || {};
    if (!character_id) return res.status(400).json({ error: '缺少 character_id' });
    const result = useItem(Number(req.params.id), character_id === 'user' ? 'user' : Number(character_id));
    if (!result.ok) return res.status(400).json({ error: result.error });
    // 小镇货摊买来的礼物：道具已消费，故事与配图异步产出，走 item_gift_* 推送。
    if (result.gift) {
      const { id } = startGiftNarrative({ item: result.item, characterId: Number(character_id) });
      return res.json({ ok: true, gift: true, sessionId: id,
        characterName: result.characterName, itemName: result.item?.name || '' });
    }
    res.json(result);
  } catch (err) {
    console.error('[items] use error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/items/gift/:id  礼物叙事状态（前端错过 SSE 时兜底查询）
router.get('/gift/:id', (req, res) => {
  const task = getGiftNarrative(req.params.id);
  if (!task) return res.status(404).json({ error: '这段礼物叙事已经结束' });
  res.json(task);
});

// DELETE /api/items/effects/:id — 提前移除已生效的效果
router.delete('/effects/:id', (req, res) => {
  try {
    const result = removeActiveEffect(Number(req.params.id));
    if (!result.ok) return res.status(404).json({ error: result.error });
    res.json(result);
  } catch (err) {
    console.error('[items] remove effect error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/items/:id — 丢弃道具
router.delete('/:id', (req, res) => {
  try {
    const result = discardItem(Number(req.params.id));
    if (!result.ok) return res.status(404).json({ error: result.error });
    res.json(result);
  } catch (err) {
    console.error('[items] discard error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
