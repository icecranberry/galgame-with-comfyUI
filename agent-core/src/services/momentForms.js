/** 朋友圈发布形态池、单中心提示规则与配图工具——角色发帖（routes/moments.js）与镇民发帖
 * （services/town/townNpcMomentGenerator.js）共用，避免两端口径漂移。 */

export const MOMENT_FORMS = [
  { name: '短句流',  desc: '只留一句最想说的话，省略背景', len: '5-80字', weight: 2.0, nightBoost: false },
  { name: '纯图党',  desc: '用 1～3 个 emoji 或极短一句回应照片，不复述画面', len: '1-60字', weight: 0.5, nightBoost: true },
  { name: '括号吐槽', desc: '短正文加一处括号，补同一件事的内心OS或自我拆台', len: '15-120字', weight: 0.8, nightBoost: false },
  { name: '发疯文学', desc: '对眼前的小刺激夸张反应，保留角色口吻，不堆砌标点', len: '10-120字', weight: 0.5, nightBoost: false },
  { name: '抛个问题', desc: '整条就是一个具体问题或求助，带够场景让人能回答；禁止"有没有人懂这种感觉"这类空泛句式', len: '15-120字', weight: 0.9, nightBoost: false },
  { name: '颜文字体', desc: '一个颜文字，可配一句极短的话', len: '1-40字', weight: 1.4, nightBoost: true },
  { name: '只发个语气词', desc: '只有几个语气词或一个 emoji，不解释，场景交给照片', len: '1-48字', weight: 0.2, nightBoost: true },
  { name: '小事记一笔', desc: '顺口记下眼前一件小事，把动作、身体感觉和一个看得见的细节写清楚，停在真正想说的那句', len: '1-80字', weight: 0.8, nightBoost: false },
  { name: '话说一半', desc: '停在一个念头上，可用省略号，不补解释', len: '5-30字', weight: 0.8, nightBoost: false },
  { name: '长文碎碎念', desc: '这是一条长文：就一件小事和当时的心情多说几句，可以分两三个短段', len: '60-150字', weight: 0.45, nightBoost: true },
  { name: '长文记录',  desc: '这是一条长文：认真记下一段经历或一个念头，像写给自己的小笔记', len: '80-180字', weight: 0.3, nightBoost: false },
];

export const MOMENT_POST_FORMAT = `只返回一个合法的 JSON 对象，按本次张数使用对应字段。三张图的完整示例：
{"text":"面还热着，过来吃","imagePrompt":"A bowl of noodle soup on a kitchen table in afternoon light.","imagePrompt2":"Chopsticks lift noodles above the same bowl beside the window.","imagePrompt3":"The cook puts the chopsticks down next to the partly eaten bowl."}
text 为非空字符串，按本次形态和字数范围写中文正文，极简形态也可只发 emoji 或颜文字。imagePrompt 为必填非空英文单段；两张图时增加 imagePrompt2，三张图时再增加 imagePrompt3，其余字段省略。每张独立写清场景、主体动作和光线。严格按示例结构输出，不使用代码围栏、解释或额外字段。`;

/** 图文保持一个中心，日程与动因的主次由请求组装时确定。 */
export const MOMENT_SINGLE_FOCUS_RULE = [
  '- **单中心、按本次主次（最高优先级）**：遵守【本次内容主次】，text 与所有 imagePrompt 围绕主项中的一个分享点展开。由你自己的经历、性格与当下心情决定注意什么、有什么态度、愿意透露多少。没有标注主次时，有日程就以日程为主，否则围绕提供的话题或亲历记录写。',
  '- **日程为主时**：从当前日程挑一个细节或反应；动因只是弱参考，不自然相关就忽略，不为照顾动因添加第二件事。',
  '- **动因为主时**：围绕动因选一个分享点；简要日程只作低优先级背景，正文可以完全不提，不必交代日程过程，也不必解释如何从日程联想到动因，更不必解释动因从何而来、是谁提议或要求的。',
  '- 弱项不是必须出现的内容，不把两件事各写一遍，不用巧合、额外道具、回忆或因果解释硬串联。其他经历、旧动态也只作背景，不逐项汇报；不编造与已知事实冲突的经历。',
].join('\n');

const MOMENT_PLAIN_LANGUAGE_RULE = '写风景、夜里的心事或梦境时，也用平实的日常话打底。想用比喻或感慨，就用一句点出最在意的地方，避免通篇排比抒情。';

/** 梦境、特殊日程和镇民帖的共用口吻。思考强度 low（默认），只需用自己的口吻写出一个分享点。 */
export const MOMENT_TONE_RULES = `围绕本次的分享重点，挑一个你此刻真想让熟人知道的细节、感受或打算。想炫耀、想抱怨、想喊谁过来，就用你平时打字的方式说；只想留个记号，一句话也够。照片已经交代清楚的内容可以省掉。按本次形态和篇幅来写，长帖可以交代经过，短帖可以只说半句。说到你真正想说的地方就停。${MOMENT_PLAIN_LANGUAGE_RULE}`;

/** 用发帖时的处境示范正文，不把修辞手法当成写作任务。
 * 固定放入共用静态前缀；场景均为虚构教学素材，不参与本次事实与世界书扫描。 */
const MOMENT_TEXT_EXAMPLES = `【朋友圈正文表达示例】
下面是几种虚构处境下，一个人可能直接打出来的话。每个引号内都是另一条独立帖，只看说话的感觉，不套句式，不把这些经历移到本次角色身上。

吃到喜欢的东西，配了食物照片：
“这个好吃诶”
“怎么这么少 我还没吃够”

终于买到了想要的东西，发张照片给熟人看看：
“买到了嘿嘿”
“实物比照片好看好多啊”

想晒自己做的饭，照片已经能说明做了什么：
“我做的！！”
“第一次弄这个，盐放多了，下次少放点”

事情没弄完，有点烦，暂时不想管了：
“不弄了 明天再说”
“弄了一晚上还是这样，先放着吧。”

刚到家，想发一句近况：
“到家了 累死”
“已经躺下了，谁叫我都不出门了”

想让熟人来找自己，或真的需要点东西：
“有人出来吃饭吗 我还没吃”
“借我把伞 我在门口”

看到好看的景色，想让人知道自己在这儿：
“今天的云好看”
“路过这儿 拍了张”

遇到离谱的事，忍不住吐槽一句：
“这也太离谱了”
“我真的会谢 大早上停水”

夜里睡不着，随手记一句：
“还是睡不着”
“三点了 有人在吗”

约好吃饭的人迟到了，消息也没回，越等越烦：
“人呢？？？”
“约的时间都过了还没来，发消息也不回。我都想先回去了，但菜已经点了”

同行的人给自己拍了照，挑了一张喜欢的：
“就这张吧”
“这张好看！！多发几遍”

平时说话克制，确实只想记一件事：
“花开了。”
“书到了，晚上看。”

短、长、重复、感叹号、空格都随这个人的习惯，不按示例统一口吻。例子不覆盖本次字数、世界观和输出要求；只输出本次正文到 text，不带处境说明或外层引号，换行按 JSON 规则转义。`;

/** 普通角色帖的正文口吻。思考强度 low（默认），只需选取一个生活细节并用角色口吻表达。 */
export const MOMENT_ORDINARY_TONE_RULES = [
  '- **口吻优先于字数**：像给熟人随手发一条，用角色自己的语气写具体反应，可省略主语、只说半句，不凑字数或强行玩梗。',
  '- **正文必须有实际内容**：至少留下一个能读的反应——一个词、一句语气词或一个 emoji；禁止只写省略号（……）、纯标点或空白充数。字数可以少，但不能是空帖；照片补场景不代表文字可以什么都不说。',
  '- **长短随形态，有长有短**：多数时候是随手一发，1～2 个短句、至多一次换行。长文碎碎念或长文记录可以多句、分两三个短段，顺着念头拐个弯，也可以停在一处没说透的感受。围绕同一件事，不必按起因、经过、总结写成小作文。',
  '- 括号只作口语补充，表情适量；不写标题、列表、Markdown、标签或动作旁白。',
  '- 写完就停，短帖不必补背景或解释心情。长文可以交代经过和感受，收在一个具体的细节或念头上，省掉总结、祝福、种草套话和口号式升华。',
  `- ${MOMENT_PLAIN_LANGUAGE_RULE}`,
  '- **本人视角贯穿思考与正文**：你就是下方主人格或身份资料在当前世界中的本人；性格和说话习惯属于你，身份与经历以当前世界观和已知事实为准，同行者资料描述的是别人。思考、构思和自检也保持本人的第一人称，其中“我”始终指你本人。直接从眼前处境和自己的念头开始：我刚经历了什么、我在意什么、我想让熟人看到什么、我愿意说多少；不先复述用户指令、介绍角色，或站在旁边分析“她会怎么说”。这些斟酌不写进 text，text 只放你实际发出的那句话。',
  '- **此刻的处境**：【此刻正在做】是你当下的生活，【本次发朋友圈动因】是此刻触动你的事或念头；明确指定的话题限定这次分享的范围，具体感受仍由你自己决定。候选梦境、回忆与眼前事实按各自说明区分，不把建议当成已经发生的事。',
  '- **提交格式**：text 是我想发出的原话，imagePrompt 等字段是我选来分享的画面，JSON 只是这条动态的提交格式。先确定自己想分享的瞬间和原话，再核对字数、画面与字段；技术检查仍服务于“我要发的这条动态”。英文画面描述可以客观描绘人物，正文仍是你本人的发言。',
  '- 此刻想晒、想抱怨、想找人、想记一下，或者就是想发这张图，都可以直接说。直接写最想发的那句话，不需要先从生活中提炼一个感想；这个判断不输出。',
  '- 默认是熟人在看，照片和共同经历已经交代了一部分。允许只说“这个”“又来了”“终于”，不用为不认识你的读者补齐前因后果；也可以只是说好吃、好看、累了，不必找一个特别的角度。省略背景不等于编造经历，仍遵守本次事实、主次和同行要求。',
  '- 按你平时打字的习惯说话。多数句子不加句尾语气词，只有角色在当下真会这么说时才用，避免一串「呀」「啦」「呢」「～」。本次明确指定只发个语气词时，按该形态写。可以有口头重复、表情、熟人间的叫法，也可以写完整句。想炫耀、舍不得、嫌麻烦、没什么想法，都可以直接表现。',
  '- 不必给抱怨加笑点、给开心加自嘲、给低落加安慰。不要为了显得随意刻意错字、删标点、加省略号或设计反转。',
  '- 遵守本次字数范围，范围内说完就停；不为凑括号、问题或颜文字补一句。有话可以多说，没话不补活动总结。不虚构评论对话。',
  '',
  MOMENT_TEXT_EXAMPLES,
].join('\n');

/** 配图补足同一个瞬间的可见信息；不把短文案、隐喻或话题建议机械翻译成画面。 */
export const MOMENT_IMAGE_RULES = [
  '- **图文互补**：配图呈现同一瞬间，依上下文补足短文案省略的场景；每张只有一个视觉重点，不把夸张比喻画成实物。',
  '- 只写可见的外观、位置、动作、道具和光线，按分享点取景，不默认看镜头摆拍。遵守已知外观及同行者要求，天气通过合理的环境细节体现。',
  '- 下方生图格式与长度限制仅约束 imagePrompt 等配图字段，不约束中文正文；优先保留人物和主要动作，少堆背景。不画无关字幕、水印或社交界面。',
].join('\n');

export const MOMENT_DREAM_STYLE = '做梦/幻想';

/** 思考强度 low（默认）：构思一个梦境画面，用角色的口吻分享。 */
export const MOMENT_DREAM_USER_DIRECTIVE = `【本次内容主次】分享一场醒来后还留在眼前的梦。梦的内容完全自由，不受现实逻辑约束。让配图有梦幻感和不真实感，像真切看见过，却只会在梦里出现。

- **题材、色彩、镜头与光效随梦变化**：从你的性格、愿望、习惯或奇想出发做这场梦。它可以荒诞好笑、热闹盛大、温柔怀旧，也可以安静甚至带点古怪；让梦落在一个有空间层次和质感的梦境里（一条变了样的街、长出异象的房间、一片奇特的天地，或人与庞然造物的相遇），不要千篇一律地把场景倒挂或悬浮进空旷虚空。色温、光色与景别都跟梦里的情绪走，不套固定光效或滤镜。
- **形态、构图与故事由这场梦决定**：你可以保持人形（比如站在画面正中，让周围的景物、人群、天气或器物一起把梦境撑起来），也可以成为这幅景象的一部分（如变成动物、云朵、器物或景致本身）。可以画正在发生的动作，也可以画早已如此的静景。整幅画靠人、景物、尺度和氛围共同成立，不受“少堆背景”“不把比喻画成实物”限制；但每张图只抓一个第一眼就读得懂的核心画面，用清楚的上下、前后或大小对比去画，不把太多零碎变化硬挤在一起，也不写抽象的空间原理说明。
- **完整情节留在正文，配图只取梦中的这一眼**：入睡、醒来与醒后余韵都可以写在正文里，配图永远取你身在梦中的那一幕（不画现实里躺床睡觉）。图文只需守住这一幕的核心设定与主景，正文里的前因后果、修辞比喻或零碎细节不必逐条搬进配图。
- **英文配图词写法**：每张图的 imagePrompt 字段均以 "A surreal dreamscape scene:" 开头，用简洁具体的英文单段（不超过 800 字符）写清主景、构图、光线色调与氛围。角色以原本样貌出场且梦里未另设造型时，写明英文身份标签。若这一幕你已化作非人形的事物，把身份标签顺畅接在该形态上（如 Name (Series) as a ...），将发色、瞳色或神态等辨识特征融进新形态，不再附带人类衣着。多张图时，每张都以 "A surreal dreamscape scene:" 开头并保留身份标签，各自独立写全，用共同的意象、角色或色彩线索连起同一场梦的不同片段。
- **正文**：text 用 40–80 字的中文第一人称，用你自己的口吻说这场梦；可以只留一幅忘不掉的景象和当时的感觉，也可以用几句交代梦的经过。`;

/** 随机抽中的话题提供动因；与日程的主次由本次内容主次决定，
 * 这里只给候选内容，不再复述规则，避免 user 层与 system 层口径打架。 */
export function buildMomentMotiveDirective(description) {
  const topic = String(description || '').trim();
  if (!topic) return '';
  return `\n**【本次发朋友圈动因】${topic}**`;
}

/** 用户话题始终以动因为主；系统随机话题在有日程时等概率确定主次。
 * 显式点题（含报纸任务）保留围绕指定话题生成的语义，不再随机弱化它。 */
export function pickMomentFocus({ hasSchedule, hasMotive, topicSource = 'default', explicitTopic = false, random = Math.random }) {
  if (!hasMotive) return hasSchedule ? 'schedule' : 'free';
  if (!hasSchedule || explicitTopic || topicSource === 'custom') return 'motive';
  return random() < 0.5 ? 'schedule' : 'motive';
}

export function buildMomentFocusDirective(focus) {
  if (focus === 'schedule') return '\n**【本次内容主次】日程为主，动因为弱参考；动因不自然相关就忽略，不必将两者串联。**';
  if (focus === 'motive') return '\n**【本次内容主次】动因为主，简要日程仅作低优先级背景；正文可以不提日程，不必交代两者的联系。**';
  return '';
}

/** 日程告知此刻真实地点与正在做的事；这里只给事实，主次规则
 * 由 MOMENT_SINGLE_FOCUS_RULE 规定，不再复述规则，避免 user 层与 system 层口径打架。 */
export function buildMomentScheduleContext(characterName, activity = {}, { includeDescription = true } = {}) {
  const name = String(characterName || '').trim();
  const doing = [String(activity.location || '').trim(), String(activity.activity || '').trim()]
    .filter(Boolean).join('');
  const description = includeDescription ? String(activity.description || '').trim() : '';
  if (!name || !doing) return '';
  const descPart = description ? `（${description}）` : '';
  return `\n**【此刻正在做】${name}此刻正在${doing}${descPart}**`;
}

/** 已入账经历等记录量可能很大，必须防止模型逐条总结、变成多主题流水账。 */
export const MOMENT_RECORD_BACKDROP_RULE = '下面的经历/动态只是背景素材：最多选取一条能补充唯一主线的细节，禁止逐条概括、把多条并列成多个重点，也不得为了塞素材而另写一段；都与主线无关就全部忽略。';

export const MOMENT_IMAGE_COUNT_DIST = [
  { count: 1, weight: 0.70 },
  { count: 2, weight: 0.20 },
  { count: 3, weight: 0.10 },
];
export const MOMENT_IMAGE_FIELDS = ['imagePrompt', 'imagePrompt2', 'imagePrompt3'];
export const CHINESE_NUM = ['', '一', '两', '三'];

/** 用合法 JSON 展示完整字段结构，动态文本中的引号、换行、反斜杠不能破坏示例。 */
export function buildMomentOutputFormat({ imageCount = 1, textRequirement = '中文口语，只围绕一个具体中心，用你自己的语气表达', textLength = '30-320字', imageRequirement = '' } = {}) {
  if (!Number.isInteger(imageCount) || imageCount < 1 || imageCount > MOMENT_IMAGE_FIELDS.length) {
    throw new RangeError('Moment image count must be an integer from 1 to 3');
  }
  const example = {
    text: `朋友圈正文：${textRequirement}；字数范围：${textLength}，非空，遵守本次篇幅，极简形态可只发 emoji 或颜文字`,
  };
  for (const [index, name] of MOMENT_IMAGE_FIELDS.slice(0, imageCount).entries()) {
    example[name] = `第${index + 1}张照片：非空英文单段，独立写清场景、主体动作和光线，遵守生图格式及长度限制${index > 0 ? '；与首图连续，不写同上' : ''}${imageRequirement ? `；${imageRequirement}` : ''}`;
  }
  return `输出格式（严格 JSON）：\n${JSON.stringify(example)}\n严格按示例字段输出，所有值为字符串并正确转义，不加字段或 JSON 以外的文字。`;
}

export function pickMomentImageCount() {
  let roll = Math.random() * MOMENT_IMAGE_COUNT_DIST.reduce((sum, i) => sum + i.weight, 0);
  for (const item of MOMENT_IMAGE_COUNT_DIST) {
    roll -= item.weight;
    if (roll <= 0) return item.count;
  }
  return 1;
}

export function weightedPick(arr, weightMap = {}) {
  const items = arr.map(item => ({ item, weight: weightMap[item.name] || 1.0 }));
  const totalWeight = items.reduce((sum, i) => sum + i.weight, 0);
  let rand = Math.random() * totalWeight;
  for (const { item, weight } of items) {
    rand -= weight;
    if (rand <= 0) return item;
  }
  return items[items.length - 1].item;
}

/** 多图朋友圈共用一条连续帧规则：所有帧共享锚点，只推进同一经历，不另开素材。 */
export function buildMomentMultiImageRule(imageCount) {
  if (!Number.isInteger(imageCount) || imageCount <= 1) return '';
  const fields = MOMENT_IMAGE_FIELDS.slice(0, imageCount).join('、');
  const sequence = imageCount === 2
    ? '- 第 1 张建立场景，第 2 张推进到细节或反应，可只换机位。'
    : '- 第 1 张建立场景，第 2 张推进到细节，第 3 张收束到反应；不必编完整故事。';
  return `- ${fields} 是同一段连续经历里的${CHINESE_NUM[imageCount]}帧，沿用同一组连续性锚点：人物、地点、服装、道具和光线。
${sequence}
- 每张独立写全，只换景别、机位或相邻动作；禁止换活动、换地点或造型，不写“同上”，不做拼贴。`;
}

/** 评论区共用固定规则。思考强度 low（默认），适合熟人间的即时接话。 */
export const MOMENT_COMMENT_RULES = [
  '- 评论和回复以 15 字左右的简评为主。想说的话更短就直接说，一个 emoji、"哈哈哈"、"？？？"、"行吧"也算完整的一条评论，不必凑字数。',
  '- 像熟人刷朋友圈时随手打一条。多数评论用不带句尾语气词的干净短句，允许省略主语。角色在当下真会用时才加「呀」「啦」「哦」或「～」。想说的太多时，只留最想说的一点。',
  '- 可以调侃、抬杠、拆台、接梗或 @ 对方。想继续聊就问一个真好奇、对方能回答的细节；只想表示认同或接一下梗，落在一个具体点上就停。少用空泛夸赞，别为了热络硬补问题。',
  '- 吐槽、抬杠、嘴硬只属于会这么做的角色。温柔、顺从、藏不住话的角色被说中心事就可以直接承认、直接高兴。',
  '- 首评接帖子里的一个具体细节，回评接对方刚说的那句。称呼、玩笑的分寸和关心的方式，沿用已经建立的交情。',
  '- 禁止客套式的总结、升华、祝福和"点赞+点评"套路；不要重复自己或对方已经说过的话。',
  '- 对方认真时先接住内容，回应完可以停，不必每条都追问。',
  '- 保持你自身的人设、语气和口癖；不用刻意称呼对方名字，熟人之间不需要每句都叫。',
  '- 禁止括号里的动作描写（如（笑）（点头））和旁白，禁止解释自己在评论什么。',
  '- 只输出评论/回复的文本本身，不要任何前缀、引号、JSON 或说明。',
].join('\n');

/** 清理模型回复偶尔带上的外层引号和空白。 */
export function normalizeGeneratedMomentComment(text) {
  return text.trim().replace(/^["']|["']$/g, '');
}

/** 评论侧取帖子首张配图的画面描述：帖子落库的 prompt 多图用 `\n---\n` 拼接，
 * 评论只需要第一张；无 prompt（用户手发帖 / 未落提示词）返回空串，不注入默认兜底词。 */
export function firstMomentImagePrompt(prompt) {
  if (!prompt) return '';
  const segments = String(prompt).split(/\n?\s*---\s*\n?/).map(s => s.trim()).filter(Boolean);
  return segments[0] || '';
}

/** 评论 prompt 的配图说明段：帮角色理解照片里是什么，从而把图聊进评论里。 */
export function buildMomentImagePromptNote(prompt) {
  const first = firstMomentImagePrompt(prompt);
  if (!first) return '';
  return `\n配图的画面描述（帮你理解照片里是什么，评论时可以自然提到照片内容）：${first}`;
}
