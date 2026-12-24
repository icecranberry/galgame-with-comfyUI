// 世界观决定什么事值得记住、能向谁说起以及怎样回应。经历、关系增量和回访资格只能由模拟产生。
export const MEMORY_VALUES = Object.freeze({ promise: '信守约定', home: '照顾家人', craft: '传艺相助', trade: '扶持生计' });
export const MEMORY_SHARING = Object.freeze({ private: '只记在心里', household: '只告诉同住家人', friends: '只告诉家人和挚友', guild: '只告诉同门' });
export const MEMORY_VOICES = Object.freeze({ warm: '亲切直说', quiet: '含蓄表达', formal: '郑重致意' });

const pick = (options, key, fallback) => typeof key === 'string' && Object.hasOwn(options, key) ? key : fallback;
const names = { promise: '一诺千金', home: '守望相助', craft: '传艺之恩', trade: '同舟共济' };

export function normalizePlayerMemory(raw, { world, chapters, lifePaths }) {
  const law = world.slice(0, 80000);
  const { growth, succession } = chapters.town;
  const emphasis = law.match(/(?:最看重|最重视|最重|尤其看重|格外看重|极其重视)[「“《]?(信守约定|照顾家人|传艺相助|扶持生计|守信|守约|承诺|信用|家庭|家人|家事|照料|传艺|师恩|手艺|生计|商誉|商道)/)?.[1] || '';
  const focus = /信守约定|守信|守约|承诺|信用/.test(emphasis) || /一诺千金|誓约为先/.test(law) ? 'promise'
    : /家庭|家人|家事|照料/.test(emphasis) || /家人至上|家族为先/.test(law) ? 'home'
      : /传艺|师恩|手艺/.test(emphasis) || /尊师重道|传艺为先/.test(law) ? 'craft'
        : /生计|商誉|商道/.test(emphasis) || /商贸为先|行商为本/.test(law) ? 'trade' : '';
  const fallback = succession === 'mentor' || growth === 'craft' ? 'craft'
    : growth === 'mutual' ? 'trade' : lifePaths.household.bond === 'kin' ? 'home' : 'promise';
  const value = focus || pick(MEMORY_VALUES, raw?.value, fallback);
  const privateLife = /家事不外传|家丑不可外扬|(?:禁止|不得|不许)(?:外传家事|家事外传|过问家事|向外人求助|外人介入家事)/.test(law);
  const secrecy = /禁止转述|不得转述|恩情不外传|不许传话|只记亲历|从不谈论他人|不传闲话|只记在心里/.test(law);
  const circle = law.match(/(?:只|仅)(?:能|可)?(?:向|告诉|对|与|同|在|限)(同住家人|同住者|同住伙伴|家人(?:和挚友|与挚友)?|同门|师门)(?:之间|之内|内部)?(?:说起|讲述|分享|谈起|转述|传话|诉说|提起|透露|知晓|[。；，！\n]|$)/)?.[1];
  const restriction = secrecy ? 'private'
    : circle === '同门' || circle === '师门' || /师门之内口耳相传/.test(law) ? 'guild'
      : circle?.includes('挚友') ? 'friends' : circle ? 'household' : '';
  const sharing = restriction || pick(MEMORY_SHARING, raw?.sharing,
    succession === 'mentor' || lifePaths.household.bond === 'guild' ? 'guild'
      : lifePaths.household.bond === 'private' ? 'private' : growth === 'mutual' ? 'friends' : 'household');
  const expression = /谢意不言|含蓄致谢|含蓄表达|不言谢|不善言辞/.test(law) ? 'quiet'
    : /郑重致谢|郑重致意|讲究礼数|礼仪森严|以礼相谢/.test(law) ? 'formal'
      : /热情致谢|亲切直说|当面道谢/.test(law) ? 'warm' : '';
  const voice = expression || pick(MEMORY_VOICES, raw?.voice, sharing === 'private' ? 'quiet' : 'warm');
  const custom = law.match(/(?:报恩|人情|感恩|铭恩|记恩|往来)(?:之道|的习俗|礼俗|习俗|规矩)?(?:称为|名为|奉行|遵循|叫作|讲究|是)[「“《]([\p{L}·]{2,16})[」”》]/u)?.[1];
  const title = typeof raw?.name === 'string' ? raw.name.trim().replace(/[\x00-\x1F<>]/g, '').slice(0, 16) : '';
  return { name: custom || (title.length >= 2 && !Object.values(names).includes(title) ? title : names[value]),
    value, sharing, voice, privateLife, manual: raw?.manual === true,
    locks: { value: !!focus, sharing: !!restriction, voice: !!expression } };
}
