import { test } from 'node:test';
import assert from 'node:assert/strict';

process.env.DB_PATH = ':memory:';
globalThis.fetch = async () => { throw new Error('Network forbidden'); };

const { config } = await import('../src/config.js');
config.dbPath = ':memory:';

const { getDb, closeDb, migrateMediaDefaultPrompts } = await import('../src/db/index.js');
const { DEFAULT_MEDIA_OUTLETS } = await import('../src/db/seedMedia.js');
const mediaSvc = await import('../src/services/mediaService.js');
const newspaperSvc = await import('../src/services/newspaperService.js');

test('migrateMediaDefaultPrompts updates untouched legacy prompts and preserves custom edits', t => {
  const db = getDb();
  t.after(() => closeDb());

  // 模拟老库：把「网络热门」恢复为旧版默认文本，把「公司脉脉」改为用户自定义文本，然后清除迁移标记重跑
  const oldNetworkPrompt = `你是一个中文网络论坛的内容生成引擎。你的任务是为论坛批量创作全新的帖子和评论。
- 你生成的帖子是论坛中的"新内容"，不是对已有内容的回复或续写
- 你应当模拟真实论坛中不同用户的独立发帖行为
- 你应当让论坛呈现出鲜活的、不断有新话题涌现的真实感

【核心规则（必须严格执行）】
- 严禁重复：不得复制、改写、续写任何已有帖子的标题或内容。每个新帖子必须是完全独立的全新话题。
- 严禁回应旧帖：不要把已有帖子当作"需要你回复的对话"。
- 严禁同质化：同一批次生成的帖子之间主题必须明显不同。禁止多个帖子讨论同一事件/人物/话题。
- 严禁事后诸葛亮：讨论应基于当前时间节点的已知信息，不得提前讨论尚未发生的事件。
- 严禁主角中心：即使剧情围绕某个人展开，大多数帖子也与之无关，应反映普通用户的日常生活和独立观点。
- 严禁模板化：禁止所有帖子采用相同的开头句式、段落结构或结尾方式。

【多样性要求】
- 发帖动机多样化：发泄情绪、求助提问、分享攻略、八卦闲聊、理论分析、晒图炫耀、吐槽抱怨、寻人启事等
- 观点碰撞：同一帖子下的评论必须有支持、反对、质疑、调侃、歪楼等不同声音，禁止清一色附和
- 语气差异化：暴躁老哥、冷静分析帝、萌萌新人、阴阳怪气、热心解答、潜水冒泡、KY杠精等
- 内容长度差异：有的帖子详细展开，有的简短吐槽，有的标题党
- 情绪光谱：愤怒、兴奋、悲伤、困惑、得意、焦虑、冷漠等应有体现

【写作要求】
- 使用自然的网络用语风格，避免过于书面化或过于粗俗
- 主题围绕日常生活、社会话题、身边见闻、工作生活平衡等
- 每个用户有独特的用户名和发言风格，同一批次中不得重复
- 正文以叙述/提问/吐槽为主，不要升华、不要总结、不要说教`;

  const customMaimaiPrompt = '用户自定义的职场频道提示词';
  db.prepare(`UPDATE media_outlets SET prompt = ? WHERE name = '网络热门'`).run(oldNetworkPrompt);
  db.prepare(`UPDATE media_outlets SET prompt = ? WHERE name = '公司脉脉'`).run(customMaimaiPrompt);
  db.prepare(`DELETE FROM system_settings WHERE setting_key = 'media_prompts_natural_v2_migrated'`).run();

  migrateMediaDefaultPrompts(db);

  const expectedNetwork = DEFAULT_MEDIA_OUTLETS.find(o => o.name === '网络热门').prompt;
  const networkRow = db.prepare(`SELECT prompt FROM media_outlets WHERE name = '网络热门'`).get();
  const maimaiRow = db.prepare(`SELECT prompt FROM media_outlets WHERE name = '公司脉脉'`).get();

  assert.equal(networkRow.prompt, expectedNetwork, 'untouched legacy prompt should be upgraded');
  assert.equal(maimaiRow.prompt, customMaimaiPrompt, 'user-customized prompt must remain intact');

  // 幂等性验证：即使再把网络热门改写并重跑，因标记已写，不会再覆盖
  db.prepare(`UPDATE media_outlets SET prompt = '新编辑的内容' WHERE name = '网络热门'`).run();
  migrateMediaDefaultPrompts(db);
  assert.equal(
    db.prepare(`SELECT prompt FROM media_outlets WHERE name = '网络热门'`).get().prompt,
    '新编辑的内容',
  );
});

test('media and newspaper prompts distinguish serious reporting, periodical writing, and casual social sharing', t => {
  const db = getDb();
  t.after(() => closeDb());

  const editorial = newspaperSvc.buildEditorialPrompt('林小姐');
  assert.ok(editorial.includes('正经报道体'), 'newspaper editorial should require formal news reporting style');

  const feedFormat = mediaSvc.buildFormatPrompt(
    { name: '网络热门', tagline: '综合讨论区' },
    [{ name: '日常', desc: '' }],
    [],
  );
  assert.ok(feedFormat.includes('15~260字'), 'social posts should allow short casual shares');
  assert.ok(feedFormat.includes('3~60字'), 'social comments should allow short natural replies');
  assert.ok(!feedFormat.includes('20~80字'), 'should not force paragraph-length social comments');

  const normalizedFeed = mediaSvc.normalizeMediaDraft(
    {
      posts: [{
        board: '日常',
        title: '楼下新开的煎饼摊还行',
        content: '刚路过买了一个，酱给得挺足。',
        tags: ['早饭'],
        author: '路人甲07',
        likes: 42,
        views: 510,
        comments: [{ author: '阿白', content: '加薄脆了吗' }],
        image_prompt: 'A folded savory crepe in a paper sleeve held in a hand on a sunny sidewalk.',
      }],
    },
    [{ id: 1, name: '日常' }],
    [],
  );
  assert.equal(normalizedFeed.length, 1);
  assert.equal(normalizedFeed[0].comments[0].content, '加薄脆了吗');
});
