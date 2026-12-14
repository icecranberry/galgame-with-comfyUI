export const EXPLICIT_ADULT_PATTERN = /(?:\b(?:nsfw|nude|naked|sex|sexual|after sex|fucked silly|orgasm|ahegao|in heat|penis|testicle|erection|flaccid|foreskin|precum|hermaphrodite|shemale|dickgirl|cock|dick|pussy|vagina|vaginal|clitoris|labia|anus|anal|fellatio|blowjob|deepthroat|irrumatio|masturbat\w*|fingering|vibrator|dildo|handjob|footjob|paizuri|titjob|cum|bukkake|ejaculat\w*|semen|bondage|bdsm|rape|crotchless|no panties|bottomless|topless|nipple|areola|pubic hair|cameltoe|groping|grope|moan(?:ing)?|ass grab|butt grab|grabbing breasts?|doggystyle|cowgirl|missionary|mating press|spitroast|gangbang|orgy|threesome|creampie|facesitting|pegging|cunnilingus|anilingus|fisting|hickey|kiss mark|neck bite|ear licking|inner thigh|bulge|tenting)\b|色情|性爱|性交|裸体|全裸|事后|发情|高潮|阿黑颜|阴部|阴唇|阴蒂|阴茎|睾丸|龟头|阴道|肛门|肛交|口交|深喉|自慰|手淫|跳蛋|射精|精液|颜射|内射|束缚|调教|强奸|无内裤|露乳|乳头|乳晕|软牛子|抓着屁股|抓着乳房|后入|骑乘|狗爬式|乳交|足交|手交|屁眼|鸡巴|潮吹|爱液|M字|妹汁|小穴|奶子|吻痕|草莓印|咬脖子|舔耳|大腿内侧|前列腺液|裙下顶起|隔衣勃起|前戏|湿衣贴肤)/i;

export const FUTANARI_PATTERN = /(?:\b(?:futa|futanari|hermaphrodite|shemale|dickgirl|self[- ]?paizuri)\b|扶她|双性|女体长屌)/i;

export function containsExplicitAdultContent(value) {
  return EXPLICIT_ADULT_PATTERN.test(String(value || '').replace(/[_-]+/g, ' '));
}

export function containsFutanariContent(value) {
  return FUTANARI_PATTERN.test(String(value || '').replace(/[_-]+/g, ' '));
}
