import { dndSkills, ruleName } from './rules-zh.js';
import { guideTitle, isGuide } from './coc-guide.js';

export const dndAbilities = { str:'力量', dex:'敏捷', con:'体质', int:'智力', wis:'感知', cha:'魅力' };

// Language keys are loaded before a system initialises its CONFIG labels.
// Pack entries have independent names. Keep their IDs and indexes intact.
const wizard = {
  Introduction:'接下来会逐步创建一位调查员。先选年代和模板，再确定属性、职业和技能，最后填写姓名与背景。',
  IntroductionKeeper:'当前年代为「{era}」。在下一步可以调整年代和建卡方式。',
  TitleSelectSetup:'选择调查员模板', TitlePointsSkills:'分配技能点', TitleAttributes:'生命、理智与其他数值',
  Setups:'调查员模板', SetupSelect:'选择调查员模板', SetupAny:'由玩家自行选择',
  UseSetupMethod:'按模板生成属性', EnforcePointBuy:'按点数分配属性', ChooseAfterRoll:'掷骰后自行分配属性',
  AllowRerolls:'允许重掷属性', OtherPlayerOwnership:'其他玩家的默认权限',
  SetupCounts:'当前有 {count} 个模板。模板决定属性生成方式和起始技能。新手可先使用规则包自带的范例。',
  OccupationCounts:'当前有 {count} 个职业。可从资料库导入更多职业，或为自建职业设置规则包的条目标识。',
  ArchetypeCounts:'当前有 {count} 种英雄类型。启用通俗克苏鲁规则后，可以获得额外技能和天赋。',
  SetupPage:'选择符合故事年代的模板，向导会把起始技能填入人物卡。',
  OccupationPage:'选定职业后，可以把职业点分给本职技能和信用评级。信用评级反映调查员的经济条件。',
  OccupationSkillPoints:'职业技能点', OccupationPickThisMany:'从下列技能中选 {count} 项',
  OccupationPersonalThisMany:'另选 {count} 项个人技能', CharacterTokenImage:'地图棋子图片',
  OccupationDefaultSkills:'必选的 {count} 项本职技能', ArchetypeOptionalSkills:'选择可选技能前请先与守秘人商量。',
  SkillSpendOccupationCountIncorrect:'本职技能已选 {count} 项，需要 {max} 项。调整必选技能前请与守秘人商量。',
  SkillSpendOccupationPoints:'职业点已用 {count} / {total}，剩余 {remaining}',
  SkillSpendInterestPoints:'兴趣点已用 {count} / {total}，剩余 {remaining}',
  SkillSpendArchetypePoints:'英雄点已用 {count} / {total}，剩余 {remaining}',
  CreateInstructions:'请核对调查员信息，确认后点「创建」。由玩家提交时，需要守秘人在线。',
};

function pluralLabels(entries) {
  return Object.fromEntries(Object.entries(entries).flatMap(([key, label]) => [[key, label], [key + 'Pl', label]]));
}

function namedLabels(prefix, entries) {
  return Object.fromEntries(Object.entries(entries).map(([key, label]) => [prefix + key[0].toUpperCase() + key.slice(1), label]));
}

export const systemLabels = {
  CoC7: {
    'TYPES.Actor': { character:'调查员', npc:'非玩家角色' }, 'TYPES.Item.setup':'调查员模板',
    CHARAC:{ APP:'外貌', Appearance:'外貌', Intelligence:'智力' },
    activeEffects:'状态与效果', keeper:'守秘人', 'CoC7.Possessions':'装备与资产',
    'CoC7.HP':'生命', 'CoC7.MP':'魔力', 'CoC7.MagicPoints':'魔力',
    'CoC7.Value':'数值', 'CoC7.SkillRequiresName':'需填写专攻名称', 'CoC7.SkillOwn':'母语专攻',
    'CoC7.InvestigatorWizard':wizard, 'CoC7.SkillBase':'基础值', 'CoC7.SkillPersonal':'兴趣点', 'CoC7.SkillOccupation':'职业点',
  },
  dnd5e: {
    'SOURCE.BOOK':{ FreeRules:'免费规则', SRD52:'系统参考文档 5.2' },
    'TYPES.JournalEntryPage.spells':'法术列表',
    'TYPES.Actor':pluralLabels({ character:'玩家角色', encounter:'遭遇', faction:'阵营', group:'队伍', npc:'非玩家角色', vehicle:'载具' }),
    'TYPES.Item':pluralLabels({ background:'背景', container:'容器', class:'职业', consumable:'消耗品', equipment:'装备',
      facility:'设施', feat:'特性', feature:'特性', loot:'战利品', race:'种族', raceLegacy:'种族', renown:'声望',
      spell:'法术', subclass:'子职', tool:'工具', weapon:'武器' }),
    DND5E: {
      ...namedLabels('Skill', dndSkills), ...namedLabels('Ability', dndAbilities),
      Ability:'属性', Abilities:'属性', Skills:'技能', Skill:'技能', Level:'等级', 'SOURCE.FIELDS.source.label':'来源',
      Advanced:'高级', FilterClear:'清除筛选', Description:'描述', Price:'价格', Properties:'特性',
      Attunement:'同调', Rarity:'稀有度', ItemFeatureType:'特性类型', 'FEATURE.FIELDS.type.label':'特性类型',
      'Feature.Feat':{ EpicBoon:'史诗恩惠专长', FightingStyle:'战斗风格专长', General:'通用专长', Origin:'起源专长' },
      'ADVANCEMENT.AbilityScoreImprovement.Title':'属性值提升',
      'ITEM.Property':{ Magical:'魔法', Sidekick:'随从', Trait:'被动特性', Concentration:'专注', Material:'材料', Ritual:'仪式', Somatic:'姿势', Verbal:'言语' },
      'ITEM.Rarity':{ Mundane:'普通物品', Common:'普通', Uncommon:'非普通', Rare:'珍稀', VeryRare:'极珍稀', Legendary:'传说', Artifact:'神器' },
      'WEAPON.Mastery':{ Label:'武器精通', Cleave:'劈砍', Graze:'擦伤', Nick:'轻击', Push:'推离', Sap:'削弱', Slow:'减速', Topple:'击倒', Vex:'扰乱' },
      SpellLevel:'法术环阶', SpellSchool:'法术学派', School:'学派', SpellCastTime:'施法时间',
      SchoolAbj:'防护', SchoolCon:'咒法', SchoolDiv:'预言', SchoolEnc:'惑控', SchoolEvo:'塑能', SchoolIll:'幻术', SchoolNec:'死灵', SchoolTrs:'变化',
      Components:'成分', ComponentMaterial:'材料', ComponentSomatic:'姿势', ComponentVerbal:'言语',
      Range:'距离', Duration:'持续时间', Concentration:'专注', Ritual:'仪式', Target:'目标',
      Day:'天', Special:'特殊',
      'ACTIVATION.Type':{ 'Action.Label':'动作', 'BonusAction.Label':'附赠动作', 'Reaction.Label':'反应', 'Minute.Label':'分钟', 'Hour.Label':'小时', 'Day.Label':'天' },
      ChallengeRating:'挑战等级', Size:'体型', SizeTiny:'微型', SizeSmall:'小型', SizeMedium:'中型', SizeLarge:'大型', SizeHuge:'巨型', SizeGargantuan:'超巨型',
      CreatureType:'生物类型', CreatureAberration:'异怪', CreatureBeast:'野兽', CreatureCelestial:'天界生物', CreatureConstruct:'构装体',
      CreatureDragon:'龙类', CreatureElemental:'元素生物', CreatureFey:'精类', CreatureFiend:'邪魔', CreatureGiant:'巨人',
      CreatureHumanoid:'类人生物', CreatureMonstrosity:'怪兽', CreatureOoze:'泥怪', CreaturePlant:'植物', CreatureUndead:'不死生物',
      'Habitat.Configuration.Label':'栖息地', 'Habitat.Categories':{ Any:'任意', Arctic:'极地', Coastal:'沿海', Desert:'沙漠', Forest:'森林',
        Grassland:'草原', Hill:'丘陵', Mountain:'山地', Planar:'异位面', Swamp:'沼泽', Underdark:'幽暗地域', Underwater:'水下', Urban:'城镇' },
      Movement:'移动', 'MOVEMENT.Type':{ Burrow:'掘穴', Climb:'攀爬', Fly:'飞行', Jump:'跳跃', Speed:'速度', Swim:'游泳', Walk:'步行' },
      CompendiumBrowser: {
        Title:'五版资料浏览器', Action:{ Open:'打开五版资料浏览器' },
        Column:{ Icon:'图标', Name:'名称', Results:'结果', Source:'来源' },
        Filters:{ Label:'筛选条件', HasDarkvision:'具备黑暗视觉', HasSpellcasting:'可以施法', SearchResults:'搜索结果' },
        Selection:{ Label:'已选 {summary}', Select:'选择' },
        Sources:{ Name:'五版资料来源', Label:'设置来源', FilterPackages:'筛选扩展包', Hint:'选择要在浏览器中显示的资料库。' },
        Tabs:{ 'Feat.other':'专长', 'Item.other':'物品', 'Monster.other':'怪物' }, Types:{ Label:'类型' }, Locked:'已锁定',
      },
    },
  },
};

const packs = {
  CoC7: {
    skills:'技能', items:'物品与职业范例', examples:'示例角色', 'roll-requests':'检定请求', 'sanity-tables-examples':'理智随机表',
    'system-doc':'系统手册', 'en-wiki-phobias-and-manias':'恐惧症与狂躁症', 'en-wiki-roll-tables':'随机表', 'en-wiki-weapons':'武器',
  },
  dnd5e: {
    heroes:'入门英雄', monsters:'怪物', items:'物品', tradegoods:'贸易品', spells:'法术', backgrounds:'背景',
    classes:'职业', subclasses:'子职', classfeatures:'职业与子职特性', races:'种族', monsterfeatures:'怪物特性',
    rules:'规则', tables:'随机表', content24:'规则', classes24:'职业与子职', origins24:'种族与背景', feats24:'专长',
    spells24:'法术', equipment24:'装备', tables24:'随机表', actors24:'角色与怪物', monsterfeatures24:'怪物特性', effects:'主动效果',
  },
};

export function packTitle(pack) {
  const { packageName, name } = pack.metadata;
  const labels = packs[packageName];
  if (!labels || !Object.hasOwn(labels, name)) return pack.title;
  if (packageName !== 'dnd5e' || ['heroes', 'effects'].includes(name)) return labels[name];
  return labels[name] + (name.endsWith('24') ? ' · 2024' : ' · 基础规则');
}

const languages = { es:'西班牙语', ja:'日语', uk:'乌克兰语', de:'德语', 'pt-BR':'巴西葡萄牙语', fr:'法语', en:'英语' };
export function entryName(pack, name) {
  if (!pack?.metadata || typeof name !== 'string') return name;
  if (isGuide(pack.collection, name)) return guideTitle;
  if (pack.collection === 'CoC7.system-doc') {
    const language = languages[name.match(/\[([\w-]+)\]$/)?.[1]];
    if (language) return `克苏鲁七版手册（${language}）`;
  }
  if (pack.collection === 'dnd5e.heroes') {
    const hero = /^(.+) \((.+) (\w+)\)$/.exec(name);
    if (hero) return `${hero[1]}（${ruleName('dnd5e', hero[2])} · ${ruleName('dnd5e', hero[3])}）`;
  }
  return ruleName(pack.metadata.packageName, name);
}

const documents = { JournalEntry:'日志', Actor:'角色', Item:'物品', RollTable:'随机表', Macro:'宏', Adventure:'冒险', ActiveEffect:'主动效果' };
export function entryType(kind, type) {
  const key = `TYPES.${kind}.${type}`;
  if (game.i18n.has(key)) return game.i18n.localize(key);
  return [documents[kind] ?? kind, type === 'base' ? '' : type].filter(Boolean).join(' · ');
}

const descriptions = new Map([
  ['See the Call of Cthulhu - 7th Ed Core Rulebook', '详见《克苏鲁的呼唤》第七版核心规则书。'],
  ['See the Down Darker Trails Rulebook', '详见西部背景规则书《暗夜小径》。'],
  ['See the Cthulhu Invictus', '详见古罗马背景规则书《克苏鲁不败》。'],
  ['See the Cthulhu by Gaslight', '详见维多利亚时代规则书《煤气灯下的克苏鲁》。'],
  ['Use in occupations / archetypes to prompt to select one Fighting skill', '选职业或英雄类型时，从格斗技能中任选一项。'],
  ['Use in occupations / archetypes to prompt to select one Firearms skill', '选职业或英雄类型时，从射击技能中任选一项。'],
  ["Default setup for 1920's character.", '适合 1920 年代故事的调查员模板，包含常用技能和属性生成方式。'],
]);
const skillNotes = {
  '侦查':'发现视线内的异常，例如藏在地毯下的暗门。', '聆听':'从周围声音中辨认线索，例如隔墙传来的脚步声。',
  '图书馆':'翻查档案、报刊或书籍，找到有用的资料。', '心理学':'从神情、语气和举止推测对方的动机。',
  '话术':'靠即兴说辞让对方暂时接受你的说法。', '说服':'花时间讲清理由，争取对方的长期信任。',
  '急救':'在受伤后及时提供初步救护。', '神秘学':'辨认民间传说、仪式和神秘符号。',
  '潜行':'尽量避开视线和声响，悄悄移动或隐藏。', '信用评级':'反映经济条件、生活方式与社会地位。',
};

function exampleText(text) {
  if (text.startsWith('Also commonly known as “hawkers”')) return '街头小贩沿街售卖小吃和手工制品，善于招揽顾客，也能从闲聊中打听消息。';
  if (text.startsWith('Being on the street all day')) return '他们熟悉各处街巷和居民的日常行踪，常能听到流言，也可能是流言的源头。';
  if (text.startsWith('Suggested Contacts: other vendors')) return '可能认识的人有其他摊贩、当地警员、供货商、管家与家佣。';
  if (text.startsWith('A problem solver who possesses')) return '调解者善于找到争端的症结，兼顾双方立场。平时愿意让步，危急时反而冷静果断。';
  if (text.startsWith('Athlete, Bartender/Waitress, Beat Cop')) return '运动员、酒保、服务员、巡警、管家、罪犯、民选官员、工人、传教士、护士、神父、秘书或瑜伽师。';
  if (text === 'calm under pressure, level-headed, unassuming, selfless.') return '临危不乱、理性、谦逊、无私。';
  return descriptions.get(text);
}

export function cocDescription(name, text) {
  const translation = exampleText(text);
  if (!translation) return text;
  return (skillNotes[ruleName('CoC7', name)] ?? '') + translation;
}

export function localizeCocCheck(node) {
  for (const child of node.childNodes) {
    if (child.nodeType !== Node.TEXT_NODE) continue;
    child.data = child.data.replace(/^(.+?)(?=\s+检定\s*\()/, name => ruleName('CoC7', name));
  }
}

// Only replace display text in known system parts. Option values, form fields,
// data-key and data-item-uuid remain available to the original event handlers.
export function localizeCocPart(template, node, data) {
  const labels = ['.skill-name', '.specialization-header', '.detail-value[data-type=occupation]', '.detail-value[data-type=archetype]'];
  if (template.endsWith('-tab-skills.hbs')) labels.push('li.item .summary');
  if (template.endsWith('/items/skill-header.hbs')) labels.push('input[name="system.skillName"]', 'input[name="system.specialization"]');
  if (template.endsWith('/items/common-tab-description.hbs')) {
    // The sheet editor reads its raw HTML from the value attribute. Translate
    // the preview only, leaving edits and form submissions in the source language.
    for (const p of node.querySelectorAll('prose-mirror[name="system.description.value"][value] > p')) {
      const text = p.textContent.trim();
      const translated = cocDescription(data.document?.name, text);
      if (translated !== text) p.textContent = translated;
    }
  }
  if (template.includes('/investigator-wizard/')) {
    labels.push('select option[value]', '.input-line.form-value div', '.toggle[data-key] > div', 'label[for]');
    for (const paragraph of node.querySelectorAll('.panel p')) {
      const translated = exampleText(paragraph.textContent.trim());
      if (translated) paragraph.textContent = translated;
    }
  }
  if (template.endsWith('/skill-select.hbs')) labels.push('label');
  if (template.includes('/skill-details/')) {
    labels.push('input[readonly]:not([name])');
    const description = node.querySelector('.editor-content');
    const text = description?.textContent.trim();
    if (descriptions.has(text)) description.textContent = cocDescription(data.document?.name, text);
  }
  for (const label of node.querySelectorAll(labels.join(','))) {
    if (label instanceof HTMLInputElement) {
      const name = ruleName('CoC7', label.value);
      if (label.readOnly && !label.name) label.value = name;
      else if (name !== label.value) label.title = name;
      continue;
    }
    for (const child of label.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE) continue;
      const text = child.textContent.trim();
      if (!text) continue;
      const suffix = text.match(/\s+\(\d+%\)$/)?.[0] ?? '';
      const name = ruleName('CoC7', text.slice(0, text.length - suffix.length)) + suffix;
      if (name !== text) child.textContent = child.textContent.replace(text, name);
    }
    if (label.dataset.nameTooltip) label.dataset.nameTooltip = ruleName('CoC7', label.dataset.nameTooltip);
  }
}
