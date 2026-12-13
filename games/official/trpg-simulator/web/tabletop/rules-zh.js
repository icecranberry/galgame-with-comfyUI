// Display strings and imported sheet labels only. System checks still use the
// original name, short code or document UUID expected by the installed package.
export const dndSkills = Object.freeze({
  acr:'体操', ani:'驯兽', arc:'奥秘', ath:'运动', dec:'欺瞒', his:'历史', ins:'洞悉', itm:'威吓', inv:'调查',
  med:'医药', nat:'自然', prc:'察觉', prf:'表演', per:'游说', rel:'宗教', slt:'巧手', ste:'隐匿', sur:'求生',
});

const dnd = {
  acrobatics:dndSkills.acr, 'animal handling':dndSkills.ani, arcana:dndSkills.arc, athletics:dndSkills.ath,
  deception:dndSkills.dec, history:dndSkills.his, insight:dndSkills.ins, intimidation:dndSkills.itm,
  investigation:dndSkills.inv, medicine:dndSkills.med, nature:dndSkills.nat, perception:dndSkills.prc,
  performance:dndSkills.prf, persuasion:dndSkills.per, religion:dndSkills.rel, 'sleight of hand':dndSkills.slt,
  stealth:dndSkills.ste, survival:dndSkills.sur,
  barbarian:'野蛮人', bard:'吟游诗人', cleric:'牧师', druid:'德鲁伊', fighter:'战士', monk:'武僧', paladin:'圣武士',
  ranger:'游侠', rogue:'游荡者', sorcerer:'术士', warlock:'邪术师', wizard:'法师', artificer:'奇械师',
  'path of the berserker':'狂战士道途', 'college of lore':'逸闻学院', 'life domain':'生命领域',
  'circle of the land':'大地结社', champion:'冠军勇士', 'way of the open hand':'散打宗',
  'circle of the land, arid spells':'大地结社 · 干旱地区', 'circle of the land, polar spells':'大地结社 · 极地',
  'circle of the land, temperate spells':'大地结社 · 温带', 'circle of the land, tropical spells':'大地结社 · 热带',
  'warrior of the open hand':'散打武者', 'oath of devotion':'奉献之誓', thief:'盗贼', hunter:'猎人',
  'draconic sorcery':'龙族术法', 'draconic bloodline':'龙族血脉', 'the fiend':'邪魔', 'fiend patron':'邪魔宗主',
  evoker:'塑能师', 'school of evocation':'塑能学派',
  acolyte:'侍僧', criminal:'罪犯', sage:'贤者', soldier:'士兵', priest:'祭司', watchman:'守卫', scholar:'学者',
  'local champion':'乡里英雄', burglar:'窃贼', recluse:'隐士', bureaucrat:'官员', 'monster hunter':'怪物猎人',
  vigilante:'义警', musician:'乐师', charlatan:'骗子', entertainer:'艺人', 'folk hero':'平民英雄',
  'guild artisan':'公会工匠', hermit:'隐士', noble:'贵族', outlander:'化外之民', sailor:'水手', urchin:'流浪儿',
  artisan:'工匠', farmer:'农夫', guard:'卫兵', guide:'向导', merchant:'商人', scribe:'抄写员', wayfarer:'旅人',
  dragonborn:'龙裔', dwarf:'矮人', elf:'精灵', gnome:'侏儒', goliath:'歌利亚', halfling:'半身人', human:'人类',
  orc:'兽人', tiefling:'提夫林', aasimar:'阿斯莫', 'high elf':'高等精灵', 'wood elf':'木精灵', 'half-elf':'半精灵',
  'half-orc':'半兽人', 'rock gnome':'岩侏儒', 'hill dwarf':'丘陵矮人', 'mountain dwarf':'山地矮人',
  'lightfoot halfling':'轻足半身人', 'variant human':'变体人类',
  fireball:'火球术', 'delayed blast fireball':'延迟爆裂火球', 'mage hand':'法师之手', 'magic missile':'魔法飞弹', 'cure wounds':'疗伤术', light:'光亮术',
  'healing word':'治愈真言', 'detect magic':'侦测魔法', 'fire bolt':'火焰箭', 'ray of frost':'冷冻射线',
};

const coc = {
  'spot hidden':'侦查', 'library use':'图书馆', listen:'聆听', 'fast talk':'话术', persuade:'说服', psychology:'心理学',
  fighting:'格斗', dodge:'闪避', 'first aid':'急救', occult:'神秘学', locksmith:'锁匠', stealth:'潜行',
  accounting:'会计', anthropology:'人类学', appraise:'估价', archaeology:'考古学', charm:'魅惑', climb:'攀爬',
  'credit rating':'信用评级', 'cthulhu mythos':'克苏鲁神话', disguise:'乔装', 'drive auto':'汽车驾驶',
  'electrical repair':'电气维修', history:'历史', intimidate:'恐吓', jump:'跳跃', law:'法律', medicine:'医学',
  'mechanical repair':'机械维修', 'natural world':'博物学', navigate:'导航', 'operate heavy machinery':'操作重型机械',
  psychoanalysis:'精神分析', ride:'骑术', 'sleight of hand':'妙手', swim:'游泳', throw:'投掷', track:'追踪',
  'animal handling':'驯兽', 'computer use':'计算机使用', diving:'潜水', electronics:'电子学', hypnosis:'催眠',
  'read lips':'读唇', 'rope use':'绳技', trap:'陷阱', civics:'公民学', gambling:'赌博', empire:'帝国知识',
  'drive horse / oxen':'驾驭马牛', 'drive carriage':'驾驶马车', 'drive wagon / coach':'驾驶货车或客车',
  science:'科学', zoology:'动物学', chemistry:'化学', engineering:'工程学', physics:'物理学', biology:'生物学',
  forensics:'法医学', geology:'地质学', botany:'植物学', mathematics:'数学', cryptography:'密码学',
  pharmacy:'药学', astronomy:'天文学', meteorology:'气象学', 'art/craft':'艺术与手艺', photography:'摄影',
  acting:'表演', 'fine art':'美术', forgery:'伪造', pilot:'驾驶', lore:'学识', survival:'生存', desert:'沙漠',
  language:'语言', own:'母语', any:'任选一项', other:'外语', swahili:'斯瓦希里语', german:'德语', czech:'捷克语',
  russian:'俄语', dutch:'荷兰语', english:'英语', polish:'波兰语', yoruba:'约鲁巴语', zulu:'祖鲁语',
  chinese:'中文', french:'法语', latin:'拉丁语', spanish:'西班牙语', japanese:'日语',
  firearms:'射击', 'heavy weapons':'重武器', flamethrower:'火焰喷射器', chainsaw:'链锯', spear:'矛', handgun:'手枪',
  flail:'连枷', whip:'鞭', 'machine gun':'机枪', axe:'斧', garrote:'绞索', bow:'弓', demolitions:'爆破',
  'submachine gun':'冲锋枪', sword:'剑', 'rifle/shotgun':'步枪与霰弹枪', artillery:'炮术', brawl:'斗殴',
  "1920's setup example":'1920 年代调查员范例', 'street vendor':'街头小贩', peacemaker:'调解者',
  '1920 character':'1920 年代调查员', 'villain example':'反派范例', 'creature example':'生物范例',
  goon:'跟班', cupboard:'橱柜', unarmed:'徒手', punch:'挥拳', 'test spell':'法术范例', 'example talent':'天赋范例',
  'experimental weapon':'实验装备', 'death ray (prototype)':'死亡射线（原型）', 'roll requests':'检定请求',
  'table ix: sample phobias':'恐惧症范例', 'table x: sample manias':'狂躁症范例',
  'table vii: bouts of madness - real time':'疯狂发作 · 即时', 'table viii: bouts of madness - summary':'疯狂发作 · 概述',
  'private investigator':'私家侦探', detective:'侦探', 'police detective':'警探', 'police officer':'警察',
  librarian:'图书管理员', archivist:'档案员', professor:'教授', doctor:'医生', 'doctor of medicine':'医生',
  journalist:'记者', reporter:'记者', author:'作家', writer:'作家', lawyer:'律师', artist:'艺术家',
  antiquarian:'古董商', archaeologist:'考古学家', scientist:'科学家', engineer:'工程师', student:'学生',
  nurse:'护士', soldier:'士兵', criminal:'罪犯', entertainer:'艺人', dilettante:'富家子弟', clergyman:'神职人员',
};

export function ruleName(system, name) {
  if (typeof name !== 'string') return name;
  const key = name.trim().toLowerCase();
  if (system === 'dnd5e') return Object.hasOwn(dnd, key) ? dnd[key] : name;
  if (system !== 'CoC7') return name;
  if (Object.hasOwn(coc, key)) return coc[key];
  const spec = /^([^()]+?)\s*\(([^()]+)\)$/.exec(name.trim());
  if (!spec || !Object.hasOwn(coc, spec[1].toLowerCase())) return name;
  return `${coc[spec[1].toLowerCase()]}（${ruleName(system, spec[2])}）`;
}
