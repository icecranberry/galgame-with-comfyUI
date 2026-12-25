// The upstream manual is a journal, separate from the system language file.
// Match pages by title so an updated or user-supplied page remains readable.
const topics = new Map([
  ['System documentation', ['从这里开始',
    '你扮演一位调查员，调查无法用常识解释的事件。守秘人负责描述现场、扮演其他人物，并决定何时需要掷骰。',
    '先到「角色」打开「调查员创建向导」。想直接上手，可以从「资料 → 示例角色」导入一位调查员，然后在角色旁点「放上地图」。',
    '说清想做什么，再选技能。比如想找抽屉里的夹层，可以提出「我轻敲木板，听里面是不是空的」，然后按守秘人的要求检定侦查或聆听。',
    '检定通常掷一颗百分骰。技能为 60 时，掷出 60 或更低就能通过普通检定，困难检定要达到 30 或更低，极难检定要达到 12 或更低。结果会出现在「消息」里。']],
  ['Creating your first investigator', ['第一次车卡',
    '「车卡」就是创建角色。打开「角色 → 调查员创建向导」，确认故事年代，再选调查员模板。初次尝试可以使用 1920 年代的范例。',
    '按向导掷出属性，填写年龄，完成年龄修正。选定职业后，先确认它要求的技能，再分配职业点和兴趣点。信用评级也要落在职业允许的范围内。',
    '填好姓名、母语和背景，点「创建」。打开角色卡查看最终技能值，想加入场景时，在角色列表点「放上地图」。']],
  ['Character Creation', ['属性与技能点',
    '力量、体质和体型反映身体条件，敏捷影响反应速度，外貌影响第一印象，智力、意志和教育分别体现思考能力、精神韧性和学识。',
    '技能有起始值。职业点用于本职技能和信用评级，兴趣点用于个人爱好。可优先挑选和调查方式有关的技能，例如查旧报纸用图书馆，识别神态用心理学。']],
  ['Actor Importer', ['导入角色',
    '在「角色 → 角色导入器」中选择角色类型和源文本的语言，按示例格式粘贴资料。英文原文应保留原来的属性代码和技能拼写，以便规则包识别。',
    '导入后核对姓名、属性、生命和技能。如果手头是邻舍剧情角色卡，请回到剧本的开团准备页使用角色卡导入。']],
  ['Compendiums', ['从资料库取用内容',
    '点「资料」打开技能、物品、角色或随机表的集合。可以用中文或原名搜索，展开条目查看内容，再点「导入」复制到当前世界。',
    '要把技能交给某位调查员，可以把条目拖到角色卡上。资料库保留原始范例，修改世界中的副本不会覆盖它。']],
  ['Item Type: Occupation', ['选职业',
    '职业决定本职技能、可分配的职业点和信用评级范围。先选职业，再从可选组中补足指定数量的技能。',
    '例如，街头小贩熟悉沿街商铺和住户。除了会计，也可以学会用魅惑打听传闻。可选职业由本世界的资料库和年代决定。']],
  ['Item Type: Setup', ['选年代和模板',
    '调查员模板规定建卡时如何生成属性、起始技能和背景栏目。先与守秘人确定故事发生的年代，再选匹配的模板。',
    '若列表为空，检查当前时代是否有对应的模板和职业，或先在「资料」里查看规则包提供的范例。']],
  ['Item Type: Skill', ['如何用技能',
    '在锁定的调查员卡中，点击技能名称发起检定。技能后的数字是普通难度目标值，括号内通常依次显示困难和极难目标。',
    '带括号的名称表示细分领域。例如「科学（化学）」和「科学（物理学）」各自拥有独立数值。奖励骰与惩罚骰会影响百分骰的十位，结算以消息卡为准。']],
  ['Sanity', ['理智检定',
    '理智代表调查员承受恐怖经历的能力。遇到异常现象时，守秘人可能要求以当前理智为目标进行百分骰检定。',
    '例如「0 / 1D4」表示通过时不损失理智，失败时损失一次四面骰的点数。先看消息中的结果，再核对角色卡上的当前理智，避免重复扣除。']],
  ['Chaosium Canvas Interface', ['地图与棋子',
    '在「角色」中把调查员放上地图。拖动棋子可移动，点棋子下方的名字查看人物卡。用「测距」估计距离，切到「目标」选择交互对象。',
    '墙、门、光源和棋子视野会改变地图上能看到的内容。地图上的位置与人物卡的数值分别保存。']],
  ['Combat', ['遭遇与回合',
    '把参加者放上地图，在「遭遇」里开始。按先攻顺序轮流行动，每位角色先说明打算，再按守秘人要求进行检定。',
    '在「消息」里查看对抗和检定结果。推进回合前，核对目标、生命和伤势，避免重复结算。']],
  ['Chases', ['追逐',
    '先说清谁在追谁，再把路线分成几个地点。用移动速度和相关检定确定距离变化，遇到障碍时由守秘人判断是否需要额外检定。',
    '在邻舍桌面上可以用地图标注地点、移动棋子、记录当前间距，按守秘人的裁定逐轮推进。']],
  ['Active effects', ['临时效果',
    '效果可以暂时改变人物的状态或数值。查看角色卡时留意效果来源、持续时间和启用状态。效果结束后再检查数值是否恢复。']],
  ['CoC ID System', ['条目标识',
    '同一技能可能有多种语言或年代版本。规则包用固定编号寻找对应条目。界面上的中文名称只是阅读提示，导入和检定仍按原有编号识别。']],
  ['Commands Cheat Sheet', ['常用骰式',
    '聊天输入框里输入「/r 1d100」可掷百分骰，「/r 2d6+3」表示掷两颗六面骰再加 3。',
    '需要自动判断成败时，从角色卡或守秘人面板选技能。只掷点数适合查随机表，或由守秘人手动裁定。']],
  ['Items', ['物品和能力',
    '规则包把随身物品、技能、职业、书籍和法术都作为独立条目管理。可到「资料」查看和导入。加入人物卡后再核对持有者和数值。']],
  ['Item Type: Archetype', ['英雄类型',
    '通俗克苏鲁玩法允许选择英雄类型，用来描述角色的强项和行事风格。启用该规则后，按向导完成核心属性、额外技能和天赋的选择。']],
  ['Item Type: Book', ['书籍',
    '书籍条目可以记录文字使用的语言、研读时间、获得的知识与代价。先问守秘人能否读懂，再记录研读进度。']],
  ['Item Type: Spell', ['法术',
    '使用法术前，向守秘人确认角色已经掌握法术，核对施放条件、消耗与可能的理智损失。施放后检查角色卡和消息里的结算记录。']],
  ['Links', ['文档链接',
    '日志里的链接可指向一张人物卡、资料条目或骰式。阅读者需要有对应的查看权限。链接失效时，先确认目标仍在当前世界中。']],
  ['Link creation tool', ['在日志中插入链接',
    '编辑文字页时，可用 @UUID[文档编号]{显示名称} 引用文档，或用 [[/r 1d100]] 嵌入骰式。保存后检查预览，向玩家公开前再核对内容和权限。']],
]);

export const guideTitle = '克苏鲁的呼唤 · 七版入门';

export function isGuide(pack, name) {
  return pack === 'CoC7.system-doc' && name === 'Call of Cthulhu 7th Edition [en]';
}

export function topicTitle(name) {
  return topics.get(name)?.[0] ?? name;
}

export function showCocGuide(body, pages, page, render, original) {
  body.classList.add('coc-guide');
  const menu = document.createElement('select');
  menu.setAttribute('aria-label', '选择入门主题');
  for (const entry of pages) menu.add(new Option(topicTitle(entry.name), entry.id, false, page === entry));
  menu.onchange = () => render(menu.value);
  body.append(menu);
  const topic = topics.get(page.name);
  if (!topic) return body.append(original());
  const [title, ...paragraphs] = topic;
  const article = document.createElement('article');
  const heading = document.createElement('h3');
  heading.textContent = title;
  article.append(heading);
  for (const text of paragraphs) {
    const p = document.createElement('p');
    p.textContent = text;
    article.append(p);
  }
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '查看规则包英文原文';
  details.append(summary);
  details.ontoggle = () => {
    if (details.open && !summary.nextElementSibling) details.append(original());
  };
  body.append(article, details);
}
