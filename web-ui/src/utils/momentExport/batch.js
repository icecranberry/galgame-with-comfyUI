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
    return (await renderCard(post, prepared)).canvas
  })
}

export function withComments(item) {
  const { post, commentIds } = item
  return { ...post, comments: post.comments.filter(c => commentIds.has(c.id)) }
}

// Send the union of selected comments once, even when different photos use
// different subsets. Cache translations only for the lifetime of this dialog.
async function prepareVersions(group, cache, signal, onTranslate) {
  const { post } = group[0].item
  const versions = new Map([['zh', post]])
  // Keep the original language set and comment union on file-write retries.
  const targets = ['ja', 'en'].filter(lang => group.some(job => job.targets.has(lang)))
  if (!group.some(job => job.wanted.some(lang => targets.includes(lang)))) return { versions }
  const items = group.filter(job => targets.some(lang => job.targets.has(lang))).map(job => job.item)
  const comments = post.comments.filter(c => items.some(item => item.commentIds.has(c.id)))
  const lines = comments.map(c => c.text)
  if (post.text) lines.unshift(post.text)
  const key = JSON.stringify([post.id, targets, lines])
  let translations = cache.get(key)
  if (lines.length && !translations) {
    onTranslate(targets)
    try {
      const result = await request('/moments/export/translate', {
        method: 'POST', body: { languages: targets, lines }, signal,
      })
      translations = result.translations
      cache.set(key, translations)
    } catch (err) {
      signal.throwIfAborted()
      return { versions, failure: err.message }
    }
  }
  for (const lang of targets) {
    const texts = translations?.[lang] || []
    versions.set(lang, {
      ...post, text: post.text ? texts[0] : '',
      comments: comments.map((c, i) => ({ ...c, text: texts[i + Number(!!post.text)] })),
    })
  }
  return { versions }
}

// Resolve names once for the finished cards. Character IDs distinguish identical display names.
async function applyNames(prepared, signal, progress) {
  const uses = new Map()
  const targets = new Set()
  for (const entry of prepared) {
    for (const [lang, post] of entry.versions) {
      if (lang === 'zh') continue
      targets.add(lang)
      const register = (person, field, id) => {
        const key = id ?? person[field]
        if (!uses.has(key)) uses.set(key, [])
        uses.get(key).push({ entry, lang, person, field })
      }
      register(post, 'name', post.characterId)
      for (const c of post.comments) {
        register(c, 'name', c.characterId)
        if (c.to) register(c, 'to', c.toCharacterId)
      }
    }
  }
  if (!uses.size) return
  progress(0, '核对译名')
  const roster = [...uses.keys()]
  for (let i = 0; i < roster.length; i += 128) {
    const people = roster.slice(i, i + 128)
    try {
      const { names } = await request('/moments/export/names', {
        method: 'POST', body: { languages: [...targets], people }, signal,
      })
      people.forEach((key, index) => {
        for (const { lang, person, field } of uses.get(key)) person[field] = names[index][lang]
      })
    } catch (err) {
      signal.throwIfAborted()
      for (const key of people) {
        for (const { entry, lang } of uses.get(key)) {
          entry.versions.delete(lang)
          entry.failure = err.message
        }
      }
    }
  }
}

export async function exportBatch({ jobs, directory, options, cache, signal, progress, only }) {
  // A retry keeps the original directory layout, even when just one format failed.
  const variants = [...new Set(jobs.flatMap(job => job.variants))]
  const output = await createOutput(directory, options, variants)
  const grouped = new Map()
  for (const { item, variants: outputs } of jobs) {
    // Reserve even successful siblings so retrying a collision keeps its original name.
    const targets = new Map(outputs.map(lang => [lang, output.reserve(item.post, item.index, lang)]))
    const wanted = only ? outputs.filter(lang => only.some(e => e.item === item && e.lang === lang)) : outputs
    if (!grouped.has(item.post.id)) grouped.set(item.post.id, [])
    grouped.get(item.post.id).push({ item, wanted, targets })
  }
  let saved = 0
  const errors = []
  try {
    const active = [...grouped.values()].filter(group => group.some(job => job.wanted.length))
    const prepared = []
    for (const group of active) {
      signal.throwIfAborted()
      const result = await prepareVersions(group, cache, signal, targets => {
        progress(0, `翻译${targets.map(lang => languages[lang]).join('、')}（${prepared.length + 1}/${active.length}）`)
      })
      prepared.push({ group, ...result })
    }
    await applyNames(prepared, signal, progress)
    for (const { group, versions, failure } of prepared) {
      for (const { item, wanted, targets } of group) {
        signal.throwIfAborted()
        const ready = []
        for (const lang of wanted) {
          if (lang === 'photo' || versions.has(lang)) ready.push(lang)
          else errors.push({ item, lang, reason: failure })
        }
        if (!ready.length) continue
        let photo
        try {
          const source = item.url ? await loadPhoto(item.url) : null
          photo = paintRegions(source, item)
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
              canvas = (await renderCard(post, photo, lang)).canvas
            }
            await output.save(targets.get(lang), canvas, signal)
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
