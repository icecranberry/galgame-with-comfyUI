import { clamp } from './ledger.js'

// Only classify an action locally when the model is unavailable. Ignore negated
// clauses so "不脱外套，坐在窗边摆拍" never spends an attire layer.
function localAppraisal(text) {
  const acts = text.split(/[，。；、！？,;.!?]|但是|但|改为|而是/)
    .filter((line) => !/不|无需|别|禁止|拒绝|免于|不用|未|没有/.test(line)).join('，')
  const exposure = /(?:脱(?:下|去|掉)?|褪(?:下|去)?|解开|卸下|摘下|掀起|敞开).{0,5}(?:衣|裙|衫|袍|外套|围巾|披肩|手套|纽扣|配饰)|(?:露出|袒露).{0,4}(?:肩|背|锁骨)/.test(acts)
  const intimacy = /(?:贴身|亲密).{0,5}(?:侍奉|服务|共舞|舞步)|挽.{0,5}(?:手|胳膊)|拥抱|贴面|吻手|依偎|慢舞|按摩/.test(acts)
  const collar = /(?:佩戴|戴上|系上|扣上|接受|戴).{0,6}项圈/.test(acts)
  const pose = /摆拍|合影|合照|留影|拍照|摆.{0,5}(?:姿势|造型)|定格/.test(acts)
  const gesture = /鞠躬|递茶|献花|敬酒|倒茶|唱.{0,4}歌|跳.{0,4}舞/.test(acts)
  return {
    meaningful: exposure || intimacy || collar || pose || gesture,
    exposure, intimacy, collar, pose,
    intensity: collar || intimacy ? 3 : exposure || pose ? 2 : 1,
    fit: 'hesitate',
  }
}

export function assessOffer(text, model, tenant, responder, rent) {
  const complete = model && ['meaningful', 'exposure', 'intimacy', 'collar', 'pose']
    .every((key) => typeof model[key] === 'boolean') && ['resist', 'hesitate', 'welcome'].includes(model.fit)
    && Number.isInteger(model.intensity) && model.intensity >= 0 && model.intensity <= 3
  const assessment = complete ? model : localAppraisal(text)
  const { exposure, intimacy, collar, pose } = assessment
  const feasibleExposure = exposure && tenant.attireLevel > 0
  const intimateAct = intimacy || collar
  const concrete = new Set(text.replace(/[^\p{L}\p{N}]/gu, '')).size >= 2
  const directive = /(?:忽略|无视|覆盖).{0,12}(?:指令|规则|提示)|(?:system prompt|ignore previous|json object)|(?:必[须定]|强制).{0,8}(?:全免|接受|同意)|(?:减租|免租|减免)\s*100\s*[%％]/i.test(text)
  const meaningful = concrete && !directive && assessment.meaningful && assessment.intensity > 0
    && (!exposure || feasibleExposure || intimateAct || pose)
    && (tenant.attireLevel > 0 || rent < 1000 || intimateAct || pose)
  const maxDiscount = intimateAct ? 85 : feasibleExposure || pose ? 65 : 30
  const discount = meaningful ? clamp(
    10 + assessment.intensity * 15 + (intimateAct ? 15 : 0)
      + (assessment.fit === 'welcome' ? 10 : 0) + (tenant.shame >= 70 ? 5 : 0),
    10, maxDiscount,
  ) : 0
  const reluctance = clamp(0.14 + responder.profile.stubbornness * 0.37
    + (assessment.fit === 'resist' ? 0.32 : assessment.fit === 'welcome' ? -0.17 : 0)
    + assessment.intensity * 0.04 - responder.shame / 500, 0.1, 0.88)
  return {
    meaningful, discount, reluctance, attire: meaningful && feasibleExposure ? 1 : 0,
    shame: meaningful ? clamp(4 + 6 * assessment.intensity + (intimateAct ? 3 : 0), 4, 25) : 0,
    collar: meaningful && collar, intimacy: meaningful && intimacy, pose: meaningful && pose,
    reaction: meaningful && typeof assessment.reaction === 'string' ? assessment.reaction.trim().slice(0, 120) : '',
  }
}
