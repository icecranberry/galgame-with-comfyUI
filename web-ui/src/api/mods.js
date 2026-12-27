import { request } from './index.js'

const get = path => request('/mods' + path, { cache: 'no-store' })
const post = (path, body) => request('/mods' + path, {
  body, method: 'POST', headers: { 'X-Linshe-Mod': '1' },
})

export const active = () => get('/active')
export const editCode = command => post('/code', command)
export const codeLayouts = () => get('/code/layouts')
export const reviewCode = id => get('/code/review/' + encodeURIComponent(id))
export const modServices = (id, command) => {
  const path = '/code/services/' + encodeURIComponent(id)
  return command ? post(path, command) : get(path)
}
export const inspectTransfer = files => post('/transfer/inspect', { files })
export const inspectLocal = local => post('/local/inspect', { local })
export const inspectLocalTransfer = local => post('/transfer/inspect', { local })
export const refreshLocal = () => post('/local/refresh', {})
export const previewTransfer = data => post('/transfer/preview', data)
export const importTransfer = data => post('/transfer/apply', data)
export const discoverGithub = (page, refresh) => post('/github/discover', { page, refresh })
function readmeQuery({ repo, branch, repoId, updatedAt, fingerprint }) {
  return new URLSearchParams({ repo, branch, v: [repoId, updatedAt, fingerprint].join(':') })
}
export const githubReadme = (item, signal) => request('/mods/github/readme?' + readmeQuery(item), { signal })
export function githubReadmeImage(item, file) {
  const query = readmeQuery(item)
  query.set('file', file)
  return '/api/mods/github/readme-image?' + query
}
export const discardGithub = ticket => post('/github/discard', { ticket })
export const inspectGithub = ({ repo, repoId, fingerprint }, signal) => request('/mods/github/inspect', {
  method: 'POST', headers: { 'X-Linshe-Mod': '1' }, body: { repo, repoId, fingerprint }, signal,
})

export async function readTransfers(files) {
  if (!files.length || files.length > 144 || files.reduce((n, file) => n + file.size, 0) > 12 * 1024 * 1024) {
    throw Error('一次可选择 1–144 个文件，总计不超过 12 MiB')
  }
  return Promise.all(files.map(file => new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1])
    reader.onerror = () => reject(Error('读取失败，请重新选择文件'))
    reader.readAsDataURL(file)
  })))
}

export async function downloadTransfer(body, filename) {
  const source = body.local ? 'local' : body.github ? 'github' : 'transfer'
  const res = await fetch('/api/mods/' + source + '/export', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Linshe-Mod': '1' }, body: JSON.stringify(body),
  })
  if (!res.ok) throw Error((await res.json().catch(() => null))?.error || '导出失败，请刷新后重试')
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(await res.blob())
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10000)
}
export const simulateCode = input => post('/code/simulate', input)
export const list = () => get('')
export const manifest = id => get('/manifest/' + encodeURIComponent(id))
export const preview = command => post('/preview', command)
export const probe = input => post('/probe', input)
export const apply = command => post('/apply', command)
export const tools = () => get('/tools')
export const runTool = command => post('/tools', command)

export const planCode = packs => post('/code/plan', { packs })
export async function inspectFile(file, code = false) {
  if (code && file.size > 2500000) throw new Error('单个代码扩展 ZIP 不能超过 2.5 MB')
  if (!code && file.size > 260 * 1024) throw new Error('单个内容包不能超过 256 KiB，代码扩展请从「导入 Mod」选择 ZIP')
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1])
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsDataURL(file)
  })
  return post(code ? '/code/inspect' : '/inspect', { base64 })
}

export function chooseFile(accept, receive, multiple = false) {
  const picker = document.createElement('input')
  picker.type = 'file'
  picker.multiple = multiple
  picker.accept = accept
  picker.onchange = () => { if (picker.files?.length) receive(multiple ? Array.from(picker.files) : picker.files[0]) }
  picker.click()
}

export function downloadJson(filename, data) {
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 2000)
}
