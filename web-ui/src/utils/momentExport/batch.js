import { getMomentBatch, request } from '../../api/index.js'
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
  const { post } = group[0]
  const versions = new Map([['zh', post]])
  const targets = ['ja', 'en'].filter(lang => group.some(job => job.wanted.includes(lang)))
  if (!targets.length) return { versions }
  const items = group.filter(job => targets.some(lang => job.wanted.includes(lang))).map(job => job.item)
  const comments = post.comments.filter(c => items.some(item => item.commentIds.has(c.id)))
  const lines = comments.map(c => c.text)
  if (post.text) lines.unshift(post.text)
  const key = JSON.stringify([post.id, targets, lines])
  let translations = cache?.get(key)
  if (lines.length && !translations) {
    onTranslate(targets)
    try {
      const result = await request('/moments/export/translate', {
        method: 'POST', body: { languages: targets, lines }, signal,
      })
      translations = result.translations
      cache?.set(key, translations)
    } catch (err) {
      signal.throwIfAborted()
      return { versions, failure: '翻译正文与评论失败 · ' + err.message }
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
          entry.failure = '核对译名失败 · ' + err.message
        }
      }
    }
  }
}

// Keep the original item identity, mask edits and reserved path. Never apply
// an old photo's boxes to a replacement at the same index.
async function reloadFailed(grouped, signal, errors) {
  const ids = [...grouped.keys()]
  for (let i = 0; i < ids.length; i += 96) {
    signal.throwIfAborted()
    const batch = ids.slice(i, i + 96)
    const fresh = new Map()
    let failure
    try {
      const { posts } = await getMomentBatch(batch, signal)
      for (const raw of posts) fresh.set(raw.id, exportPost(raw))
    } catch (err) {
      signal.throwIfAborted()
      failure = '重新读取动态失败 · ' + err.message
    }
    for (const id of batch) {
      const post = fresh.get(id)
      const group = grouped.get(id).filter(job => {
        const { item, wanted } = job
        if (post && (post.images[item.index] || '') === item.url) {
          job.post = post
          return true
        }
        const reason = failure || (post ? '配图已更换，请重新选择并检查打码' : '原动态已不存在')
        for (const lang of wanted) errors.push({ item, lang, reason })
        return false
      })
      if (group.length) grouped.set(id, group)
      else grouped.delete(id)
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
    if (!wanted.length) continue
    if (!grouped.has(item.post.id)) grouped.set(item.post.id, [])
    grouped.get(item.post.id).push({ item, post: item.post, wanted, targets })
  }
  let saved = 0
  const errors = []
  try {
    if (only) {
      progress(0, '重新读取动态')
      await reloadFailed(grouped, signal, errors)
    }
    const prepared = []
    for (const group of grouped.values()) {
      signal.throwIfAborted()
      const result = await prepareVersions(group, only ? null : cache, signal, targets => {
        progress(0, `翻译${targets.map(lang => languages[lang]).join('、')}（${prepared.length + 1}/${grouped.size}）`)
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
        let source, photo
        try {
          source = item.url ? await loadPhoto(item.url, only ? signal : undefined) : null
          photo = paintRegions(source, item)
        } catch (err) {
          signal.throwIfAborted()
          for (const lang of ready) errors.push({ item, lang, reason: '处理配图失败 · ' + err.message })
          continue
        }
        for (const lang of ready) {
          signal.throwIfAborted()
          let stage = '绘制动态'
          try {
            const { canvas, original } = lang === 'photo'
              ? { canvas: photo, original: source }
              : await renderCard(withComments({ ...item, post: versions.get(lang) }), photo, lang, source)
            stage = '保存文件'
            await output.save(targets.get(lang), canvas, original, signal)
            progress(++saved, '导出中')
          } catch (err) {
            signal.throwIfAborted()
            errors.push({ item, lang, reason: stage + '失败 · ' + err.message })
          }
        }
      }
    }
  } finally {
    await output.finish()
  }
  return { saved, errors }
}
