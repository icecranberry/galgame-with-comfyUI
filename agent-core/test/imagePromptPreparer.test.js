import test from 'node:test';
import assert from 'node:assert/strict';
import { composeImagePrompt, prepareImagePrompt } from '../src/services/imagePromptPreparer.js';
import { keywordSearchImagePromptKnowledge, retrieveImagePromptKnowledge } from '../src/services/imagePromptKnowledge.js';
import { IMAGE_PROMPT_TAG_KNOWLEDGE } from '../src/db/imagePromptTagKnowledgeData.js';
import { getDb, seedImagePromptKnowledge } from '../src/db/index.js';

const ALL_LIB_ITEMS = IMAGE_PROMPT_TAG_KNOWLEDGE.map(item => ({
  ...item,
  id: item.knowledgeId,
}));

const FRAMEWORK_ITEMS = [
  { id: 'ipk.count.solo', category: 'count_identity', priority: 90, executableTags: [] },
  { id: 'ipk.pose.geometry', category: 'pose_geometry', priority: 100, executableTags: [] },
  { id: 'ipk.camera.default', category: 'camera', priority: 100, executableTags: [] },
];

test('never appends solo or standalone person-count tags', () => {
  const prompt = 'She stands behind a seated figure in a classroom, one hand on their lower back, the other hand reaching between their thighs.';
  const result = composeImagePrompt(prompt, [...FRAMEWORK_ITEMS, ...ALL_LIB_ITEMS], {
    ragQuery: '教室里站在她身后扶着腰，两个人，2girls',
  });
  const tags = result.selectedTags.map(t => t.tag);
  assert.equal(tags.includes('solo'), false);
  assert.equal(tags.includes('2girls'), false);
});

test('blocks posture and leg tags that conflict with original prompt or each other', () => {
  const sittingPrompt = 'Two people share the frame: she sits in a leather chair, legs crossed, with a pen on her thigh where an erection is lying uncovered.';
  const res1 = composeImagePrompt(sittingPrompt, [...FRAMEWORK_ITEMS, ...ALL_LIB_ITEMS], {
    ragQuery: '她坐在椅子上跷二郎腿，双腿并拢，跪着，蹲着',
  });
  const tags1 = res1.selectedTags.map(t => t.tag);
  assert.equal(tags1.includes('lying'), false);
  assert.equal(tags1.includes('legs together'), false);
  assert.equal(tags1.includes('kneeling'), false);
  assert.equal(tags1.includes('squatting'), false);

  const neutralPrompt = 'A woman in a dimly lit room.';
  const res2 = composeImagePrompt(neutralPrompt, ALL_LIB_ITEMS, {
    ragQuery: '她跪着又蹲着还站立',
  });
  const postureHits = res2.selectedTags
    .map(t => t.tag)
    .filter(t => ['standing', 'kneeling', 'squatting'].includes(t));
  assert.ok(postureHits.length <= 1, `expected at most 1 posture tag, got ${postureHits.join(', ')}`);
});

test('suppresses hand-action tags when hands are already occupied in original prompt, allows when free', () => {
  const busyPrompt = 'She leans forward, one hand pressing on the desk while the other hand grips the window sill.';
  const busyRes = composeImagePrompt(busyPrompt, ALL_LIB_ITEMS, {
    ragQuery: '优雅地提着裙子，扯住按住裙摆，捏乳头',
  });
  const busyTags = busyRes.selectedTags.map(t => t.tag);
  assert.equal(busyTags.includes('skirt hold'), false);
  assert.equal(busyTags.includes('skirt tug'), false);
  assert.equal(busyTags.includes('nipple tweak'), false);

  const freePrompt = 'A girl in a pleated skirt standing in a sunlit courtyard.';
  const freeRes = composeImagePrompt(freePrompt, ALL_LIB_ITEMS, {
    ragQuery: '优雅地提着裙子',
  });
  const freeTags = freeRes.selectedTags.map(t => t.tag);
  assert.equal(freeTags.includes('skirt hold'), true);
});

test('isolates normal SFW, non-futanari R18, and futanari R18 tiers cleanly', async () => {
  const db = getDb();
  seedImagePromptKnowledge(db);

  // 1. SFW query must never receive any adult_* or futanari items, while new SFW enhancements work
  const sfwHits = keywordSearchImagePromptKnowledge('飘落樱花花瓣，空中飘浮发丝，手机屏幕微光照亮脸庞，雨水打湿衣物，脖子，裙下', {
    scene: 'moments',
    limit: 20,
    db,
    allowFutanari: false,
  });
  assert.ok(sfwHits.some(item => item.knowledgeId === 'ipk.lib.environment.weather.001' || item.id === 'ipk.lib.environment.weather.001'));
  assert.equal(sfwHits.some(item => item.category.startsWith('adult_')), false);

  // 2. Non-futanari R18 query can receive adult_pose_vocabulary (foreplay/skin) but NEVER adult_futanari_vocabulary
  const normalR18Hits = keywordSearchImagePromptKnowledge('在卧室做爱，亲吻颈侧肌肤，汗湿反光肌肤，扶她裙下顶起轮廓', {
    scene: 'moments',
    limit: 20,
    db,
    allowFutanari: false,
  });
  assert.ok(normalR18Hits.some(item => item.category === 'adult_pose_vocabulary'));
  assert.equal(normalR18Hits.some(item => item.category === 'adult_futanari_vocabulary'), false);

  const nonFutaPrepared = await prepareImagePrompt('A girl in a pleated skirt in a dim bedroom.', {
    scene: 'moments',
    ragQuery: '在卧室做爱，裙下顶起轮廓，亲吻颈侧肌肤，汗湿反光肌肤',
    db,
  });
  const nonFutaTags = nonFutaPrepared.selection.selectedTags.map(t => t.tag);
  assert.equal(nonFutaTags.some(tag => /futanari|tenting skirt|bulge under skirt|self-paizuri/i.test(tag)), false);

  // 3. Futanari R18 query unlocks adult_futanari_vocabulary when prompt or ragQuery indicates futanari
  const futaPrepared = await prepareImagePrompt('Bai Zhiqing is a futanari standing in a dim classroom with her skirt.', {
    scene: 'moments',
    ragQuery: '扶她裙下顶起轮廓，扶她前列腺液拉丝，高潮做爱',
    db,
  });
  const futaTags = futaPrepared.selection.selectedTags.map(t => t.tag);
  assert.ok(futaTags.some(tag => /futanari/i.test(tag)), `expected futanari tag, got ${JSON.stringify(futaTags)}`);

  // 4. Futanari character in a pure SFW scene (both with Chinese ragQuery and empty-ragQuery fallback) must NOT unlock adult_futanari_vocabulary or adult_*
  const futaSfwWithRag = await prepareImagePrompt('Bai Zhiqing is a futanari student sitting by a cafe window drinking coffee.', {
    scene: 'moments',
    ragQuery: '在咖啡馆靠窗坐着喝咖啡，飘落樱花花瓣，空中飘浮发丝',
    db,
  });
  assert.equal(futaSfwWithRag.retrieval.items.some(item => item.category.startsWith('adult_')), false);
  assert.equal(futaSfwWithRag.selection.selectedTags.some(t => t.category.startsWith('adult_')), false);

  const futaSfwFallback = await prepareImagePrompt('Two futa students walk side by side in a sunlit school corridor, smiling and chatting.', {
    scene: 'moments',
    ragQuery: '',
    db,
  });
  assert.equal(futaSfwFallback.retrieval.items.some(item => item.category.startsWith('adult_')), false);
  assert.equal(futaSfwFallback.selection.selectedTags.some(t => t.category.startsWith('adult_')), false);
});

test('supports SFW and R18 manga decorative overlays with strict SFW isolation', async () => {
  const db = getDb();
  seedImagePromptKnowledge(db);

  // 1. SFW manga decorations work in normal SFW scenes without leaking R18 decorative tags
  const sfwManga = await prepareImagePrompt('A cheerful girl blushing in a sunlit classroom.', {
    scene: 'moments',
    ragQuery: '在教室里害羞开心，漫画斜线腮红，星星眼，飘浮爱心，爱心气泡',
    db,
  });
  const sfwTags = sfwManga.selection.selectedTags.map(t => t.tag);
  assert.ok(sfwTags.some(t => ['blush stickers', 'star-shaped pupils', 'floating hearts', 'heart in speech bubble'].includes(t)), `expected SFW manga tags, got ${JSON.stringify(sfwTags)}`);
  assert.equal(sfwManga.retrieval.items.some(item => item.category.startsWith('adult_')), false);
  assert.equal(sfwManga.selection.selectedTags.some(t => t.category.startsWith('adult_')), false);

  // 2. R18 scenes unlock adult_expression_pose_vocabulary manga decorations (e.g. spiky heart bubbles & orgasm impact spikes)
  const r18Manga = await prepareImagePrompt('Two girls in an explicit sex scene with intense orgasm expressions.', {
    scene: 'moments',
    ragQuery: '在房间里做爱高潮，发情爱心气泡，高潮爆发白线',
    db,
  });
  const r18Tags = r18Manga.selection.selectedTags.map(t => t.tag);
  assert.ok(r18Tags.includes('jagged speech bubble, heart in speech bubble, multiple hearts'), `expected adult spiky heart bubble tag, got ${JSON.stringify(r18Tags)}`);
  assert.ok(r18Tags.includes('spiky speech bubble, impact lines, flying sweatdrops'), `expected adult impact spike tag, got ${JSON.stringify(r18Tags)}`);
});

test('skips negated phrases and already-expressed prose concepts while preserving valid matches', () => {
  const negatedPrompt = 'A girl standing without glasses and holding no umbrella, her eyes closed in the rain.';
  const res = composeImagePrompt(negatedPrompt, ALL_LIB_ITEMS, {
    ragQuery: '没有戴眼镜，不撑伞，不要斜线腮红，忍不住温柔微笑着，脱掉裤袜',
  });
  const tags = res.selectedTags.map(t => t.tag);
  assert.equal(tags.includes('sunglasses'), false);
  assert.equal(tags.includes('glasses'), false);
  assert.equal(tags.includes('umbrella'), false);
  assert.equal(tags.includes('blush stickers'), false);
  assert.equal(tags.includes('pantyhose'), false);
  // Already expressed in English prose ("eyes closed", "rain") should not be redundantly appended
  assert.equal(tags.includes('closed eyes'), false);
  assert.equal(tags.includes('rain'), false);
  // Positive idioms containing "不" like "忍不住温柔微笑" still match
  assert.equal(tags.includes('gentle smile'), true);
});

test('deactivates non-executable framework rules and cleans legacy rows on seed', async () => {
  const db = getDb();
  // Simulate an older DB containing a retired non-executable framework rule
  db.prepare(`
    INSERT OR REPLACE INTO image_prompt_knowledge (
      knowledge_id, category, title, search_terms, content, executable_tags, scenes, is_default, priority, version, is_active
    ) VALUES ('ipk.slot.order', 'structure', 'legacy', 'legacy', 'legacy', '[]', '["chat"]', 1, 100, 'legacy-v0', 1)
  `).run();
  db.prepare(`UPDATE system_settings SET setting_value = 'legacy-v0' WHERE setting_key = 'image_prompt_knowledge_version'`).run();

  seedImagePromptKnowledge(db);

  const activeIds = db.prepare(`SELECT knowledge_id FROM image_prompt_knowledge WHERE is_active = 1`).pluck().all();
  assert.equal(activeIds.includes('ipk.slot.order'), false);
  assert.equal(activeIds.includes('ipk.camera.closeup'), true);

  const retrieval = await retrieveImagePromptKnowledge('sunlit classroom portrait', { scene: 'moments', db });
  assert.equal(retrieval.items.some(item => item.id === 'ipk.slot.order'), false);
});
