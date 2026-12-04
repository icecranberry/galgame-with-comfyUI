// The next digit enters from below. A higher place moves only as the lower ones carry.
export function reelDigit(value, place) {
  const whole = Math.floor(value)
  const column = Math.floor(whole / place)
  const offset = (whole + 1) % place === 0 ? value - whole : 0
  const current = column || place === 1 ? String(column % 10) : ''
  return { current, next: String((column + 1) % 10), offset }
}
