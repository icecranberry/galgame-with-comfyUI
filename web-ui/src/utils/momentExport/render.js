import { userAvatar, userNickname } from '../../userConfig.js'
import { stripMomentImageRequest } from '../momentImageRequest.js'
import { groupMomentComments } from '../momentComments.js'
import { loadImage } from '../momentShareRenderer.js'
import { exportName } from './files.js'

// Follow MomentCard's 660px desktop layout, plus the background around the card.
// All coordinates are logical. The illustration, not screen DPR, sets the scale.
const W = 680, x = 31, mediaWidth = 618
const font = '"HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif'
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter() : null

export function exportPost(post) {
  const me = userNickname.value || '我'
  const name = post.display_name || (post.author_type === 'user' ? me : '角色')
  const avatar = post.avatar_path || (post.author_type === 'user' ? userAvatar.value : '')
  const comments = groupMomentComments(post._comments || post.comments).flatMap(group =>
    [group.comment, ...group.replies].map(c => {
      const mine = c.author_type !== 'character'
      const reply = mine ? c.reply_to_name || c.reply_to_comment_id : !c.auto_trigger || c.reply_to_name
      return {
        id: c.id, name: mine ? me : c.char_display_name || name,
        characterId: mine ? null : c.author_id, toCharacterId: c.reply_to_character_id,
        avatar: mine ? userAvatar.value : c.char_avatar_path,
        to: reply ? c.reply_to_name || me : '', text: c.content, nested: c !== group.comment,
      }
    }))
  return { id: post.id, characterId: post.character_id, name, avatar, comments, liked: !!post.liked, npc: post.author_type === 'npc',
    date: new Date(post.created_at), text: stripMomentImageRequest(post.content), images: post.images || [] }
}

export function canvasOf(width, height) {
  if (!(width > 0 && height > 0) || Math.max(width, height) > 32767 || width * height > 64000000) {
    throw new Error('成品尺寸超出画布限制，请减少评论或使用尺寸更小的配图')
  }
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas
}

async function reloadImage(url, signal) {
  const res = await fetch(url, { cache: 'reload', signal })
  if (!res.ok) throw new Error(`无法重新读取原图（HTTP ${res.status}）`)
  const src = URL.createObjectURL(await res.blob())
  try { return await loadImage(src) }
  finally { URL.revokeObjectURL(src) }
}

export async function loadPhoto(url, reloadSignal) {
  const image = reloadSignal ? await reloadImage(url, reloadSignal) : await loadImage(url)
  if (!image) throw new Error('配图加载失败，请查看原动态')
  const canvas = canvasOf(image.naturalWidth, image.naturalHeight)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(image, 0, 0)
  return canvas
}

function palette() {
  const el = document.createElement('div')
  el.dataset.theme = 'warm'
  document.body.append(el)
  const css = getComputedStyle(el)
  const color = key => css.getPropertyValue('--' + key).trim()
  const result = {
    paper: color('bg-primary'), card: color('glass-bg'), white: color('bg-secondary'),
    ink: color('text-primary'), time: color('text-secondary'), icon: color('button-paper-ink'),
    accent: color('accent'), dots: color('dot-color'), rule: color('glass-border'),
  }
  el.remove()
  return result
}

function lines(ctx, text, width, size) {
  if (!text) return []
  ctx.font = `${size}px ${font}`
  return text.split(/\r?\n/).flatMap(para => {
    const result = []
    let line = ''
    const chars = segmenter ? Array.from(segmenter.segment(para), s => s.segment) : Array.from(para)
    for (const ch of chars) {
      if (line && ctx.measureText(line + ch).width > width) {
        const word = /[a-z\d]/i.test(ch) && line.match(/\s([a-z\d'-]+)$/i)?.[1]
        const carry = word && ctx.measureText(word + ch).width <= width ? word : ''
        result.push(line.slice(0, line.length - carry.length))
        line = carry
      }
      line += ch
    }
    return [...result, line]
  })
}

function disc(ctx, cx, cy, r, color) {
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, 2 * Math.PI)
  ctx.fillStyle = color
  ctx.fill()
}

function drawAvatar(ctx, data, img, left, top, size, colors) {
  ctx.save()
  disc(ctx, left + size / 2, top + size / 2, size / 2, colors.accent)
  ctx.clip()
  if (img) {
    const side = Math.min(img.naturalWidth, img.naturalHeight) / (data.npc ? 2.5 : 1)
    ctx.drawImage(img, (img.naturalWidth - side) / 2, data.npc ? 0 : (img.naturalHeight - side) / 2, side, side, left, top, size, size)
  } else {
    ctx.fillStyle = colors.white
    ctx.font = `700 ${size * 0.46}px ${font}`
    ctx.textAlign = 'center'
    ctx.fillText(Array.from(data.name)[0], left + size / 2, top + size / 2)
  }
  ctx.restore()
}

function actions(ctx, y, colors, liked) {
  const icons = [
    [43, 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z', liked],
    [89, 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8Z'],
    [618, 'M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8.59 13.51l6.82 3.98M8.59 10.49l6.82-3.98'],
  ]
  for (const [left, path, active] of icons) {
    ctx.save()
    ctx.translate(left, y)
    ctx.scale(0.75, 0.75)
    const icon = new Path2D(path)
    ctx.strokeStyle = active ? colors.accent : colors.icon
    if (active) {
      ctx.fillStyle = colors.accent
      ctx.fill(icon)
    }
    ctx.lineJoin = ctx.lineCap = 'round'
    ctx.lineWidth = 1.8
    ctx.stroke(icon)
    ctx.restore()
  }
}

const pad = n => String(n).padStart(2, '0')
export async function renderCard(post, photo, lang = 'zh', source = photo) {
  const { date, text, comments } = post
  const name = exportName(post.name)
  const colors = palette()
  const reply = { zh: ' 回复 ', ja: ' → ', en: ' → ' }[lang]
  const commentText = c => exportName(c.name) + (c.to ? reply + exportName(c.to) : '') + (lang === 'en' ? ': ' : '：') + c.text
  // Load the actual text, including split font subsets for rare characters.
  const glyphs = text + comments.map(commentText).join('') + '月日'
  const [avatar, avatars] = await Promise.all([
    loadImage(post.avatar), Promise.all(comments.map(c => loadImage(c.avatar))),
    document.fonts.load(`14px ${font}`, glyphs).catch(() => {}),
    document.fonts.load(`700 17px ${font}`, name).catch(() => {}),
  ])
  const probe = canvasOf(1, 1).getContext('2d')
  const body = lines(probe, text, mediaWidth, 14)
  const top = 90 + body.length * 25.2 + (body.length ? 13 : 0)
  const height = photo ? mediaWidth * photo.height / photo.width : 0
  const divider = top + height + (photo ? 18 : 0)
  let bottom = divider + 39
  const threads = comments.map(c => {
    const indent = c.nested ? 31 : 0
    const rows = lines(probe, commentText(c), mediaWidth - indent - 31, 14)
    const y = bottom + 5
    bottom += rows.length * 23 + 10
    return { c, rows, indent, y }
  })
  const H = bottom + 31
  const scale = photo ? photo.width / mediaWidth : 2
  const canvas = canvasOf(Math.round(W * scale), Math.round(H * scale))
  const ctx = canvas.getContext('2d')
  ctx.scale(scale, scale)
  ctx.textBaseline = 'middle'
  ctx.fillStyle = colors.paper
  ctx.fillRect(0, 0, W + 1, H + 1)
  for (let yy = 8; yy < H; yy += 20) {
    for (let xx = 8; xx < W; xx += 20) disc(ctx, xx, yy, 1, colors.dots)
  }
  ctx.beginPath()
  ctx.roundRect(10, 10, 660, H - 20, 16)
  ctx.save()
  ctx.shadowColor = 'rgba(78,52,34,.15)'
  ctx.shadowOffsetY = scale * 2
  ctx.shadowBlur = scale * 10
  ctx.fillStyle = colors.white
  ctx.fill()
  ctx.restore()
  ctx.fillStyle = colors.paper
  ctx.fill()
  ctx.fillStyle = colors.card
  ctx.fill()
  ctx.save()
  ctx.globalAlpha = 0.4
  disc(ctx, 54, 54, 26.5, colors.accent)
  ctx.restore()
  disc(ctx, 54, 54, 25, colors.white)
  drawAvatar(ctx, post, avatar, x, 31, 46, colors)
  ctx.fillStyle = colors.ink
  ctx.font = `700 17px ${font}`
  ctx.fillText(name, 88, 45, 510)
  ctx.font = `12px ${font}`
  ctx.fillStyle = colors.time
  const day = lang === 'en' ? `${pad(date.getMonth() + 1)}/${pad(date.getDate())}` : `${date.getMonth() + 1}月${date.getDate()}日`
  ctx.fillText(`${day} ${pad(date.getHours())}:${pad(date.getMinutes())}`, 88, 67)
  for (let i = 0; i < 3; i++) disc(ctx, 631 + i * 6.5, 54, 1.6, colors.icon)
  ctx.fillStyle = colors.ink
  ctx.font = `14px ${font}`
  body.forEach((row, i) => ctx.fillText(row, x, 102.6 + i * 25.2))
  ctx.fillStyle = colors.rule
  ctx.fillRect(x, divider, mediaWidth, 1)
  actions(ctx, divider + 14, colors, post.liked)
  threads.forEach(({ c, rows, indent, y }, i) => {
    drawAvatar(ctx, c, avatars[i], x + indent, y, 23, colors)
    ctx.fillStyle = colors.ink
    rows.forEach((row, j) => ctx.fillText(row, x + indent + 31, y + 11.5 + j * 23))
  })
  // Copy the finished frame before drawing either photo. Both versions share
  // the exact text, avatars and rounded clip, with no mask pixels in the copy.
  let media = null, original = canvas
  if (photo) {
    const left = Math.round(x * scale), y = Math.round(top * scale)
    const w = Math.round(mediaWidth * scale), h = Math.round(height * scale)
    media = { x: left / canvas.width, y: y / canvas.height, w: w / canvas.width, h: h / canvas.height }
    function drawPhoto(target, image) {
      target.save()
      target.resetTransform()
      target.beginPath()
      target.roundRect(left, y, w, h, 16 * scale)
      target.clip()
      target.drawImage(image, left, y, w, h)
      target.restore()
    }
    if (source !== photo) {
      original = canvasOf(canvas.width, canvas.height)
      const copy = original.getContext('2d')
      copy.drawImage(canvas, 0, 0)
      drawPhoto(copy, source)
    }
    drawPhoto(ctx, photo)
  }
  return { canvas, media, original }
}
