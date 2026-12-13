// Only display labels are translated. Extensions use the original manifest IDs and titles.
const catalog = new Map([
  ['linshe', ['邻舍 · 调查员', '与剧情和地图联动。角色按开团时选择的规则掷骰，旧角色可自行选择百分骰或二十面骰。']],
  ['coc7', ['克苏鲁的呼唤 · 第七版', '扮演调查员，搜集线索并应对恐惧。常规检定掷百分骰，点数不超过技能值就成功。例如侦查 60，掷出 42 就能通过。']],
  ['dnd5e', ['龙与地下城 · 第五版', '组队冒险，探索和施法。检定时掷一枚二十面骰，加上属性和适用的熟练加值，达到难度就成功。']],
  ['cairn', ['石冢', '轻量奇幻冒险。装备占用背包格，遇到危险时掷二十面骰，点数不超过对应属性就能避险。']],
  ['boilerplate', ['规则开发示例', '用于学习创建角色卡、物品和检定的基础模板。']],
  ['pf2e', ['开拓者 · 第二版', '奇幻冒险规则，每回合通常有三次行动，可自由搭配移动、攻击或施法。']],
  ['pf1', ['开拓者 · 第一版', '奇幻冒险规则，角色可以组合职业、技能和专长。']],
  ['swade', ['狂野世界 · 探险版', '按特长选用不同面数的骰子，适合节奏明快的冒险。']],
  ['wfrp4e', ['战锤幻想角色扮演 · 第四版', '以百分骰检定技能，适合黑暗奇幻故事。']],
  ['worldbuilding', ['通用世界构建', '自行定义角色属性和物品，适合自编规则。']],
  ['demonlord', ['魔王之影', '在末日逼近的世界中调查异象、寻找生路。']],
  ['cyberpunk-red-core', ['赛博朋克 · 红', '在近未来都市扮演各具专长的边缘行者。']],
  ['dungeonworld', ['地下城世界', '用角色的行动推动故事，多数检定掷两枚六面骰。']],
  ['night-watch', ['夜巡 · 倒流的星河', '在渡口与星庭之间追索铃声，队伍的选择会改变结局。']],
  ['echo-station', ['回声站 · 零点来信', '在老车站调查一封写给明天的信。']],
  ['turn-bell', ['回合提醒', '遭遇中轮到下一位角色时显示提示。']],
  ['dice-calculator', ['快捷骰盘', '在消息栏下方点选骰子，组合骰式并掷骰。']],
  ['lib-wrapper', ['扩展兼容库', '让多个插件配合修改同一项功能。其他插件需要时会一并启用。']],
  ['socketlib', ['席位通信库', '帮助插件在玩家与主持人窗口之间传递消息和请求。']],
  ['dice-so-nice', ['立体骰子', '用立体动画展示掷骰过程。']],
  ['babele', ['资料库翻译工具', '配合翻译包显示资料库中的本地化内容。']],
  ['foundry_chn', ['虚拟桌面中文语言包', '为桌面常用界面提供中文译文。']],
  ['midi-qol', ['五版战斗自动化', '协助处理命中、豁免和伤害结算。']],
  ['dae', ['动态角色效果', '按状态、法术或装备调整角色属性。']],
  ['dfreds-convenient-effects', ['快捷状态效果', '快速给角色添加或移除常用状态。']],
  ['itemacro', ['物品宏', '在使用物品时调用预设操作。']],
  ['sequencer', ['场景特效编排', '把画面、音效和动作按顺序播放。']],
  ['autoanimations', ['自动动作动画', '按角色使用的物品或法术播放动画。']],
  ['jb2a_patreon', ['奇幻动画素材库 · 订阅版', '为法术和场景特效提供动画素材。']],
  ['jb2a_dnd5e', ['五版奇幻动画素材库', '为法术和场景特效提供动画素材。']],
  ['levels', ['多楼层地图', '在同一张地图中组织不同楼层的视野与移动。']],
  ['wall-height', ['墙壁高度', '设置墙壁阻挡视线的高度范围。']],
  ['betterroofs', ['屋顶显示增强', '根据棋子位置调整屋顶的显示。']],
  ['monks-active-tiles', ['互动图块', '点击或经过图块时触发事件。']],
  ['monks-tokenbar', ['队伍状态栏', '集中查看队伍状态和发起检定。']],
  ['token-action-hud-core', ['棋子快捷操作栏', '选中棋子后快速访问角色可用的行动。']],
  ['token-action-hud-dnd5e', ['五版棋子快捷操作栏', '把五版的技能、法术和物品放进快捷操作栏。']],
  ['tidy5e-sheet', ['五版角色卡增强', '整理五版角色卡中的属性、装备和法术。']],
  ['simple-calendar', ['世界日历', '记录游戏中的日期与重要事件。']],
  ['settings-extender', ['设置界面增强', '为其他插件提供额外的设置控件。']],
]);

function manifestText(value) {
  if (value && typeof value === 'object') {
    const entries = Object.entries(value);
    value = entries.find(([lang]) => /^(cn|zh(?:[-_](?:cn|hans))?)$/i.test(lang))?.[1] ?? value.en;
  }
  return typeof value === 'string' ? value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : '';
}

function idOf(pkg) {
  return String(typeof pkg === 'string' ? pkg : pkg?.id || pkg?.name || '');
}

export function packageName(pkg) {
  const title = manifestText(pkg?.title);
  if (/\p{Script=Han}/u.test(title)) return title;
  const id = idOf(pkg);
  const known = catalog.get(id.toLowerCase());
  if (known) return known[0];
  const kind = pkg?.kind === 'system' ? '社区规则' : '社区扩展';
  return title || id ? `${kind} · ${title || id}` : kind;
}

export function packageDescription(pkg) {
  const description = manifestText(pkg?.description);
  if (/\p{Script=Han}/u.test(description)) return description;
  const known = catalog.get(idOf(pkg).toLowerCase());
  if (known) return known[1];
  if (pkg?.kind === 'system') return '这套社区规则决定角色卡、检定和遭遇的处理方式。';
  if (pkg?.library) return '供其他插件调用，按所需插件的提示启用。';
  if (pkg?.packs?.length) return `包含 ${pkg.packs.length} 个资料库，启用后可在「资料」中查看。`;
  if (pkg?.languages?.length && !pkg.scripts?.length && !pkg.esmodules?.length) return '提供界面翻译，启用后重新进入世界即可加载。';
  return '社区插件，作者尚未提供中文简介。';
}
