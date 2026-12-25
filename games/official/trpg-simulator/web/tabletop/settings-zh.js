import { mergeObject } from './core.js';

// Load each vocabulary only with its owning package. Saved setting IDs and option values stay intact.
const settings = {
  CoC7: {
    'SETUP.PackagesLoading': '正在加载规则资料',
    'CoC7.Era1920': '20 世纪 20 年代',
    'CoC7.Settings.WorldEra.Name': '故事年代',
    'CoC7.Settings.DholeUpload.Directory.Name': '角色导入网站（达霍尔之家）的头像目录',
    'CoC7.Settings.DropCoCID.Name': '拖入物品时按编号匹配当前年代的版本',
    'CoC7.Settings.DropCoCID.UseCoCID': '有编号时自动匹配',
    'CoC7.Settings.DropCoCID.IgnoreCoCID': '保留拖入的版本',
    'CoC7.Migrate.Title': '更新世界数据',
    'CoC7.Migrate.Message': '<p>此世界需要更新数据才能使用规则版本 {version}。请先返回世界列表，在「管理」中备份守秘人进度。更新后可能需要重新进入。</p>',
    'CoC7.Migrate.WithModulesMessage': '<p>规则版本 {version} 可能需要更新世界或插件数据。请先备份世界与插件。更新后可能需要重新进入。</p>',
    'CoC7.Migrate.GMRequired': '<p>请等待守秘人将世界更新到规则版本 {version} 后再进入。</p>',
    SETTINGS: {
      TitleDiceSoNice: '立体骰子设置', TitleDeveloperDebug: '开发和调试设置',
      StandbyGMRolls: '守秘人使用角色卡掷骰前先确认', displayInitDices: '显示先攻骰', displayInitAsText: '显示先攻文字说明',
      TrustedCanSeeChatCard: '允许受信任玩家查看守秘人专属内容', DisplayActorOnCard: '在消息卡上显示角色',
      UseToken: '使用棋子头像', NeverEditable: '仅守秘人可解锁', LetKeeperDecide: '由守秘人决定',
      TokenDropMode: '创建非玩家角色时', TokenDropModeRoll: '为可随机生成的数值掷骰', TokenDropModeAverage: '使用平均值',
      CheckDifficultyRegular: '常规难度', CheckDifficultyUnknown: '不公开难度', SelfRollWhisperTarget: '仅自己可见的掷骰通知',
      RestrictGridSpaces: '按整格测量', CheckElevation: '测距时计入高度差', ChaseShowTokenMovement: '显示棋子移动',
      hidePartValues: '悬停时才显示困难和极难检定的目标值', showIconsOnly: '简表的技能栏只显示图标',
      TenDieBonus: '立体骰子的奖励骰颜色', TenDiePenalty: '立体骰子的惩罚骰颜色',
    },
  },
  dnd5e: {
    'DND5E.Bastion.Configuration.Label': '设置据点', 'DND5E.CALENDAR.Configuration.Label': '设置日历',
    'DND5E.Controls.Name': '显示操作提示', 'DND5E.CompendiumBrowser.Sources.Label': '设置资料来源',
    'SETTINGS.5eAutoCollapseCardN': '自动折叠消息中的物品卡', 'SETTINGS.5eAutoSpellTemplateN': '施法时自动放置范围模板',
    'SETTINGS.5eNoAdvancementsN': '关闭自动升级', 'SETTINGS.5eNoConcentrationN': '关闭专注追踪',
    'SETTINGS.5eNoExhaustionN': '关闭力竭自动结算', 'SETTINGS.5eGridAlignedSquareTemplatesN': '正方形范围模板对齐网格',
    'SETTINGS.DND5E': {
      General: '通用',
      AUTOMATION: {
        'Autosize.Name': '同步棋子尺寸', 'Falling.Name': '关闭坠落自动结算', 'SenseVision.Name': '将角色感官同步到棋子视野',
        Movement: { Name: '自动处理移动', Full: '全部', NoBlocking: '部分（不阻挡移动）', None: '关闭' },
      },
      BLOODIED: { Name: '显示重伤状态', All: '所有棋子', Player: '仅友方棋子', None: '不显示' },
      CHATLOG: { Name: '消息主题', Options: { blank: '默认', dark: '深色', light: '浅色' } },
      COLLAPSETRAYS: { Name: '折叠消息操作栏', Always: '全部折叠', Older: '折叠较早的操作栏', Never: '使用后折叠', Manual: '不自动折叠' },
      COMBAT: {
        Name: '战斗', Label: '设置战斗', 'DexTiebreaker.Name': '先攻相同时按敏捷排序',
        AutoApplyDowned: { Name: '自动标记倒地', None: '从不', DeadOnly: '仅死亡的非玩家角色', NPCs: '死亡或昏迷的非玩家角色', All: '始终' },
        InitiativeScore: { Name: '先攻方式', All: '所有角色使用固定先攻', None: '所有角色掷先攻骰', NPCs: '主持人控制的非玩家角色使用固定先攻' },
        'InitiativeGroupCombatants.Name': '参战者分组', 'InitiativeGroupRoll.Name': '每个生物单独掷骰',
      },
      'CONDITIONS.Name': '状态', 'CRITICAL.Name': '重击伤害', 'CRITICAL.MaxDice.Name': '取最大骰值',
      'CRITICAL.MultiplyModifiers.Name': '修正值翻倍', 'DEFAULTSKILLS.Name': '默认技能',
      ENCOUNTERS: { Name: '遭遇', EncounterPlacementBehavior: { Name: '放置角色时', CreateCombatants: '加入战斗', None: '不处理', RollInitiative: '加入战斗并掷先攻骰' } },
      METRIC: { 'LengthUnits.Name': '使用公制长度', 'VolumeUnits.Name': '使用公制体积', 'WeightUnits.Name': '使用公制重量' },
      NPCS: {
        Name: '非玩家角色',
        AutoRecharge: { Name: '能力充能', No: '不自动充能', Silent: '充能但不发消息', Yes: '充能并发送消息卡' },
        AutoRollNPCHP: { Name: '生命值', No: '不掷骰', Silent: '掷骰但不发消息', Yes: '掷骰并发送消息卡' },
      },
      PERMISSIONS: {
        'AllowDamage.Name': '允许玩家结算伤害', 'AllowEffects.Name': '允许玩家添加效果', 'AllowRests.Name': '允许角色单独休息',
        'AllowSummoning.Name': '允许召唤', 'AllowTransformation.Name': '允许变形',
      },
      'PIETY.Name': '虔诚值', 'LOYALTY.Name': '忠诚值', 'RENOWN.Name': '声望', 'SUMMARIZECHAT.Name': '显示精简消息卡',
      RULESVERSION: { Name: '规则版本', Modern: '新版规则（2024）', Legacy: '经典规则（2014）' },
      VARIANT: {
        Name: '变体规则', Label: '设置变体规则', 'AllowFeats.Name': '允许专长', 'CurrencyWeight.Name': '计入钱币重量',
        Encumbrance: { Name: '负重规则', None: '关闭', Normal: '常规（负重上限）', Variant: '变体（负重和重度负重）' },
        'HonorScore.Name': '荣誉属性', 'SanityScore.Name': '理智属性',
        LevelingMode: { Name: '升级方式', NoXP: '按剧情升级', XP: '按经验值升级', XPBoons: '经验值与史诗恩惠' },
        ProficiencyModifier: { Name: '熟练规则', Bonus: '固定加值（+2 至 +6）', Dice: '熟练骰（四面骰至十二面骰）' },
        Rest: { Name: '休息规则', Epic: '英雄史诗（长休 1 小时，短休 1 分钟）', Gritty: '严酷现实（长休 7 天，短休 8 小时）', Normal: '标准（长休 8 小时，短休 1 小时）' },
      },
      VISIBILITY: {
        Name: '可见范围', Label: '设置可见范围', 'ItemDescriptions.Name': '隐藏非玩家角色的物品说明',
        Attack: { Name: '攻击结果', All: '显示结果和目标护甲等级', HideAC: '仅显示结果', None: '全部隐藏' },
        Challenge: { Name: '挑战可见范围', All: '全部显示', None: '全部隐藏', Player: '仅显示其他玩家发起的挑战' },
      },
    },
  },
  cairn: {
    'CAIRN.CharacterGenerator': '随机创建角色',
    'CAIRN.Settings': {
      'MaxEquipSlots.label': '装备栏上限', 'UseGoldThreshold.label': '启用金币限额', 'ShowGoldNotCost.label': '容器显示金币数',
      'UsePanic.label': '启用恐慌状态', 'UseItemIcons.label': '显示物品图标', 'UseCairnDiceNotation.label': '使用石冢骰式',
      'ShowGenerateHeader.label': '显示重新生成按钮', 'ShowFeatures.label': '显示特征栏', 'ShowContainerActors.label': '在角色列表中显示容器',
      'CharacterInventoryLimit.label': '单独设置每个角色的装备上限',
    },
  },
  'dice-calculator': {
    'CONTROLS.GroupToken': '棋子工具栏',
    DICE_TRAY: {
      DiceTray: '快捷骰盘', Adv: '优势', Advantage: '优势', Dis: '劣势', Disadvantage: '劣势', FateDice: '命运骰',
      For: '幸运', Fortune: '幸运', Mis: '厄运', Misfortune: '厄运', Wild: '外卡', WildDie: '外卡骰', Ace: '爆骰', ExplodingDie: '爆骰',
      PlusOneDieLong: '增大骰子面数', MinusOneDieLong: '减小骰子面数', KeepHighest: '取最高值', KeepLowest: '取最低值', Roll: '掷骰', Optional: '可选',
      DiceCreator: {
        CreateDice: '新建骰子', Formula: { name: '骰式', hint: '点击后加入消息栏的掷骰公式。' }, Row: { name: '行号', hint: '按钮所在的行。' },
        'Image.name': '图片', Label: { name: '标签', hint: '没有图片时显示的文字。' }, Tooltip: { name: '悬停提示', hint: '默认显示骰式。' },
        Color: { name: '颜色', hint: '填充图片的颜色。' }, Alternative: { name: '备用显示方式', hint: '图片无法显示时可启用。' },
      },
      DiceRows: { Preview: '预览', Pool: '骰池', 'compactMode.label': '紧凑模式', 'hideNumberInput.label': '隐藏修正值输入框', 'hideNumberButtons.label': '隐藏修正按钮', 'hideRollButton.label': '隐藏掷骰按钮' },
      'KEYBINGINDS.popout.name': '切换独立骰盘窗口',
      SETTINGS: {
        DiceCreator: '编辑骰子', DiceRowSettings: '设置骰盘布局',
        autoOpenPopout: { name: '进入时打开骰盘', hint: '进入世界后自动打开独立骰盘窗口。' },
        enableDiceTray: { name: '启用快捷骰盘', hint: '在自己的消息栏下方显示骰盘。' },
        hideAdv: { name: '隐藏额外按钮', hint: '隐藏取最高值和最低值的按钮。' },
        popout: { name: '显示独立骰盘按钮', hint: '在工具栏增加打开独立骰盘的按钮。', 'options.all': '所有工具栏' },
        rightClickCommand: { name: '右键点击骰子时', hint: '选择右键点击骰子按钮时执行的操作。', options: { decrease: '减少一枚骰子', roll: '掷一枚骰子' } },
        'PF2E.flatCheck': { name: '显示纯骰检定按钮', hint: '用难度 5 和 11 的检定按钮替换幸运与厄运。' },
        'SWADE.wildDieBehavior': { name: '外卡骰使用骰池', hint: '重复点击会往骰池添加骰子。' },
      },
    },
  },
};

export function localizeSettings(pkg, translations) {
  if (Object.hasOwn(settings, pkg.id)) mergeObject(translations, settings[pkg.id]);
}
