import { request } from '../../api/index.js'
import { exportPost, loadPhoto, renderCard } from './render.js'
import { paintRegions } from './masks.js'
import { createOutput, languages, png } from './files.js'

export function copyPng(getCanvas) {
  if (!navigator.clipboard?.write || !window.ClipboardItem) throw new Error('当前浏览器无法复制图片，请使用本机浏览器打开')
  // Register the clipboard write during the click, before any image or font loads.
  const image = Promise.resolve(getCanvas()).then(png)
  return navigator.clipboard.write([new ClipboardItem({ 'image/png': image })])
}

export function copyErrorMessage(error) {
  return error.name === 'NotAllowedError' ? '请允许浏览器写入剪贴板' : error.message || '复制图片失败'
}

export function copyCard(raw, url, draft) {
  return copyPng(async () => {
    const post = exportPost(raw)
    post.comments = []
    const photo = url ? await loadPhoto(url) : null
    const prepared = draft?.applyMask ? draft.applyMask(photo) : photo
    return (await renderCard(post, prepared, draft?.limitHeight)).canvas
  })
}

export function withComments(item) {
  const { post, commentIds } = item
  return { ...post, comments: post.comments.filter(c => commentIds.has(c.id)) }
}

// Send the union of selected comments once, even when different photos use
// different subsets. Cache translations only for the lifetime of this dialog.
async function translate(items, language, cache, signal) {
  const { post } = items[0]
  const comments = post.comments.filter(c => items.some(item => item.commentIds.has(c.id)))
  const lines = []
  if (post.text) lines.push({ speaker: post.name, text: post.text })
  for (const c of comments) lines.push({ speaker: c.to ? `${c.name} 回复 ${c.to}` : c.name, text: c.text })
  if (!lines.length) return post
  const key = JSON.stringify([post.id, language, lines, comments.map(c => c.id)])
  if (cache.has(key)) return cache.get(key)
  const { texts } = await request('/moments/export/translate', { method: 'POST', body: { language, lines }, signal })
  const translated = {
    ...post, text: post.text ? texts[0] : '',
    comments: comments.map((c, i) => ({ ...c, text: texts[i + Number(!!post.text)] })),
  }
  cache.set(key, translated)
  return translated
}

export async function exportBatch({ jobs, directory, options, sticker, cache, signal, progress, only }) {
  // A retry keeps the original directory layout, even when just one format failed.
  const variants = [...new Set(jobs.flatMap(job => job.variants))]
  const output = await createOutput(directory, options, variants)
  const grouped = new Map()
  for (const { item, variants: outputs } of jobs) {
    const wanted = only ? outputs.filter(lang => only.some(e => e.item === item && e.lang === lang)) : outputs
    if (!wanted.length) continue
    if (!grouped.has(item.post.id)) grouped.set(item.post.id, [])
    grouped.get(item.post.id).push({ item, wanted })
  }
  let saved = 0
  const errors = []
  try {
    for (const group of grouped.values()) {
      signal.throwIfAborted()
      const original = group[0].item.post
      const versions = new Map([['zh', original]])
      for (const lang of variants) {
        if (lang === 'zh' || lang === 'photo') continue
        const cards = group.filter(job => job.wanted.includes(lang)).map(job => job.item)
        if (!cards.length) continue
        progress(saved, '翻译' + languages[lang])
        try { versions.set(lang, await translate(cards, lang, cache, signal)) }
        catch (err) {
          signal.throwIfAborted()
          for (const item of cards) errors.push({ item, lang, reason: err.message })
        }
      }
      for (const { item, wanted } of group) {
        signal.throwIfAborted()
        const ready = wanted.filter(lang => lang === 'photo' || versions.has(lang))
        if (!ready.length) continue
        let photo
        try {
          const source = item.url ? await loadPhoto(item.url) : null
          photo = paintRegions(source, item.regions, options, item.seed, sticker)
        } catch (err) {
          for (const lang of ready) errors.push({ item, lang, reason: err.message })
          continue
        }
        for (const lang of ready) {
          signal.throwIfAborted()
          try {
            let canvas = photo
            if (lang !== 'photo') {
              const post = withComments({ ...item, post: versions.get(lang) })
              canvas = (await renderCard(post, photo, options.limitHeight, lang)).canvas
            }
            await output.save(original, item.index, lang, canvas, signal)
            progress(++saved, '导出中')
          } catch (err) {
            signal.throwIfAborted()
            errors.push({ item, lang, reason: err.message })
          }
        }
      }
    }
  } finally {
    await output.finish()
  }
  return { saved, errors }
}
