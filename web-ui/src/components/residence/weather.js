const windScale = ['没什么风', '风很小', '微风', '有点风', '风挺大', '大风', '风特别大', '风大得吓人']
export const conditions = [
  { value: 'auto', label: '跟随预报' },
  { value: 'sun', label: '晴天', wind: '微风' },
  { value: 'rain', label: '小雨', wind: '有点风' },
  { value: 'storm', label: '雷阵雨', wind: '风挺大' },
  { value: 'snow', label: '小雪', wind: '微风' },
]
export function atmosphere(forecast, mode = 'auto') {
  const sample = conditions.find((c) => c.value === mode && mode !== 'auto')
  const text = sample?.label || forecast?.text || ''
  const wind = sample?.wind || forecast?.wind || ''
  const storm = /雷|闪电/.test(text)
  const snow = /雪|冰粒/.test(text)
  const rain = /雨/.test(text) || storm
  const fog = snow || /雾|霾/.test(text) || (!sample && /很冷|特别冷|冻死人/.test(forecast?.temperature))
  return {
    text,
    wind,
    mode,
    storm,
    rain,
    snow,
    fog,
    sun: /晴/.test(text),
    cloud: !text || /多云|阴|雾|雨|雪/.test(text),
    breeze: [0, 0.12, 0.28, 0.48, 0.68, 0.8, 1, 1.12][windScale.indexOf(wind)] ?? 0,
  }
}
export function roomSettings(id, asleep) {
  let saved
  try {
    saved = JSON.parse(localStorage.getItem('linshe:window:' + id))
  } catch {
    /* private browsing */
  }
  const bounded = (x) => (Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : asleep ? 0 : 1)
  return {
    left: bounded(saved?.left),
    right: bounded(saved?.right),
    open: saved?.open === true,
    lamp: typeof saved?.lamp === 'boolean' ? saved.lamp : null,
  }
}
export function saveSettings(id, values) {
  try {
    const key = 'linshe:window:' + id
    if (!values) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify({ ...JSON.parse(localStorage.getItem(key)), ...values }))
  } catch {
    /* use in-memory settings for this visit */
  }
}
