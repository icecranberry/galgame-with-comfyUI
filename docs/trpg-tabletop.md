# 邻舍虚拟桌面

## 先跑一局

在开发环境打开[跑团模拟器](http://127.0.0.1:5173/#/games/trpg-simulator)，点 **虚拟桌面 → 开始夜巡**。每次开始都创建一个独立世界。续玩时直接点世界名。桌面由邻舍后端和数据库运行，手动跑完短团只需要内置规则和素材。

### 夜巡 · 倒流的星河

守望者、旅人和星术师已经在月下渡口。打开「角色 → 渡口值夜簿」读开场，蓝色光柱标出当前调查区。可以随时切换两种玩法。

1. **手动调查**。让顶部开关保持「AI 托管 · 关」。在地图下方核对行动者，点「走近目标」，或把棋子拖到东岸石阶。到达后点「聆听 · D100」。失败可重试，需要换人时把另一名角色移入光柱，选中其棋子，或在「遭遇 → 场景任务」选择区域内的角色再调查。后续只要求抵达的阶段走进去即可，角色已经在区域内时点「确认到达」。
2. **让同伴探索**。配置好对话模型后，打开顶部「AI 托管」，点「自动探索」。桌面会在需要时开始遭遇，每次最多推进 12 次行动。模型选择意图、对白和记忆，桌面处理移动、投骰和任务结算。遇到队伍抉择或手动角色时停下。等待模型时可点「停止探索」手动接管。暂停、关闭托管、切换地图、隐藏页面或退出世界也会中止当前决策请求。已经保存的行动会保留。再次进入世界时需重新打开托管。

听出铃声后，由守秘人替队伍做决定。点「稍后决定」可先查看地图与角色页的线索、最近托管对白和检定结果，稍后点「决定下一步」继续。选中跨地图分支后，再点「全队出发」或「结束遭遇并带队出发」。抵达新地图后可再次启动自动探索。终幕关闭后，点「回看结局」可重读插画和后日谈。

<details>
<summary>三个结局的路线（含剧透）</summary>

| 结局 | 队伍的选择 |
| --- | --- |
| 星河守夜人 | 循着铃声进入星盘遗庭，校准星盘后签下名字，留守星庭 |
| 雾尽天明 | 留在渡口，或从星庭归还巡夜铃后返回。到南岸泊位接船，点燃船票 |
| 第八盏灯 | 同样到南岸泊位接船，把票交给旅人 |

</details>

要从某次抉择尝试另一条路线，点「稍后决定」，回大厅从「管理 → 备份守秘人进度」导出 ZIP。再从大厅的 ZIP 入口导入一份副本。想从初始天气、灯光和角色记忆重新开始，可直接点「开始夜巡」。

### 回声站 · 零点来信

从「虚拟桌面 → 创建示例世界」进入。这个短团有两名调查员和两个结局，适合练习门、调查标注和公开消息。

1. 在《回声站 · 零点来信》中打开「值班簿」。选中一枚棋子，拖动空白区域可平移，滚轮可缩放。
2. 点击侧室门上的「关」打开通道，把棋子沿通道拖到售票窗或广播室。进入虚线框时会出现环境提示。要取得线索，仍需在标注两格内点「调查」。失败会多用一分钟，线索仍可取得。旧世界保留原地图，新建示例世界可体验新增区域。
3. 在「角色 → 调查手记」中查看线索或定位标注。调查完两处，把棋子带到中央邮筒附近并再次调查。请先结束进行中的遭遇，确认候车厅是激活场景。选择信件去向后，将进入对应的第十三站台。寄给过去是月夜，留在今天是晨光。
4. 在站台拖动棋子靠近长椅或站钟下的菱形，再点「调查」。每处首次调查会写入一条公开消息。可在「角色」面板返回候车厅，在「调查手记 → 调查记录」回看经过。「回到站台」保留原选择。已完成终幕的旧存档保留原记录，不会自动补建站台。

### 同机席位

守秘人可在「角色」中分配席位。在另一个本地窗口打开同一入口，选「玩家进入」和席位名。玩家能移动自己的棋子、开关未锁的门、掷骰和发言。守秘人通过「日志」公开或收回整份资料。

**角色卡编辑权限。** 独立世界的玩家席位默认只读。分配时可以勾选允许编辑，也可以点击角色右侧的席位名重新授权或收回。玩家只能改绑定角色的名称、规则数据和随身物品。效果、角色归属、世界设置、独立棋子差异及其他角色仍由守秘人维护。服务端按存档中的授权和绑定关系合并单次修改。授权覆盖整个角色的规则数据，适合让受信任的玩家自己维护数值。剧情调查员不开放此授权。

本地席位适用于同一台受信任设备上的多窗口游戏。操作者可以从大厅直接进入守秘人视角。系统没有独立的远程账号认证，不能把此服务当作面向公网的多人服务器。不要将真正的秘密放在已公开日志的隐藏 HTML、公开场景的 flags 或可读取的模块包中。

## 剧情牌局与战术地图

原有剧情牌局从 **战术地图** 进入。剧情引擎继续维护调查员数值、公开线索、剧情进度和待判定事件。已呈现的场景和线索会映射为桌面文档，生成完成的背景会同步给对应场景。桌面可保存棋子、标注和独立消息。自由检定只写入桌面，剧情判定和一次性道具仍回原牌局处理。

在剧情牌局的「战术地图 → 扩展」中，可勾选「向剧情 AI 提供公开调查员的位置、距离和墙门遮挡」。默认关闭。开启后，服务端只用当前剧情场景中已有的公开调查员棋子来计算坐标和两两距离，随剧情请求的动态数据发送。只考虑非隐藏墙壁与可见门，遮挡提示不等于完整可见性判定。此选项不发送桌面聊天、宏、标注、日志、素材地址、NPC 或其他场景数据。

关闭共享会从主持、公开叙事和调查员的回合回放中去掉结构化地图记录。已发送的请求无法撤回，公开台词或旧叙事中提到的位置仍会保留。

### 剧情地图现场调查

**调整本图。** 在「战术地图 → 场景 → 调查点位置」选择「定位」，再点击可见区域。按 Esc 或右键可取消。点「画外」会从地图和角色页收起该地点，点「显示」即可恢复。「还原本图」清除当前底图上的全部调整。位置按画面分别保存，不修改剧本、棋子或主持掌握的地图。距离和「走近」按调整后的位置计算。已登场的蓝环人物由叙事控制。

**内置场景。** 8 个团本的 24 幕均有布景。末班车使用程序绘制的车厢与站台，其他 21 幕使用本地 Anima 插画及按画面位置绘制的动态效果，如灯光、磁带、雾气与声呐。图像是场景示意，部分人物、线索和物件仅通过标记呈现。已有新生成环境图时，还可在「地图底图」选择「原景」切回内置插画。

8 个内置团本的 24 幕共配置了 57 个调查点。以调查员身份进入《没有终点的末班车》，在第一幕打开「战术地图」，点选「纸杯」的编号或角色侧栏中的同名条目。地图会聚焦目标，显示原文、距离和遮挡。迷雾中的目标和其他幕的调查点不显示。缺少底图且没有铺图、绘图或动态背景时，桌面会显示现场示意图。点位由作者指定，与生成图片里的物件可能有偏差。

点「规划路线」可预览通往调查点附近两格内的路径和长度。点「沿路线走近」后棋子分段移动，途中会触发区域事件。每段均重新检查阻挡，停止时保留已走完的路段。独立 CoC7 布景可在角色栏选择要移动的棋子。剧情模式只移动玩家调查员。寻路按圆形占地避让墙体、关闭的门和可见棋子，不会自动开门。使用有限搜索，开启视野时仅考虑可见路线。窄道、大地图或初始位置重叠时可能找不到路线。地图插画本身不提供碰撞边界，须绘制墙体。路径长度按场景单位计，不扣行动点。

无需先移动就能点「带回行动栏」，保留原草稿并追加一句可编辑的建议。玩家确认发送后才交给主持判定。已提出的轮次按玩家发言整行匹配，改写后可能无法识别。提示只记录提议，不代表获得线索。主持预览只读。独立世界的调查标注仍按各自的距离和结算规则处理。

团本作者可在场景中添加以下字段。名称必须出现在该幕公开描述 `publicDesc` 里，行动建议也会向玩家公开，请勿写入谜底或秘密手牌。

```json
{
  "mapSites": [
    { "name": "纸杯", "x": 58, "y": 43, "action": "我检查纸杯的杯沿和杯底，看看还留着什么。" }
  ]
}
```

每幕最多 16 项，名称去除首尾空格后唯一且不超过 24 字，建议不超过 160 字。x、y 为从左、从上计算的整数百分比（0 至 100）。旧存档缺少该字段时，仅在团本 ID、场景 ID 和公开描述完全匹配时补用当前配置。显式设置 `[]` 可关闭补用。模块可监听 `Hooks.on('linsheInspectSite', (scene, site) => {})`，点选事件里的 x、y 已换算为场景像素。

### 主持演出与战术地图

**实时生图。** 开局启用 KP 生图后，首幕和切幕会排队生成环境图。主持也能为公开事件请求新画面。地图底部会提示当前幕的场景图正在显影，失败后可在此重试。剧情插画可在「场景印相」中查看，不会作为地图底图。生图期间可以继续行动。

**固定地图视角。** 在「战术地图 → 场景 → 地图底图」中选择本幕已完成的环境图。例如剧情切到窗外时，可保留堂屋全景继续调查。选择按场景保存在桌面存档中，只影响本地地图显示，插件读取的场景背景仍随剧情更新。「跟随剧情」恢复自动切换。已有手工底图的场景不显示选择器。换图不会重置棋子、迷雾或调查点，物件位置不一定与新图片吻合。

《白昼尽头的雪脊》五幕内置 Anima 插画。大本营的帐篷开口有风雪，灯光随风闪动，岩棚里有信号灯，峰顶有晶柱光波。剧情与地图共用底图，运行时不需要重新出图。新生成的场景图优先。战术地图已有背景、铺图、绘图或动态布景时保留原布置。插画用于营造气氛，调查点与物件的位置可能有偏差。

AI 主持可在 `narrate` 中附上 `"staging":[{"name":"老陈","site":"气压计"}]`。每轮最多六名，每名一次。称呼需要出现在本轮公开主持台词中，长 2 至 24 字，在剧本 NPC 名称中只匹配一人，且不能与调查员重名。地点取当前幕调查点原名，空字符串表示离场。播放到提及该称呼的第一句才显示变化，切幕清空。仅投影公开称呼，不复制 NPC 秘密。若同名调查点存在，点击蓝环棋子即可查看该项。邻近位置被占满时可能无法放置。位置表示叙事调度，不做战斗寻路或检定。

由 AI 主持的剧情牌局中，主持可以在 `narrate` 里附加可选的 `direction`。引擎把它放在本轮第一条公开主持台词上，播放到这条台词才下发给地图。同一幕里沿用最近一次演出，进入另一幕时重置。没有演出参数也能正常进行游戏。以下示例中的姓名须对应本局在场调查员。

```json
{"weather":"rain","light":"moon","focus":"许宁"}
```

- 天气可选 `clear`、`rain`、`snow`、`mist`、`embers`，光色可选 `neutral`、`moon`、`amber`、`alarm`。不需要特写时将 `focus` 填为空字符串。无效的天气或光色会使整项演出失效，未知姓名会被清空。
- 剧情舞台可点「关闭光效」，开关仅影响本次打开的剧情页面。战术地图可在「扩展」单独关闭天气和光色。演出不改动地图灯具、迷雾、视野判定或角色数值。
- 地图「场景」页可手动定位当前特写对象。「扩展」中的自动跟随默认关闭。开启后每次打开地图或接收新演出时，镜头只移向当前可见且未隐藏的对应棋子。减少动态效果模式跳过自动移动。位置共享另有独立开关，使用本地镜头无需向模型发送坐标。桌面模块可通过 `linsheStoryDirection` 钩子读取本次演出参数与公开台词编号。
- 《没有终点的末班车》的车厢、驾驶室门外和终点站在没有背景图时使用内置布景。车窗外的红灯约每 30 秒经过一次。布景依据公开描述绘制，不包含墙壁、碰撞或可调查标记。已有背景图优先。

## 模型与插画

### 把当前场景存入日志

本地守秘人正常进入任一独立世界后，可以点桌面顶部的 **绘制此刻**。这项操作独立于「AI 托管」开关。

1. 核对「画面描述」。初始文字取自世界当前**激活**的地图，包含场景名，以及可用的最新抵达线索、已选结局的后日谈、已揭示线索或开场。只在本窗口预览其他地图时，请先核对地点。可改写为最多 600 字的现场描述。
2. 点「生成插画」。对话模型将确认过的文字转换为英文环境提示词，再由图像服务绘制。可关闭绘制窗口继续游戏，完成后点「查看插画」。编辑文字后点「重新绘制」，想保留原图则先恢复生成时的原文。点「重新取景」会重新读取当前激活地图和已揭示线索，读取成功后清掉当前预览。
3. 点「存为私密日志」。插画会复制到世界素材目录，日志「绘卷 · …」里有「插画」和「现场手记」两页。手记采用生成该图时的文字。要让其他席位看到它，到「日志」点「公开」。地图底图、碰撞与调查位置独立维护。

### 本地模型设置

默认使用邻舍的游戏对话路由。联调时，在启动后端的进程里同时提供 `TRPG_LLM_URL`、`TRPG_LLM_MODEL`、`TRPG_LLM_KEY`。只覆盖官方跑团模块的游戏模型调用。地址限定 `http://127.0.0.1`，例如 `http://127.0.0.1:7863/v1`，本机使用 `global:deepseek-v4.1-flash`。密钥只通过后端进程环境提供。移除三个变量并重启即可恢复默认路由。NPC 的单步意图与短对白、插画提示词转换建议使用 `low` 思考强度，移动、投骰和任务条件由桌面计算。

NPC 决策请求由播放器按页面、世界和请求编号管理。开发环境的 HTTP 页面直接请求同一主机的 3099 端口，使取消能传到后端并释放该角色的行动锁。5173 实测中止后可立即重新行动，最终只保存一次。正式构建使用同源请求，正式入口的中断与重试尚未做端到端验证。[播放器](../web-ui/src/views/GamePlayer.vue)

**本地 Anima** 在邻舍的 ComfyUI 配置中填入实例地址，本机为 `http://127.0.0.1:8188`。后端进程设置 `TRPG_ANIMA=1` 并重启，官方跑团模块将使用下列服务端工作流。移除变量并重启可恢复原有生图方案。[工作流源码](../agent-core/src/games/trpgAnima.js)

| 项目 | 工作流参数 |
| --- | --- |
| 模型 | `anima-base-v1.0.safetensors`，权重类型 `default` |
| 文字编码器 | `qwen_3_06b_base.safetensors`，类型 `qwen_image` |
| VAE | `qwen_image_vae.safetensors` |
| 输出 | 每次 1 张，1024 × 640 |
| 采样 | `euler`，调度器 `simple`，24 步，CFG 4，降噪 1，每次提交随机种子 |

桌面插画使用无人物的环境构图。剧情牌局还会按画面类型选择环境或人物插画提示词。Anima 使用上表中的固定工作流，跳过角色与全局 LoRA，人物外观可能变化。

## 用第三方系统开团

### 用 CoC7 开团

**CoC7 遭遇。** 以守秘人把角色放上地图，再进「遭遇 → 开始遭遇」。初始先攻与重投调用已安装系统的角色方法，基础模式按敏捷排序，可选模式生成原版检定消息。没有角色方法的棋子不加入新遭遇。点选单个目标并输入正整数，伤害交给 CoC7 的 `dealDamage`，治疗调用 `setHp`。守秘人能看到生命光环与伤势。治疗不会自动解除所有状态，退场和恢复仍由守秘人控制。战报仅发给操作者，回放按棋子当前位置播放光效。原版系统可能另外生成自己的检定消息，按系统设置决定可见性。角色变化、状态和战报分步保存，中途出错时先核对角色卡再决定是否继续。此处不代替命中检定，也不使用邻舍的群体抗性算法。

**AI 守秘人。** 以本地守秘人进入独立 CoC7 世界，创建或导入角色后，点地图左下角的「AI 守秘人」。先把掷骰模式切到公开。选择角色，描述现场和行动。可让模型选择一个适用的检定，也可以从列表指定属性或技能。原版系统以常规难度进行百分骰检定，地图显示目标、骰点和成功等级。

**短篇调查。** 输入题材后生成公开预览。点击「锁定真相并发布开场」会再调用一次模型，根据预览确定真相、动机、时间线、三条证据和两次危机征兆。底稿和开场一起保存。可随后用「现场布景」生成插画。每次先选一个方向，再填写行动，检定成功查明该方向，失败增加一格危机。自由行动不推进计数。三条线索查明即破案，危机满三格则失败。这是邻舍自定义的短篇规则，与内置剧本存档相互独立。守秘人负责确认行动符合所选方向。

检定记录保留方向，只有发布叙事时才把进度与正文一起写入消息。重进世界后能继续未发布的检定。续写只取得当前解锁的证据或征兆，以及开场和本案的公开调查记录。发布时附上相应底稿原文，手写叙事也遵循这条规则。「已查明证据」按调查顺序列出证据。破案后附上真相和动机，可用「结案复盘」对照调查顺序和底稿时间线。危机结局不揭示隐藏答案。旧版未预设底稿的案件仍按原方式即兴结案。

底稿保存在守秘人世界偏好中，玩家席位投影不含底稿。此机制不防本机存档读取、守秘人席位内运行的扩展或模型自行猜测剧情。进度取自最近的公开案件消息，删除消息可能回退进度。新案件不会清除上一个案件的布景与已启用档案。点击「重播章节演出」只播放当前进度动画。

**调查地图。** 在已锁定底稿的案件中展开「调查地图」，首次前往某方向时创建并激活独立场景，以后按案件编号和方向复用场景。可以回访已查明的地点。不同场景各自保存布景、调查点、墙体、灯光和棋子位置。切换前须完成待发布检定并结束遭遇。选择「放置或定位行动角色」会复用本场景已有的关联棋子，或在空位放置一枚共享角色卡的棋子。不会搬走其他场景中的棋子。

在调查地图中，现场布景参考该方向、开场和本地点最近的公开主持叙事。切换地点不会自动生图。未查明的地点在前往后自动选中对应方向，回访已完成的地点可做自由行动。原场景仍可通过「场景」页访问。

在「消息」查看原始检定卡片，必要时调整骰池。点击「按当前骰点续写并发布」时重新读取系统结果。如果生成期间骰点变化，需按新结果重新续写。也可展开「自行裁定后续」直接发布文字。未完成的检定保存在世界的聊天记录中，重进世界后再打开面板即可继续。已发布的叙事保留发布时的裁定，后续修改骰点不会改写历史。

自动选择会将行动角色名称、行动、可选属性及技能名称和最近三段主持叙事发送给游戏模型。续写会发送行动、角色名、所选项目、公开结果和最近三段主持叙事（含手写）。两项操作都会附上已启用的案件档案，不附带角色卡全文、秘密日志或其他聊天记录。手动指定检定并手写后续的这一轮不调用模型。当前仅面向本地守秘人，排错模式下不开启。

**案件档案。** 在「AI 守秘人 → 案件档案」中填写已确认事实、人物关系和未解问题，每栏最多 800 字。也可以点「AI 整理草稿」，把当前三栏文字及本席位最近八段公开主持叙事交给模型合并。即使未勾选自动参考，主动点击整理也会发送这部分内容。只记录玩家已经知道的事情。点「查阅原文与档案」可对照本席位在本世界发布的全部公开主持叙事，按正文或检定文字搜索。私密和盲掷消息不参与整理或搜索。

草稿不会自动保存。确认后勾选「允许模型在选择检定和续写时参考」并保存，后续裁定才会使用。关闭参考后保存可停用，清空三栏再保存可移除档案文字。档案存入当前世界的本地守秘人偏好，删除历史消息不会自动修改档案。后续整理只合并最近八段，较长的团建议定期核对保存。

在「现场布景」点击「生成预览」会把本席位最近一段已发布的守秘人叙事及关联公开行动交给模型，再将英文环境描述交给生图服务。点击预览图定位光心，方向键微调，可选天气与光色。「应用到桌面」将图片地址、叙事编号、相对坐标与氛围保存在当前场景的 `flags.linshe.keeperSet`。重进世界后用「调整现有」重新布光，无需调用模型。「还原场景」移除覆盖层，保留图片文件。光色和天气跟随叙事氛围开关，光晕与浮尘不改变可见范围。生成图按场景尺寸铺满，画中物体不会自动对齐墙体或棋子。

**布景调查点。** 模型会从公开行动和叙事中建议物件名称。对照预览图，选中物件并点击图中位置，可自行添加或移除，最多六处。仅已定位的点会保存。用「选择」工具点击地图菱形，或在角色栏点击物件，再点「调查」填入行动。守秘人可修改草稿，明确按下掷骰按钮才会检定，清空草稿可解除关联。发布叙事后，地图用蓝色勾和橙红色叉标记最近一次公开结果，选中可查看详情。记录按场景、布景图地址和物件名区分，取自公开聊天记录。换图或改名不会自动继承，删除消息也会移除相应记录。

本机已安装 [CoC7 9.2](https://github.com/Miskatonic-Investigative-Society/CoC7-FoundryVTT/releases/tag/9.2)。换设备时，在大厅导入作者发布的系统 ZIP。包保存在本机用户数据目录。角色卡主要使用中文，示例和手册保留原包语言。

1. 在「虚拟桌面」选择 **Call of Cthulhu 7th Edition**，填好世界名，点「创建并进入」。示例世界使用邻舍自带规则。
2. 首次打开空白世界时，关闭系统手册，再在「要求更新」中确认更新。仅验证了新世界，已有团档请先备份，在副本上验证迁移。
3. 打开「资料 → Examples」，在 **1920 Character** 旁点「导入」。也可以从「角色 → 新建角色」手动建立空白调查员。
4. 从「角色」打开 **1920 Character**，修改力量后点输入框外保存。点「力量」名称并确认检定，关闭角色卡后到「消息」查看结果和骰点。再次进入世界可查看历史结果。

**创建调查员。** 在「角色」底部打开「调查员创建向导」，确认守秘人配置，选择 1920's Setup Example。掷属性，填写年龄，按向导完成教育成长检定。在 Street Vendor 示例职业下，可选 Accounting、Charm 和 Sleight of Hand。分配技能点后填写姓名、母语和背景，再点「创建」。本机包的可选年代和职业取决于已安装资料库。

**导入 NPC。** 打开「角色导入器」，选择 NPC 和英文，在文本框粘贴以下格式并点「导入」。已验证保存后重进世界仍保留三项技能。

```text
Mira Vale, age 31, Archivist
STR 45 CON 60 SIZ 50 DEX 65 INT 80 APP 55 POW 60 EDU 80
HP 11 MP 12 SAN 60 MOV 8
Skills: Accounting 40%, Library Use 75%, Spot Hidden 55%.
```

**对抗检定。** 在本地守秘人席位，分别打开两位角色的属性检定，在掷骰类型选「对抗检定卡」。第二次提交会加入尚未开始的同一张卡。到「消息」点击各自名字下的阵营按钮，一位切到「攻击者」，另一位切到「闪避者」，点「开始掷骰」。卡片按原系统结果标记胜方，展开「骰点明细」可查看十位骰和个位骰。点「关闭卡片」结束本次检定，历史结果仍保留。

**合并检定。** 对同一角色的两项属性分别选「合并检定卡」，在「消息」中选择「任一」或「全部」，然后点「掷骰」。系统用一次百分骰与两项属性分别比较，再给出整体结果。

**普通检定。** 本地守秘人发起的 CoC7Check 卡片可在「骰点明细」中使用系统提供的奖励骰或惩罚骰按钮。当前只开放已适配的卡片操作，消耗幸运、强推和组内单独修改骰池尚未接入。

### 用 Cairn 开团

本机已安装 [Cairn 0.28](https://github.com/yochaigal/Cairn-FoundryVTT/releases/tag/0.28)。在其他机器上可将作者发布的 `system.zip` 从虚拟桌面大厅导入。该包保存在用户数据目录，未放入邻舍源码。

1. 在「虚拟桌面」选择规则系统 **Cairn**，填写世界名并点「创建并进入」。大厅的「创建示例世界」仍使用邻舍调查员系统。
2. 点击 **Generate character** 自动生成角色、背景和起始物品。也可以用「新建角色」选择角色、NPC 或容器类型。系统自带卡片和物品名使用英文。缺图的卡片显示邻舍默认图标，守秘人点击头像可以选取世界素材。
3. 点击角色卡上的 **STR** 做属性检定或 **Die Of Fate** 掷命运骰，在「消息」中查看结果和骰点。在 **Notes** 页点「编辑正文」修改笔记，移开焦点保存。
4. 把「资料 → Tools」的条目拖到角色卡，或把一张卡的物品拖到另一张卡。Cairn 按同名同类堆叠，达到负重上限时会阻止接收。角色间转交涉及多个文档操作，中途断线请核对两边数量。
5. 给角色和 NPC 分别点「放上地图」。选「目标」后点击一枚棋子，按住 Shift 可多选，点空白清除。使用「选择」时也能按住 Alt 点选。橙色角标显示本窗口的目标，控制棋子与选取目标相互独立。
6. 系统生成带目标的掷骰消息时，守秘人可以在「消息」里使用 **Apply damage**，再按系统提示发起后续检定。处理前先核对目标和结果，避免重复点击。拖动角色行可调出空快捷栏，放入一格会创建开关该卡片的脚本宏。首次执行前请检查源码。

### D&D 5e 6.1.2 本机验证

本机从[官方系统页](https://foundryvtt.com/packages/dnd5e)对应的发布包安装。发行文件仅保存在用户数据目录。虚拟桌面中选择该系统新建世界，点击「新建角色」，类型选 Player Character。角色目录和地图棋子共用「邻舍简表」。该表只在 6.x 系统自己的角色卡被选为默认表时替代它，第三方注册的其他默认表仍按原有选择顺序加载。

浏览器实测新建人物、编辑生命和属性、执行基础属性检定、创建棋子、保存和重新载入。敏捷改为 14 后调整值为 +2，无甲防御为 12。简表检定只掷 1d20 并加属性调整值，不含熟练、优势及职业特性。原包完整人物卡的详情页、升级流程、自动施法和自定义历法仍未完成兼容。

资料库按需构建索引，打开文档时才实例化规则模型。23 个资料库合计 4682 条索引。点「资料」中的 Spells (SRD)，搜索 fireball 可看到两条结果。测试导入 Fireball 并重开世界后，仍能读取其 3 环法术数据。其他条目可能有独立模型依赖，不能由索引数量推断导入成功率。

五版系统自带的资料库浏览器已实测九个基础页签。用键盘搜索 `fireball`，打开 Fireball 可读到 3 环、射程 150 英尺、SRD 5.2 和法术正文。怪物页重新打开后加载了 50 条。初次打开需等待索引，高级筛选和窄屏数值框仍需逐项验证。五版与 CoC7 都实测了两名角色上图、开始遭遇和推进到下一轮，CoC7 的参战者操作按钮可在追踪器中显示。

**五版落地演出。** 实测通过 `TokenDocument.move` 降低高度，并显式传入 `options.dnd5e.fall.distance`。五版系统在保存后调用 `getCenterPoint()` 和 `VFXEffect`，从棋子脚下扬起尘埃，底图与上层同步震动。一次移动写入一个版本，触发一次 `updateToken`。只改高度时由规则系统决定是否发出落地事件。多楼层表面、自动判定坠落与伤害流程尚未完整适配。

#### 五版范围施法与主持旁白

本机演示世界「星庭夜火 · 五版演示」保留了火球术、三个角色、五盏动态灯、Anima 生成的庭院和头像，以及一次真实投骰记录。打开「遭遇」后可点「回放光效」重播最近一次施法。点「AI 主持旁白」后，由宿主界面的「生成旁白」按钮调用配置的模型。当前存档只缓存最近一条旁白。模型接收已结算的场景名、施法者名、法术名称和类型、目标名、豁免结果与失血情况。模型输出按纯文本展示，不参与结算。

1. 从世界物品中选择法术和场景内的施法者，核对豁免难度。没有法术时，从「资料」中的 Spells (SRD) 导入 Fireball。
2. 点「瞄准落点」，在地图上移动光标检查覆盖范围。单击锁定，再次单击可换位置。右键或 Esc 取消。以棋子中心判定，包含友方和施法者。多个棋子共享同一个角色时只结算一次。
3. 点「确认施法」。同一组伤害骰用于所有目标，每名目标独立豁免。应用基础免疫、抗性或易伤，先扣临时生命。变更和守秘人私有消息一起保存。重放只读取记录中的坐标和结果，不执行投骰或伤害钩子。

当前适用于具有单一豁免活动、单一伤害类型和固定骰式的部分圆形范围法术。按二维地图换算米和英尺。检查施法者与落点之间的移动阻挡墙，不模拟高度、爆炸绕墙、额外状态、职业反应或豁免优势和劣势。自定义扩展能通过 `preUpdateActor` 或 `preCreateChatMessage` 返回 false 取消本次更新。成功后触发 `linsheSpellCast(message)`。

在邻舍简表中打开「法术位与专注」。守秘人可以填写各环剩余次数和上限覆盖，也能手动登记或结束专注。「星庭夜火」的星术师配有三个三环、两个四环法术位。选择四环后，火球术使用原包的逐环加骰数据，从 8d6 提高到 9d6。确认后一次保存法术位、生命、专注和消息。免消耗需要守秘人显式选择。专注使用邻舍标记，范围伤害调用五版角色的专注难度函数，生命归零直接中断。其他来源伤害、原包全部效果联动、契约法术位和复杂升环公式仍需另行处理。

## 桌面操作

**侧栏与镜头**　点地图右上角的侧栏按钮可收起面板，腾出整幅地图，再点一次恢复。窄屏时面板位于地图下方，标签可横向滚动。滚轮以指针为中心缩放。触屏可用双指捏合或张开缩放，同时移动两指平移，抬起两指后再选棋子。「全图」平滑拉回。点《回声站》调查手记的「定位」可移向并标出地点。

**场景过渡**　在「场景 → 配置」中为目的地选短暂淡入、章节标题或直接切换。章节标题使用场景名和公开副标题，点击画面或按 Esc 可跳过。《夜巡》打开世界时还会重播当前场景的过场。系统开启减少动态效果时，镜头和明暗直接切换，粒子与天气停在静态画面。「场景」中的名称按钮只在本窗口查看，「激活」会改变玩家进入的场景。

**保存角色动作。** 独立调查员世界的守秘人可以在角色卡「遭遇动作」中添加、编辑或移除常用动作。选择技能、骰型、难度、效果类型和骰式，也可以选择无需检定。遭遇中先选目标，再点彩色动作按钮直接结算。按钮下方的临时检定与手填骰式只用于手动操作。新版《回声站》的许宁自带「回声脉冲」和「暖光」，周遥有 50% 回声抗性。

**范围结算。** 独立调查员世界中，守秘人可用「目标」工具按 Shift 多选，也可从遭遇面板按圆形、矩形、扇形或射线模板选择中心落在范围内的可见参战棋子。模板只判断形状，不排除友方、自己或隔墙的目标。先核对名单，再选择全部标记或某个单独目标。批量动作共用一次技能检定和一次效果骰，分别计算抗性。共用同一角色数据的多个棋子不可重复结算。全部更新和一条私密战报一起保存，插件取消任意一项时整批回滚。批量战报的 `flags.linshe.resolutions` 保存逐目标结果，`resolution` 保留首项目以兼容旧消息。提交后逐目标触发 `linsheCombatResolution`。在当前遭遇中展开「行动回放」，按棋子当前坐标重播可见目标的动画，不重掷、不重复触发结算钩子。

**调整抗性。** 角色卡支持火焰、寒霜、雷电和回声。邻舍按原始伤害乘以（1 − 抗性百分比）四舍五入，100% 抵消，负值增加伤害。普通伤害及治疗忽略抗性。示例规则仅适用于邻舍调查员。插件可在 setup 阶段用 `game.system.api.damageTypes.set('moon', { label: '月光', color: '#acd3ff' })` 注册类型。动作保存在角色的 `flags.linshe.actions`，抗性保存在 `system.resistances`。

**技能判定。** 独立调查员的遭遇面板默认使用手动裁定。也可选择行动者的技能、难度与 D20 或 D100，填写效果骰式后点击「伤害」或「治疗」。D20 可选优势和劣势。沿用角色卡的技能算法，失败只保存检定骰，成功再掷效果骰。技能的适用范围由守秘人判断，不额外赋予暴击倍率。点击「未命中」直接记为手动裁定。面板显示最近一次结果，私密消息可展开逐骰查看。技能偏好只在当前窗口为各行动者分别保留。

**临时调整技能。** 在参与者旁点击「效果」，选择技能并输入增减值。持续时间可以按秒、轮或回合计。两人遭遇中的一轮等于两个回合。加成到期自动失效，也可点击「解除」提前停用。修改只影响生效期间的派生值，角色基础技能保留。

**遭遇裁定。** 在独立的「邻舍 · 调查员」世界中放置棋子，点「遭遇 → 开始遭遇」。薄荷色光环标出行动者。用「目标」工具点选棋子，或直接在遭遇面板选择目标。守秘人先判断是否命中，再输入非负整数或骰式，例如 `1d6+1`，点「伤害」或「治疗」。点「未命中」只记结果。结算修改基础生命，治疗不设上限。关联棋子共享角色生命，退场标记单独属于当前参战位。需要分别计血时先改成独立棋子。

基础生命从正值降至零时自动退场，从零恢复至正值时解除。新建的邻舍独立遭遇在切换回合时跳过已退场者，全部退场时需要恢复角色或结束遭遇。守秘人在「消息」中查看私密骰点和生命变化。生命、退场标记和消息保存在同一版本，成功后发起窗口播放动画并触发 `linsheCombatResolution`。剧情牌局及第三方规则系统保留自己的结算逻辑。

**把地图调到夜间。** 守秘人在「场景」里选日光、黄昏、月夜或深夜。暗度滑块拖动时在本机预览，松开后保存。天气可选晴朗、斜雨、飘雪、流萤或薄雾。新建的《回声站》另有局部站台雨幕和每十三秒掠过的列车灯影。已有存档保留原来的布光。

**布光与随身灯。** 选择「光源」后从灯心向外拖出半径，或点地图创建默认大小的灯。点击灯心编辑，拖动灯心移动，右键开关灯。守秘人也可从「场景 → 棋子 → 随身灯」添加或卸下随身灯。亮区和总半径使用地图距离单位。光束朝向为 0° 时向下，90° 向左。开启暗度和关闭暗度上限包含端点。负光源会压暗其他光源。光束朝向沿用棋子旋转角。

**用光线影响探索。** 在「场景 → 配置」同时勾选「按棋子视野显示地图」和「暗处缩短视野」。选中棋子后可用「预览棋子视野」检查效果。深夜无光时保留约 1.2 格近距视野，照亮的区域可见至原有视距。负光源只保留身边半格。墙壁、关门和视野角度仍会阻挡观察。该选项默认关闭，不会改写旧世界的探索方式。视野掩膜只影响画面，不能替代资料访问权限。

**绕开墙壁。** 使用「选择」拖动棋子。按住鼠标，每到一个拐点按一次空格，松开鼠标提交整条路线。Backspace 撤销最后一个拐点，Esc 取消移动。任意一段被墙或关闭的门挡住时，棋子留在原位。

**设置区域。** 守秘人从「绘图 → 触发区域」拖出矩形，在「场景 → 触发区域 → 行为」中修改提示与触发时机。可以在进入、离开、区域内移动、回合或轮次开始与结束时提示棋子操作者。提示内容属于公开场景数据，请把守秘人秘密放在未公开的日志里。

**遮挡天气**　给屋顶、长廊等区域勾选「遮挡天气效果」，区域内会裁去桌面绘制的雨、雪、薄雾和流萤。孔洞可透过天气，重叠处由所有生效的区域共同遮挡。隐藏区域或禁用行为即可解除对应遮挡。此行为按平面轮廓处理，灯光、演出光色、背景图和模块自绘效果独立显示。

独立世界还支持以下两种操作。自动暂停和传送需要守秘人窗口保持打开。

- **暂停。** 点击「暂停」或勾选「玩家棋子进入后暂停桌面」。暂停期间玩家仍可聊天，服务端拒绝玩家移动棋子和操作门。守秘人点击「继续」恢复。
- **传送。** 先画好目标区域，再编辑入口区域，选择目标场景和区域。棋子进入并停在入口内时由守秘人确认。跨场景传送会为所有席位切换场景，只移动触发的那枚棋子。若它正在参与遭遇，请先结束遭遇。剧情牌局的场景切换仍由剧情引擎管理。

**在地图上布置环境音。** 守秘人选「声源」，从发声点向外拖出半径，点「选择音频」上传文件或填入包内路径。半径以场景距离单位计。打开「场景 → 环境音」可以编辑、静音或移除声源。「音乐 → 环境音量」按席位保存，独立于歌单。

在新版《回声站》中选中一枚棋子，打开右侧的门，向广播室移动。收音机每十三秒重复一段声音，靠近后声音变大。守秘人未选中棋子时默认听不到环境音，可在「音乐」中勾选「用鼠标试听地图环境音」，将指针移到广播室。若浏览器限制自动播放，请先在桌面内点击一次。

在「场景 → 环境音 → 编辑」选择完全隔音、隔墙变闷或声音穿透。混响强度、发声方向、角度和生效暗度可以分别设置。隔墙变闷会降低音量并滤去高频。声源在角色右边时偏向右声道。广播室用这种方式提示门后的声音。「广播一次」向同一世界的其他窗口发送一次音效，各窗口按当前场景、听者位置和环境音量计算播放结果。广播不会打断原有环境音。

**为同一模板分开计数。** 从「角色」把同一角色放上地图两次，再在「场景 → 棋子」中把其中一枚改为独立。双击这枚棋子修改生命、物品或效果。未改动的字段跟随角色模板。内置角色卡的「恢复角色模板」清空独立改动，保留独立模式。「重新关联」则同时恢复共享模式。原跑团维护的调查员不提供此切换。

**查看掷骰明细。** 在聊天框输入下列任一命令并在消息下展开「查看骰点」。每条消息持久化计算后的骰式项，重开世界无需重掷。

| 命令 | 结算方式 |
| --- | --- |
| `/r 4d6kh3 # 属性` | 四颗六面骰取最高三颗，备注为「属性」 |
| `/r 5d10r<8x10cs>=8` | 不足 8 的骰重掷一次，10 爆骰，最后统计达到 8 的数量 |
| `/r {2d6+1,1d12}kh` | 对两种骰式分别结算，保留较高结果 |
| `/r 4df` 和 `/r 3dcc0` | 四颗命运骰，或三枚硬币统计反面 |
| `/r 1d20 + floor(@attributes.DEX/10)` | 从选中棋子或绑定角色读取检定数据 |

同一条公式含嵌套骰池时共享 1000 个骰点的上限。递归爆骰或重掷触及上限会报错。用 `minimize` 或 `maximize` 模拟时，递归修饰符仅追加一轮。尚未实现外部实体骰回填和所有系统自定义骰法。

**建立随机表。** 在「资料 → 新建随机表」中每行写一个结果。例如三行分别写 `3 * 雨夜`、`晴`、`6 * 雪`，初始命中概率分别为 30%、10%、60%。用 `@UUID[RollTable.文档编号]` 引用子表。勾选不放回后由守秘人抽取，剩余项数随世界保存，「重置」恢复本表全部结果。宏可以调用 `await game.tables.getName('天气').drawMany(2)`。超额抽取、循环引用或扩展取消消息时，整次抽取会回滚。

## 任务、托管与环境

### 编排任务和分支

独立「邻舍 · 调查员」世界的本地守秘人可以用「绘图 → 触发区域」画出调查地点，再到「遭遇 → 场景任务 → 编排任务」追加、编辑或重排阶段。每张地图维护一条团队任务链。当前阶段用蓝色光柱标出，切到触发区域绘制工具可看见全部范围。区域被移除时，编辑相应阶段重新关联。

1. **设置条件**。选「进入区域」或一项 D100 技能。前者以棋子移动终点为准，角色已站在范围内时可点「确认到达」。后者由守秘人选择区域内的角色调查，或由托管角色抵达时检定。成功时可揭示文字，同时开门、点亮预置光源和切换天气。使用自动预报时请选择「保持」。
2. **指派角色**。每步可为一个关联棋子指定 AI 目标，队友也能完成该阶段。开启顶部托管和该棋子的「AI 自主行动」后，角色可选择前往当前目标，沿可通行路线逐轮接近。只有被指派者会收到当前标题、区域、技能，以及最近已经揭示的选择和线索。请求出错时可在托管栏点「执行本轮行动」。
3. **设置分支**。点阶段旁的「分支」，填写最多 240 字的情境、两到三个互不重复的选项，每项最多 60 字。各项可按顺序继续、跳到本图后续阶段、结束本图任务或前往其他地图。跳转按阶段编号关联，移除目标或重排导致回跳前需先修改分支。清空全部选项可移除分支。一般的「结束本图任务」结束本地任务链，带插画和后日谈的终幕由《夜巡》剧本预置。
4. **接续下一张图**。目的地尚无完成和抵达记录时，可点「要求其他场景分支解锁」。队伍选择跨图后先保存决定，带队抵达才解锁。仅查看或激活地图仍会等待前置剧情。原图还有后续步骤时，沿任务分支返回可继续这些步骤。目的地任务已结束时，会询问是否重开当地任务。等待返回或目的地已移除时，可点「手动接续本图」。

「重置进度」清空本图的阶段完成记录和选择，从第一步重玩，已通过前置要求的地图会保留来路。门、灯、天气和同伴记忆另存。进度存在本地守秘人偏好中。模块可以监听 `linsheQuestStage(scene, record)` 和 `linsheQuestChoice(scene, stageId, choice)`，二者分别在阶段和选择保存成功后通知。阶段回调中的候选分支属于守秘人资料。

每次显示或回看终幕时触发 `linsheQuestEnding(dialog, title)`。夜巡模组用这个钩子为旧存档中的「第八盏灯」和「星河守夜人」分别换上河灯、灯塔插画。与「雾尽天明」的晨曦插画一样，这些画面随模组提供，回看时可直接加载。

### 带队换场

独立世界的守秘人可先结束遭遇，再通过「场景 → 带队换场」勾选关联角色、选择目的地、点「出发」。跨图分支也可在「遭遇 → 场景任务」指定成员。地图底部的快捷按钮会带上原图中未隐藏的关联角色，还可以同时结束当前遭遇。

原图保留棋子，目的地已有的关联角色复用原位置，缺少的棋子从地图中心附近寻找空位，避开已有棋子和墙壁。地图插画上的地形需要守秘人另行标示。**一次出发只保存一个世界版本**，其中包括本次需要结束的遭遇、补齐的棋子、目的地激活和任务抵达。任一必要操作被扩展取消、落点不足或保存失败时，整次换场回滚，可核对后重试。此前单独保存的分支选择仍然有效。

扩展可在 `linshePrePartyTravel(source, destination, selected)` 中同步返回 `false` 取消出发，成功后监听 `linshePartyTravel(source, destination, selected)`。参数 `selected` 是原场景的随队棋子。

### 引航灯和同伴记忆

本机的「夜巡 · AI 同伴演示」是较早的独立存档，月下渡口有东岸石阶、聆听铃声、抵达泊位三个线性步骤。大厅的「开始夜巡」会建立带分支的《夜巡 · 倒流的星河》。

本地邻舍规则世界的主持人可以在「遭遇 → 场景事件」布置引航灯。每个场景一盏，给一个关联角色发放专属灯芯，可分别填写侦查和聆听的发现。打开顶部 AI 托管，让拥有对应技能的角色在灯座三格内行动。墙和关闭的门会阻断互动。首次成功的调查会给本人留下一条线索，只有持有者本人调查成功后才可在之后的回合决定点灯。点灯占用一次行动，消耗该枚灯芯，添加暖色火光，手动薄雾切换为流萤。自动昼夜天气保持原设置。

在「夜巡 · AI 同伴演示」的月下渡口展开「渡口引航灯」，可撤下事件后重新布置。撤下时可以勾选切回薄雾，保留回合、行动手记和角色记忆。事件配置和各自的调查结果保存在主持人本地偏好中，其他席位可以看到场景光源和天气。

本机「夜巡 · AI 同伴演示」已保存守望者和旅人的多轮对话。进入后打开顶部「AI 托管」，在「遭遇」中点「下一位」，轮到托管角色时等其完成行动再继续。点对白旁的「重读」只重放地图气泡。开启状态仅限本次进入世界。想更换角色动机，展开对应角色的托管栏，选择「AI 自主行动」，填写性格和目标后保存。选择「手动操作」可接管角色。

服务端从当前存档读取场景名称、轮次、世界时间、参战者名称、基础生命、相对格数、最近法术落点、近期对白和当前角色自己的性格、关系与记忆。隐藏或退场者不列入候选人。模型可选跟随、避让、护卫、等待，以及条件允许时的任务调查和点灯，返回对白与新记忆。世界版本变化后丢弃旧决定。普通席位不接收 NPC 托管策略、关系和行动记录。

每个角色保留最近 12 条手记，模型读取自己的最近 6 条。亲近度按行动意图单向记录，跟随、护卫加一，避让减一，等待不变。范围为 −5 到 +5，保留最近 40 个关系对象。原地护卫也计分。

关联角色用世界内的角色 ID 延续关系、性格和 AI 托管配置。进入新地图后开始遭遇，打开顶部 AI 开关，首位角色可点「执行本轮行动」。第一次在新地图行动后，「往日足迹」中保存上个场景最后的行动和近期想法。最多保存 16 条，模型读取最近 4 条。记录保存在守秘人的世界偏好中。独立棋子仍使用自己的记录，不随队复制。

邻舍调查员的 AI 每轮可选择侦查或聆听，调用角色原有的普通难度 D100 检定。成功后下一轮可获得其他在场角色上次托管移动的方向或最近三次行动的对白。掷骰结果和行动一起保存，提交成功后才触发 linsheSkillCheck。五版角色暂不调用这两项调查员检定。

独立的邻舍调查员和五版世界中，守秘人在「遭遇」开始后可展开每名角色的「设置 NPC 托管」。除 AI 自主行动外，可以给角色设置固定的跟随、避让或护卫行为。护卫会参考当前场景最近的法术落点。固定行为由本地规则处理，向前切换到该角色时执行，当前角色也可手动触发。每轮最多一次，返回已处理轮次不会重复执行。路径按棋子半径检查墙壁与可见角色，跟随时可跨轮绕墙。移动上限由守秘人按格指定。使用「自动探索」时程序推进回合，平时由守秘人操作。

「场景」支持手动环境、随时间变化光照、随时间变化光照与天气三种模式。默认手动。开启后由世界时间计算环境，凌晨流萤、清晨薄雾、中午放晴、下午按四日周期选择天气。回退时间可恢复相同环境，切回手动则恢复原场景设置。

## 扩展开发

系统和模块在独立的 `allow-scripts` 子帧中执行，通过桌面接口访问本世界。宿主在服务端预编译包内模板，沙箱限制外部网络、弹窗和动态求值。请只启用信任的代码，尤其是使用守秘人席位时。

**侧栏页签**　`ui.sidebar.changeTab(id, 'primary')` 与 `ui.sidebar.activateTab(id)` 会切换并展开侧栏。主页面使用 `actors`、`scenes`、`journal`、`combat`、`chat`、`compendium`、`playlists` 和 `settings`。`items`、`macros`、`tables`、`cards` 会定位到「资料」中的相应分组。用 `ui.sidebar.activeTab` 或 `ui.sidebar.tabGroups.primary` 读取选中项，`ui.sidebar.tabs[id]` 与 `ui[id]` 指向同一个应用对象。各目录共用面板，内容刷新时需从渲染钩子取得当前节点。

```js
Hooks.on('changeSidebarTab', tab => console.log('切换目录', tab.tabName))
Hooks.on('collapseSidebar', (sidebar, collapsed) => console.log('已收起', collapsed))
Hooks.on('renderActorDirectory', (app, panel) => {
  if (!game.user.isGM) return
  const button = document.createElement('button')
  button.textContent = '查看随机表'
  button.onclick = () => ui.sidebar.changeTab('tables', 'primary')
  panel.querySelector('.directory-header')?.append(button)
})
```

使用 `collapse()`、`expand()`、`toggleExpanded()` 或 `toggleExpanded(false)` 控制 `ui.sidebar`，用 `expanded` 读取状态。侧栏折叠与实际页签变更各触发一次对应钩子。当前实现提供主分组和共享面板，自定义分组、独立弹出目录及依赖特定 DOM 结构的模块仍需适配。

**遭遇追踪器**　`renderCombatTracker` 的第三个参数提供当前查看的 `combat`。渲染回调会在没有遭遇时收到空值。以下示例给行动者的先攻值补上悬停说明，其他控件可放入该行的 `.combatant-controls`。读取到的 DOM 仅在当前这次渲染中有效。

```js
Hooks.on('renderCombatTracker', (app, panel, { combat }) => {
  if (!combat?.combatant) return
  const row = panel.querySelector('.combat-tracker .combatant.active')
  if (row?.dataset.combatantId !== combat.combatant.id) return
  const score = row.querySelector('.token-initiative span')
  if (score) score.title = `第 ${combat.round} 轮，${combat.combatant.name} 行动`
})
```

**文档拖放。** 从角色目录、资料库或支持拖动的卡片拖出时，`text/plain` 中携带 `toDragData()` 的文档类型与 UUID。[DragDrop](https://foundryvtt.com/api/v14/classes/foundry.applications.ux.DragDrop.html) 处理 DOM 事件。[ActorSheetV2](https://foundryvtt.com/api/v14/classes/foundry.applications.sheets.ActorSheetV2.html) 触发 `dropActorSheetData`，钩子同步返回 `false` 可取消。通过后按 UUID 解析文档，调用 `_onDropDocument` 和对应的 `_onDropItem` 等方法。系统可以重写这些方法来处理库存。角色卡与物品卡更新时，已打开的关联窗口会刷新。

**目标和聊天卡。** 用 `token.setTarget(true, { releaseOthers: false })` 追加目标，用 `game.user.targets` 读取本窗口的目标集合。选取和取消触发 [targetToken](https://foundryvtt.com/api/v14/functions/hookEvents.targetToken.html)。表单和聊天卡需分别处理。聊天区重建允许的标签，保留部分骰子结果样式、目标编号及按钮类名，供 `renderChatMessageHTML` 绑定事件。内联事件、任意样式与脚本不会保留。快捷栏支持 [Hotbar.toggleDocumentSheet](https://foundryvtt.com/api/v14/classes/foundry.applications.ui.Hotbar.html)。

| 参考实现 | 建议阅读顺序 | 能看到的接口 |
| --- | --- | --- |
| [回合提醒](../games/official/trpg-simulator/web/tabletop/modules/turn-bell/main.js) | [清单](../games/official/trpg-simulator/web/tabletop/modules/turn-bell/module.json) → 初始化 → 回合更新 | Hooks、设置、本地化、ChatMessage、跨窗口去重 |
| [夜巡](../games/official/trpg-simulator/web/tabletop/modules/night-watch/main.js) | [公开冒险文档](../games/official/trpg-simulator/web/tabletop/modules/night-watch/packs/stories.json) → [本地守秘人剧本，含剧透](../games/official/trpg-simulator/server/night-watch.json) → 场景特效和目录 | `canvasReady`、`linsheDrawAtmosphere`、`renderActorDirectory`，按已揭示记录展示来路、线索和检定 |
| [调查员系统](../games/official/trpg-simulator/web/tabletop/systems/linshe/main.js) | [清单](../games/official/trpg-simulator/web/tabletop/systems/linshe/system.json) → Investigator → InvestigatorActor | TypeDataModel、字段、角色子类、先攻和技能检定 |
| [回声站](../games/official/trpg-simulator/web/tabletop/modules/echo-station/main.js) | [冒险文档](../games/official/trpg-simulator/web/tabletop/modules/echo-station/packs/stories.json) → 场景工具 → 调查 → 进度面板 | Adventure、地图、碰撞、旗标、世界时间、DialogV2、目录钩子 |
| [房间提示](../games/official/trpg-simulator/web/tabletop/modules/echo-station/main.js) | StationAtmosphere → init 注册 → [场景中的 regions 和 behaviors](../games/official/trpg-simulator/web/tabletop/modules/echo-station/packs/stories.json) | RegionBehaviorType、TOKEN_MOVE_IN、棋子归属和调查状态 |
| [调查手记](../games/official/trpg-simulator/web/tabletop/modules/echo-station/main.js) | InvestigationLog → [现场线索模板](../games/official/trpg-simulator/web/tabletop/modules/echo-station/sites.hbs) → [调查记录模板](../games/official/trpg-simulator/web/tabletop/modules/echo-station/records.hbs) | ApplicationV2、HandlebarsApplicationMixin、TABS、PARTS、局部刷新和地图定位 |

**自定义区域行为。** 继承 `foundry.data.regionBehaviors.RegionBehaviorType`，在 `defineSchema` 声明字段，在 `static events` 中以 `CONST.REGION_EVENTS` 的值注册处理函数。通过 `init` 将类型写入 `CONFIG.RegionBehavior.dataModels`。场景中的行为用相同的 `type` 引用它，参数放入 `system`。用 `region.tokens` 或 `token.regions` 查询当前归属。穿越窄区域时可能先移入再移出，若只想在最终停留时触发，请像 StationAtmosphere 一样检查 `this.region.tokens.has(token)`。多个窗口都可能收到事件，修改共享状态时应限定执行者。

内置 `suppressWeather` 行为可以直接放入区域的 `behaviors` 数组，每个行为使用独立的 `_id`。例子中的行为在该区域显示并且启用时生效。

```json
{ "_id": "roofWeather00001", "type": "suppressWeather", "name": "遮挡天气效果", "system": {}, "disabled": false }
```

**在选中棋子处播放一次音效。** 场景里的 `AmbientSound` 文档负责持续发声。一次性播放可在扩展的异步函数里调用下面的接口。它只在当前窗口播放，没有听者时返回 `null`。

```js
const token = canvas.tokens.controlled[0]
if (token) {
  await canvas.sounds.playAtPosition('modules/echo-station/receiver.ogg', token.center, 6, {
    volume: 0.4, walls: true, easing: true
  })
}
```

在「虚拟桌面」中导入 ZIP。清单可以在根目录或唯一一层外部文件夹中。系统包提供 `system.json`，新建世界时选择。模块包提供 `module.json`，进入世界后打开「扩展」，勾选并保存，再退出和重新进入。注册的可见设置及设置菜单也在此页。模块及规则系统需要可信来源，启用后代码可读写当前桌面数据。

保存前可预览必需依赖和加载顺序。扩展页会提示清单中的版本不符、缺包、循环依赖或冲突。若某个脚本让世界打不开，在大厅点「管理 → 排错进入」。本次只加载系统和它的必需依赖，保留原模块选择。取消勾选故障模块并保存，返回后正常进入。此入口无法绕过系统本身的错误。

最小示例可由以下两个文件组成。将它们放在同一目录并压缩。启用后，选中棋子并点击「观察」，会在消息面板看到一次投骰。

**module.json**

```json
{
  "id": "watch-check",
  "title": "观察检定",
  "version": "1.0.0",
  "compatibility": { "minimum": "13", "verified": "14" },
  "esmodules": ["main.js"]
}
```

**main.js**

```js
Hooks.on('getSceneControlButtons', controls => {
  controls.tokens.tools.watch = {
    name: 'watch', title: '观察', button: true,
    async onClick() {
      const token = canvas.tokens.controlled[0]
      if (!token?.actor) return ui.notifications.warn('请先选择有角色的棋子')
      const roll = await new Roll('2d20kh1 + 2').evaluate()
      return roll.toMessage({ speaker: ChatMessage.getSpeaker({ token }), flavor: '观察' })
    }
  }
})
```

**宏** 可在「资料」中创建，分为聊天和脚本两类。聊天支持 `/r`、`/gmr`、`/br`、`/sr`、`/w` 和 `/macro`。脚本宏可使用 `actor`、`token`、`character`、`speaker`、`event` 和 `scope`。例如用 `/macro 调查 reason=检票` 调用名为「调查」的脚本宏，参数读作 `scope.reason`。脚本仅在守秘人审阅并同意后运行，授权仅适用于本次打开期间的同一份源码。快捷栏每页 10 格，数字键 1 至 0 执行，右键移出。

## 数据与实现位置

| 位置 | 职责 |
| --- | --- |
| [GamePlayer.vue](../web-ui/src/views/GamePlayer.vue) 与 [app.js](../games/official/trpg-simulator/web/app.js) | 游戏宿主、官方 SDK、选择世界、限定席位、桌面子帧的 MessageChannel |
| [主入口](../games/official/trpg-simulator/web/tabletop/main.js) 与 [包加载器](../games/official/trpg-simulator/web/tabletop/packages.js) | 规则系统先加载，再加载依赖及选中模块。依次触发 init、i18nInit、恢复世界、setup、界面和 ready |
| [文档](../games/official/trpg-simulator/web/tabletop/documents.js) 与 [数据模型](../games/official/trpg-simulator/web/tabletop/models.js) | 世界集合、嵌入对象、UUID、类型字段、效果、遭遇和生命周期钩子 |
| [独立棋子](../games/official/trpg-simulator/web/tabletop/actor-delta.js) | 角色源数据差异、物品与效果增删、模板继承、恢复。独立角色通过棋子 UUID 访问 |
| [骰式](../games/official/trpg-simulator/web/tabletop/dice.js)、[骰式项](../games/official/trpg-simulator/web/tabletop/dice-terms.js)、[随机表](../games/official/trpg-simulator/web/tabletop/roll-tables.js) | 解析与运算、骰池、修饰符、聊天记录、权重和嵌套抽取 |
| [世界状态](../games/official/trpg-simulator/web/tabletop/world.js) 与 [游戏后端](../games/official/trpg-simulator/server/index.mjs) | 串行保存、版本冲突回滚、最近操作去重、服务端事件同步、剧情公开数据映射 |
| [席位](../agent-core/src/games/tabletopSeats.js) | 过滤玩家可见文档，合并棋子位置、门、手牌显示、玩家偏好和消息，跟踪在线窗口 |
| [地图](../games/official/trpg-simulator/web/tabletop/canvas.js)、[网格](../games/official/trpg-simulator/web/tabletop/grid.js)、[视野](../games/official/trpg-simulator/web/tabletop/vision.js) | Canvas 2D 地图、PIXI 7.4.3 扩展图层、方格和六边形、墙门、视野多边形及探索记录 |
| [光照](../games/official/trpg-simulator/web/tabletop/lighting.js)、[天气](../games/official/trpg-simulator/web/tabletop/weather.js) | 场景灯与随身灯、墙门遮光、昼夜、亮暗区域查询、粒子与模块氛围绘制 |
| [区域与行为](../games/official/trpg-simulator/web/tabletop/regions.js) 和 [几何运算](../games/official/trpg-simulator/web/tabletop/region-geometry.js) | 旋转矩形与椭圆、多边形、孔洞、高度范围、路径交点、行为与场景生命周期、移动和遭遇事件 |
| [环境音图层](../games/official/trpg-simulator/web/tabletop/sounds.js)、[空间音频](../games/official/trpg-simulator/web/tabletop/spatial-audio.js) 和 [回声站收音机](../games/official/trpg-simulator/web/tabletop/modules/echo-station/receiver.ogg) | 听者位置、距离与方向、遮挡滤波、混响、鼠标试听与跨窗口音效 |
| [应用](../games/official/trpg-simulator/web/tabletop/applications.js) 与 [媒体](../games/official/trpg-simulator/web/tabletop/media.js) | ApplicationV2、DialogV2、部分旧版表单与文档卡、Handlebars、FilePicker、音频 |
| [侧栏](../games/official/trpg-simulator/web/tabletop/sidebar.js) 与 [面板](../games/official/trpg-simulator/web/tabletop/interface.js) | 页签、目录渲染钩子、收起与展开、地图和角色操作入口 |
| [任务](../games/official/trpg-simulator/web/tabletop/quests.js)、[分支](../games/official/trpg-simulator/web/tabletop/quest-graph.mjs)、[换场](../games/official/trpg-simulator/web/tabletop/party-travel.js) | 触发调查、分支跳转、前置要求和跨图接续 |
| [托管](../games/official/trpg-simulator/web/tabletop/npc-turn.js)、[记忆](../games/official/trpg-simulator/web/tabletop/npc-memory.js)、[绘制此刻](../games/official/trpg-simulator/web/world-illustration.js) | 决策请求、回合执行、角色记忆与手动插画 |
| [安装与资料包](../agent-core/src/games/tabletopPackages.js) 与 [内容归档](../agent-core/src/games/tabletopArchives.js) | ZIP 检查、清单发现、JSON、NeDB 和 LevelDB 读取、素材路径重写 |

内置包位于 `games/official/trpg-simulator/web/tabletop/{systems,modules}`。本机安装的包位于 `agent-core/data/tabletop/{systems,modules}`，不会随源代码提交。世界存入 SQLite 的 `game_sessions`。独立世界的版本为 `tabletop-v1`，剧情牌局沿用版本 4，桌面数据保存在 `state.tabletop`。世界素材存于 `agent-core/data/game/trpg-simulator/<sessionId>/assets/`。

## 迁移与边界

在大厅点某个独立世界的「管理」，按用途选一种 ZIP。两者都含角色、场景、日志、物品、随机表、牌堆、遭遇、宏、歌单、文件夹和本世界 `assets/` 目录里的素材，**包括未公开日志和其他守秘人资料**。

| 入口 | 适用目的 | 任务与私密记录 |
| --- | --- | --- |
| 导出邻舍内容包 | 复用地图和文档 | 剔除棋子上的 NPC 行动记录与参战位托管策略，省去聊天、守秘人偏好和探索记录。场景上已经点亮的灯和打开的门仍随文档导出 |
| 备份守秘人进度 | 在副本中续玩或尝试其他分支 | 额外保存任务编排与进度、未揭示剧情、引航灯、托管策略与记忆、案件档案和底稿、聊天记录、世界时间、暂停状态和本地守秘人探索记录 |

恢复时先安装规则系统，再从「虚拟桌面 → 导入世界、规则系统或模块 · ZIP」导入。每次导入新建副本，使用新的守秘人席位。内置的 `echo-station`、`night-watch` 和 `turn-bell` 可随邻舍包恢复启用状态。玩家席位及授权、第三方扩展文件和自定义设置需要在副本中重新配置。夜巡的完整任务和同伴信息依赖守秘人备份，单独导入冒险文档只得到公开素材和文档。

外部世界 ZIP 需含 `world.json` 及 `data/`。可读取各集合的 JSON 数组、旧式逐行 NeDB 文件，以及含 CURRENT 的 LevelDB 目录。后者复制到临时目录读取。导入外部世界时保留内容集合，略过原用户、聊天和设置。脚本宏需另行授权。跨版本数据迁移、内联 HTML 素材路径和特殊扩展字段仍需人工核对。

桌面安装接口接收的规则系统、模块和世界 ZIP 上限为压缩后 128 MiB、解压后 192 MiB。邻舍内容包与守秘人备份**导出**上限为压缩后 50 MiB、未压缩合计 100 MiB。单个文件最多 20 MiB，每包最多 5000 项。单次上传素材允许 32 MiB，若计划导出，请将各素材控制在 20 MiB 内。存档本身上限为 32 MiB，当前使用整体快照，超大地图与高频协作需要进一步测试。

## 兼容性记录

### 扩展图层与动画

「扩展」顶部显示当前渲染器。在「PIXI 扩展图层」中可选自动、优先 WebGL 或 Canvas 2D。偏好按世界和席位保存，重新进入后生效。自动模式优先使用硬件加速，初始化失败时回退到 Canvas 2D。排错模式固定使用 Canvas 2D。

地图、灯光、棋子和战雾由 Canvas 2D 合成。启用 WebGL 后，`canvas.app.view` 只包含上方的透明扩展图层。模块可在 `canvas.effects` 中添加精灵和自定义 `PIXI.Filter`。这些对象使用地图坐标，具名图层由 `CONFIG.Canvas.layers` 注册，换图后重新创建。模块自己添加的对象需要在动画结束或 `canvasTearDown` 时移除。需要遮挡的内容应画在下方的 `linsheDrawAtmosphere` 中，扩展图层上的提示须自行检查可见性。

《夜巡》在完成调查并停稳后，使用 `linsheQuestPulse(scene, stageId, center)` 将通常的金色波纹换成碎星光环。钩子返回 `false` 表示接管本次波纹。开启棋子视野预览时停止光环。Chrome 的 Radeon 610M 实测了着色器、侧栏缩放和跨图清理，禁用 WebGL 后也能以 Canvas 2D 进入桌面并播放动画。[夜巡示例](../games/official/trpg-simulator/web/tabletop/modules/night-watch/main.js)

以下脚本宏在当前视窗中心画一圈渐隐的光。`animate` 支持数字、RGB 颜色、缓动、延迟启动和每帧回调。动画完成时返回 `true`，同名替换、手动终止或切换场景时返回 `false`。系统开启减少动态效果时直接写入终值。[本地实现](../games/official/trpg-simulator/web/tabletop/animation.js) · [CanvasAnimation 接口](https://foundryvtt.com/api/v14/classes/foundry.canvas.animation.CanvasAnimation.html)

```js
const { CanvasAnimation } = foundry.canvas.animation;
const { x, y } = canvas.scenePosition;
const ring = new PIXI.Graphics().lineStyle(3, 0x88efff).drawCircle(0, 0, 60);
ring.position.set(x, y);
canvas.effects.addChild(ring);
try {
  await CanvasAnimation.animate([{ parent: ring, attribute: 'alpha', to: 0 }], {
    name: 'example.ripple', duration: 900, easing: 'easeInOutCosine'
  });
} finally {
  ring.destroy();
}
```

### 单次特效时间线

脚本宏可以在同一条时间线上叠加粒子、飘字和镜头震动。下面的示例把落点和文字留到播放时再传入，重复使用时用 `clone()` 创建实例。`position` 接受绝对毫秒、相对偏移和前面组件的起点标签。省略时从已有片段的最晚结束时间开始。[本地实现](../games/official/trpg-simulator/web/tabletop/vfx.js) · [VFXEffect 接口](https://foundryvtt.com/api/v14/classes/foundry.canvas.vfx.VFXEffect.html)

```js
const { VFXEffect } = foundry.canvas.vfx;
const point = canvas.tokens.controlled[0]?.document.getCenterPoint() ?? canvas.scenePosition;
const echo = new VFXEffect({
  name: 'example.echo',
  components: {
    sparks: {
      type: 'particleGenerator', area: { reference: 'burst' }, count: 90, initial: 1,
      lifetime: { min: 350, max: 800 }, scale: { min: .08, max: .24 },
      velocity: { speed: 46 }, fade: { out: 350 },
      config: { onSpawn(particle) { particle.tint = 0xffd98d; } }
    },
    ring: { type: 'shake', target: 'stage', duration: 180, maxDisplacement: 3 },
    clue: { type: 'scrollingText', origin: { reference: 'point' }, content: { reference: 'text' }, duration: 1200 }
  },
  timeline: [
    { component: 'sparks', position: 0 },
    { component: 'ring', position: 0 },
    { component: 'clue', position: 'sparks+=150' }
  ]
});
await echo.play({ burst: { ...point, radius: 26 }, point, text: '听见回声' });
```

`play()` 正常结束或调用 `stop()` 时返回 `true`，取消、切图、隐藏页面、落点失去视野或开启减少动态效果时返回 `false`。特效按地图坐标定位，镜头震动只移动渲染表面。这里只支持点状或圆形单次粒子、舞台震动和飘字。粒子默认使用白色精灵，可用 `onSpawn` 设置色调和已有纹理。任意路径的纹理加载、持续粒子发射和完整的墙体裁剪仍有兼容限制。每条时间线最长 60 秒、最多 64 个片段，WebGL 与 Canvas 2D 分别限制为 1,200 和 384 个粒子。

### 光照和镜头

接口参照 [AmbientLight](https://foundryvtt.com/api/v14/classes/foundry.canvas.placeables.AmbientLight.html)、[EffectsCanvasGroup](https://foundryvtt.com/api/v14/classes/foundry.canvas.groups.EffectsCanvasGroup.html) 和 [LightingLayer](https://foundryvtt.com/api/v14/classes/foundry.canvas.layers.LightingLayer.html)。以下是邻舍桌面上的用法。

```js
const scene = canvas.scene;
const [lamp] = await scene.createEmbeddedDocuments('AmbientLight', [{
  x: 400, y: 400, rotation: 270, walls: true,
  config: { bright: 2, dim: 6, angle: 100, color: '#ffb85c',
    animation: { type: 'torch', speed: 3 }, darkness: { min: 0.4, max: 1 } }
}]);
await canvas.effects.animateDarkness(0.8, 900);
await scene.update({ 'environment.darknessLevel': 0.8 });
await canvas.animatePan({ x: lamp.x, y: lamp.y, scale: 1, duration: 550 });
const lit = canvas.effects.testInsideLight({ x: 450, y: 400 });
```

动画只改变当前窗口，持久化由 Scene 更新负责。通过 `canvas.lighting`、`canvas.effects.lightSources`、`darknessSources`、`visionSources` 和 `lightingRefresh` 检查光源。光源命中和负光源命中分别查询。邻舍扩展 `canvas.focusPoint(point, options)` 支持定位波纹。设置场景标志 `linshe.animateBackdrop` 后，模块可监听 `linsheDrawAtmosphere(ctx, scene, seconds)`，在迷雾和标注下方绘制。时间为 null 时应绘制静止画面。该钩子每帧运行，避免向存档写入数据。

目前以 Canvas 2D 实现平面遮光、颜色叠加和渐变。依赖原生 WebGL 着色器、完整检测模式、多楼层光传播或自定义光源类的包需要另行验证。天气动画与镜头按各窗口本地时间渲染。

点击「光源」后点灯心，或在「场景」中编辑棋子的随身灯。预览按总半径缩放，可调光色、夹角、朝向、速度、强度和反向播放。预览省略墙壁和暗度开关，点击保存后在场景中检查遮挡。常亮使用空字符串，动画类型可从 `CONFIG.Canvas.lightAnimations` 查看。以下名称由邻舍用 Canvas 2D 绘制。[光效绘制](../games/official/trpg-simulator/web/tabletop/radiance.js)

| 光效 | `config.animation.type` | 光效 | `config.animation.type` |
| --- | --- | --- | --- |
| 烛火 | `torch` | 脉动 | `pulse` |
| 星芒 | `sunburst` | 旋涡 | `vortex` |
| 涟漪 | `wave` | 幽光 | `ghost` |
| 星尘 | `starlight` | 六角穹顶 | `hexa` |

在邻舍独立世界的「遭遇」面板选择伤害类型并结算。雷电、火焰、寒霜与回声使用不同的轨迹或落点图案。开启视野限制时隐藏来源轨迹。系统开启减少动态效果时，保留静态光照和数值提示，停止轨迹、旋转和飘字位移。特效不改变可见区域和掷骰结果。

### 章节与动态背景

邻舍扩展字段 `flags.linshe.transition` 的 0、1、2 分别表示淡入、章节标题和直接切换。`flags.linshe.caption` 是公开副标题。模块可以调用 `await canvas.playTransition(canvas.scene, { mode: 1 })` 在本窗口重播标题，正常结束返回 true，取消或跳过返回 false。可监听 `linsheSceneTransitionStart(scene, mode)` 和 `linsheSceneTransitionEnd(scene, completed)`。过场不会延迟场景激活或数据库写入。

场景启用 `flags.linshe.animateBackdrop` 后，`linsheDrawBackdrop(ctx, scene, seconds)` 在背景图之后、贴图与灯光之前绘制。与光照后的 `linsheDrawAtmosphere` 一样，使用地图坐标，时间为 null 时应绘制静态版本。参考 [第十三站台](../games/official/trpg-simulator/web/tabletop/modules/echo-station/coast.js)。站台画面依赖内置回声站模块，禁用后仍可从「场景」中激活候车厅。

### 模块飘字

参照 [InterfaceCanvasGroup](https://foundryvtt.com/api/v14/classes/foundry.canvas.groups.InterfaceCanvasGroup.html) 和 [TEXT_ANCHOR_POINTS](https://foundryvtt.com/api/v14/variables/CONST.TEXT_ANCHOR_POINTS.html)。以下代码可用作脚本宏。先选中一枚棋子。

```js
const piece = canvas.tokens.controlled[0];
if (piece?.visible) {
  await canvas.interface.createScrollingText(piece.center, '发现线索', {
    anchor: CONST.TEXT_ANCHOR_POINTS.BOTTOM, direction: CONST.TEXT_ANCHOR_POINTS.TOP,
    duration: 1800, distance: 64, jitter: 0.1,
    textStyle: { fill: '#92ffda', fontSize: 20 }
  });
}
```

坐标使用地图像素，文字大小和位移使用屏幕像素。仅在当前窗口显示，返回的 Promise 在动画结束、原点离开可见区域或切换场景时完成。调用方负责检查角色和消息的可见权限。《回声站》售票窗和广播室的调查会调用此接口。

### 第三方包

目标接口参照 [Foundry v14 API](https://foundryvtt.com/api/v14/)、[宏说明](https://foundryvtt.com/article/macros/) 和 [回合事件](https://foundryvtt.com/api/v14/functions/hookEvents.combatTurn.html)。运行时的版本号用于扩展的版本判断。下列结果只覆盖表中实测的具体操作。

| 包 | 本机验证结果 |
| --- | --- |
| CoC7 9.2 | 原版系统启动，9 个资料库共读取 193 条顶层文档。实测空白世界更新、手动建卡、示例导入、属性保存、自定义百分骰、1920 年代调查员向导和英文 NPC 文本导入。重进世界后示例角色保留 45 个内嵌条目，新建调查员保留 43 个。守秘人席位实测双人属性对抗、同一人双属性合并（全部）、普通属性检定追加奖励骰及重读结果。JSON 导入、其他席位的交互和部分聊天动作尚未验证 |
| [Boilerplate](https://github.com/asacolips-projects/boilerplate) 2.0.0 | 原版角色类、旧版 Handlebars 卡、力量 10 改至 16、修正值 +3、技能骰及系统先攻公式。外部字体会被拦截 |
| [Cairn](https://github.com/yochaigal/Cairn-FoundryVTT/releases/tag/0.28) 0.28 | 原版包启动，13 个资料库读取 674 条顶层文档，含 205 个怪物。实测随机建角、NPC 开卡、角色卡和物品卡编辑、跨角色拖放与堆叠、属性检定、命运骰、目标结算、后续豁免、角色快捷宏及双窗口授权。条目数只说明成功读取，未逐条验证内容 |
| [Dice Tray](https://github.com/mclemente/fvtt-dice-tray) 4.0.7 | 原版工具栏渲染、点击 D20、写入消息、修改设置并保存 |
| [socketlib](https://github.com/manuelVo/foundryvtt-socketlib) 1.1.4 | 同一窗口调用及本机玩家窗口向守秘人窗口发起 executeAsGM，调用者身份和返回值一致 |
| [libWrapper](https://github.com/ruipin/fvtt-lib-wrapper) 1.13.5.1 | 原版运行时依赖动态求值。邻舍提供方法包装适配，实测 register、调用原方法、unregister |

系统包支持字符串和 `{ "src": "styles/main.css" }` 两类样式声明。包内 CSS 的 `/systems/` 和 `/modules/` 路径按桌面资源根目录解析。清单指向 `.db` 时，优先读取该路径的 LevelDB 目录或 NeDB 文件，路径缺失时再尝试去掉后缀的 LevelDB 目录。笔记可查看格式化内容、编辑 HTML 源文和预览，暂未提供完整 ProseMirror 工具栏。地图目标角标目前只在本窗口显示。

新增接口可对照 [TokenDocument](https://foundryvtt.com/api/v14/classes/foundry.documents.TokenDocument.html)、[ActorDelta](https://foundryvtt.com/api/v14/classes/foundry.documents.ActorDelta.html)、[掷骰修饰符](https://foundryvtt.com/article/dice-modifiers/)、[高级骰式](https://foundryvtt.com/article/dice-advanced/)、[RollTable](https://foundryvtt.com/api/v14/classes/foundry.documents.RollTable.html) 和 [ApplicationV2](https://foundryvtt.com/api/v14/classes/foundry.applications.api.ApplicationV2.html)。独立棋子的内部差异记录采用邻舍格式，外部世界的自定义差异字段和嵌套集合删除标记需要逐包验证。

区域与移动接口可对照 [区域事件](https://foundryvtt.com/api/v14/variables/CONST.REGION_EVENTS.html)、[RegionBehaviorType](https://foundryvtt.com/api/v14/classes/foundry.data.regionBehaviors.RegionBehaviorType.html)、[moveToken](https://foundryvtt.com/api/v14/functions/hookEvents.moveToken.html) 和 [pauseGame](https://foundryvtt.com/api/v14/functions/hookEvents.pauseGame.html)。当前按棋子中心和高度沿各段直线计算穿越，未实现完整体积与多楼层判定。远端窗口若合并收到多个版本，可能漏掉中间事件。`linshe.notify` 和 `linshe.portal` 是邻舍扩展类型。导入世界不会自动执行区域脚本。

环境音参照 [AmbientSoundData](https://foundryvtt.com/api/v14/interfaces/foundry.documents.types.AmbientSoundData.html)、[SoundsLayer](https://foundryvtt.com/api/v14/classes/foundry.canvas.layers.SoundsLayer.html) 和 [位置音效选项](https://foundryvtt.com/api/v14/interfaces/foundry.PositionalSoundPlaybackOptions.html)。多个听者取最大音量。支持 `getListenerPositions`、`previewSound`、`refresh`、`stopAll`、本地 `playAtPosition` 及守秘人的 `emitAtPosition(src, origin, radius, options)`。后者使用已有系统频道，限当前世界素材和本地包音频，接收端检查发起席位和场景。一次性音效按触发时位置播放，循环环境音持续跟随。启用 `walls: false` 与 `muffledEffect: { type: 'lowpass', intensity: 6 }` 可模拟隔墙衰减。方向外侧保留 12% 音量。Web Audio 提供立体声、低通和卷积混响，不支持任意第三方音频处理器。

仍需逐包验证大型规则系统、更多 VFX 组件、依赖完整 PIXI 场景层级或特定 DOM 的模块、其他内置区域行为和系统自定义骰式。跨窗口底层使用宿主事件流，扩展可用 `game.socket` 的模块和系统消息接口。没有实现原服务器的完整 Socket.IO 协议。
