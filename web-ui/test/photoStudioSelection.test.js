import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parse, compileScript } from '@vue/compiler-sfc'
import * as Vue from 'vue'
import * as dimensions from '../src/utils/photoStudioDimensions.js'
import * as imageUpload from '../src/utils/imageUpload.js'
import { createPhotoStudioBurst } from '../src/composables/photoStudioBurst.js'
import { STUDIO_OUTFIT_LABELS } from '../src/utils/studioWardrobe.js'
import { usePhotoStudio as createStudio } from '../src/composables/usePhotoStudio.js'
import { batchJob, batchSnapshot } from './helpers/photoStudioBatch.js'

// The mounted component runs without a mod runtime or a user avatar.
const studioBindings = {
  ...dimensions, userAvatar: Vue.ref(''), codeReady: Vue.ref(true),
  changeCounter: Vue.ref(0), filterStudioFrame: initial => initial,
}
const script = compileScript(parse(readFileSync(new URL('../src/views/PhotoStudioView.vue', import.meta.url), 'utf8')).descriptor, { id: 'studio-selection-test' })
const bindings = Object.entries(script.imports).filter(([, entry]) => entry.source !== 'vue').map(([name]) => name)
const code = script.content.replace(/import\s*\{([^}]+)\}\s*from\s*['"]vue['"]/g, (_, names) => `const { ${names} } = Vue`)
  .replace(/^import .* from .*$/gm, '').replace('export default', 'return')

test('image pasting shares pose upload, preserves text paste and only handles the open library', async t => {
  const listeners = new Map(), reads = [], calls = []
  const result = { posePrompt: 'character 1 raises both arms and smiles.', personCount: 1, imageUrl: '/images/photo_studio/pose-ref-test.png' }
  const globals = {
    document: { addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: (name, fn) => { if (listeners.get(name) === fn) listeners.delete(name) } },
    sessionStorage: { getItem: () => null, setItem() {} }, localStorage: { getItem: () => null, setItem() {} },
    FileReader: class { readAsDataURL(file) { reads.push(file); this.result = `data:${file.type || 'application/octet-stream'};base64,dGVzdA==`; this.onload() } },
  }
  for (const [name, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name)
    Object.defineProperty(globalThis, name, { configurable: true, value })
    t.after(() => { if (previous) Object.defineProperty(globalThis, name, previous); else delete globalThis[name] })
  }
  let finish
  const deps = { ...studioBindings, ...imageUpload, STUDIO_OUTFIT_LABELS,
    describePhotoStudioPose: (image, signal) => { calls.push({ image, signal }); return new Promise(resolve => { finish = resolve }) },
    usePhotoStudio: () => ({ batch: Vue.ref(null), catalog: Vue.ref([]), characters: Vue.ref([]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }), load: async () => {}, poll: async () => {} }),
  }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  await Vue.nextTick()
  const paste = listeners.get('paste')
  assert.equal(typeof paste, 'function')
  const file = { type: 'image/png', size: 42 }
  const event = clipboardData => ({ clipboardData, defaultPrevented: false, preventDefault() { this.defaultPrevented = true } })
  const picture = () => event({ items: [{ kind: 'file', type: 'image/png', getAsFile: () => file }] })
  const closed = picture()
  await paste(closed)
  assert.equal(closed.defaultPrevented, false)
  state.poseOpen.value = true
  const text = event({ items: [{ kind: 'string', type: 'text/plain' }], files: [] })
  await paste(text)
  assert.equal(text.defaultPrevented, false)
  const incoming = picture(), pending = paste(incoming)
  await new Promise(setImmediate)
  assert.equal(incoming.defaultPrevented, true)
  assert.equal(state.describingPose.value, true)
  await paste(picture())
  assert.equal(calls.length, 1, 'repeated image pasting must not start concurrent recognition')
  finish(result); await pending
  assert.deepEqual(state.customPose.value, result)
  assert.equal(state.poseId.value, 'custom-upload')
  assert.equal(state.duoPose.value, false, 'a recognized single-person image only uses the protagonist')
  const fallback = event({ items: [], files: [file] }), next = paste(fallback)
  const pairResult = { ...result, personCount: 2, posePrompt: 'character 1 holds the hand of character 2.' }
  await new Promise(setImmediate); finish(pairResult); await next
  assert.equal(state.duoPose.value, true, 'a recognized pair automatically enables the partner')
  assert.equal(state.shotInput().customPose.personCount, 2)
  assert.equal(fallback.defaultPrevented, true)
  assert.deepEqual(reads, [file, file])
  for (const type of ['', 'application/octet-stream']) {
    const phoneFile = { name: 'IMG_2026.JPG', type, size: 1024 }
    const target = { files: [phoneFile], value: 'phone-photo' }
    const pending = state.uploadPose({ target })
    assert.equal(target.value, '', 'the same phone photo can be selected again')
    await new Promise(setImmediate)
    assert.equal(calls.at(-1).image, 'data:image/jpeg;base64,dGVzdA==')
    finish(result); await pending
  }
  const phonePaste = event({ files: [{ name: 'photo.png', type: '', size: 1024 }] })
  const phonePending = paste(phonePaste)
  await new Promise(setImmediate)
  assert.equal(phonePaste.defaultPrevented, true)
  assert.equal(calls.at(-1).image, 'data:image/png;base64,dGVzdA==')
  finish(result); await phonePending
  app.unmount()
  assert.equal(listeners.has('paste'), false)
});

test('supplementary descriptions expand without a request, revise the saved image and preserve drafts on failure', async t => {
  const stored = new Map(), calls = [], fetches = []
  const original = { posePrompt: 'character 1 sits on a bench.', personCount: 1, imageUrl: '/images/photo_studio/pose-ref-test.png' }
  stored.set('photo-studio-custom-pose', JSON.stringify(original))
  let failure = false, focuses = 0, genericMime = false
  const file = { type: 'image/png', size: 42 }
  const globals = {
    localStorage: { getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value) },
    sessionStorage: { getItem: () => null, setItem() {} },
    fetch: async (url, options) => { fetches.push({ url, signal: options.signal }); return { ok: true, blob: async () => genericMime ? new Blob(['test'], { type: 'application/octet-stream' }) : file } },
    FileReader: class { readAsDataURL(value) { if (value !== file) assert.equal(value.type, 'image/avif'); this.result = 'data:image/png;base64,dGVzdA=='; this.onload() } },
  }
  for (const [name, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, name)
    Object.defineProperty(globalThis, name, { configurable: true, value })
    t.after(() => { if (previous) Object.defineProperty(globalThis, name, previous); else delete globalThis[name] })
  }
  const result = { ...original, posePrompt: 'character 1 raises the right hand.', personCount: 2 }
  const deps = { ...studioBindings, ...imageUpload, STUDIO_OUTFIT_LABELS,
    describePhotoStudioPose: async (image, signal, direction) => { calls.push({ image, signal, direction }); if (failure) throw new Error('识别失败'); return result },
    usePhotoStudio: () => ({ batch: Vue.ref(null), catalog: Vue.ref([]), characters: Vue.ref([]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }), load: async () => {}, poll: async () => {} }),
  }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount()); await Vue.nextTick()
  state.poseDescriptionInput.value = { focus() { focuses++ } }
  await state.revisePose()
  assert.equal(state.poseDescriptionOpen.value, true)
  assert.equal(focuses, 1)
  assert.equal(calls.length, 0)
  state.poseDescription.value = '  右手抬高  '
  assert.equal(JSON.parse(stored.get('photo-studio-custom-pose')).description, '  右手抬高  ')
  const pending = state.revisePose()
  assert.equal(state.describingPose.value, true)
  await state.revisePose(); await pending
  assert.equal(fetches.length, 1)
  assert.equal(fetches[0].url, original.imageUrl)
  assert.equal(calls[0].direction, '右手抬高')
  assert.equal(state.customPose.value.posePrompt, result.posePrompt)
  assert.equal(state.duoPose.value, true)
  assert.equal(state.poseId.value, 'custom-upload')
  failure = true
  state.poseDescription.value = '左手保持原位'
  await state.revisePose()
  assert.equal(state.customPose.value.posePrompt, result.posePrompt)
  assert.equal(state.poseDescription.value, '左手保持原位')
  assert.equal(state.poseUploadError.value, '识别失败')
  failure = false
  genericMime = true
  state.customPose.value.imageUrl = '/images/photo_studio/pose-ref-test.avif'
  await state.revisePose()
  assert.equal(state.poseUploadError.value, '')
  assert.equal(calls.at(-1).direction, '左手保持原位')
  await state.recognizePose(file)
  assert.equal(calls.at(-1).direction, '')
  assert.equal(state.poseDescriptionOpen.value, false)
  assert.equal(state.poseDescription.value, '')
});

test('uploaded pose prompts save immediately, restore across mounts and reach only the selected pose payload', async t => {
  const stored = new Map(), session = new Map()
  for (const [key, map] of [['localStorage', stored], ['sessionStorage', session]]) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value: { getItem: name => map.get(name) || null, setItem: (name, value) => map.set(name, value) } })
    t.after(() => { if (previous) Object.defineProperty(globalThis, key, previous); else delete globalThis[key] })
  }
  const upload = { posePrompt: 'character 1 raises the left arm, smiling beside a table.', personCount: 1, imageUrl: '/images/photo_studio/pose-ref-test.png' }
  stored.set('photo-studio-custom-pose', JSON.stringify(upload))
  session.set('photo-studio-selection', JSON.stringify({ poseId: 'custom-upload', characterId: 1 }))
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref([{ id: 'pose', posePrompt: 'standing', system: '单人' }]), characters: Vue.ref([{ id: 1, name: 'Alice' }]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  const mount = () => {
    let state
    const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
    const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
    app.mount({}); t.after(() => app.unmount()); return state
  }
  const state = mount()
  await Vue.nextTick()
  assert.equal(state.selectedPose.value.id, 'custom-upload', 'initial catalog loading must not reset a restored custom pose')
  assert.equal(state.shootDisabled.value, false)
  state.customPose.value.posePrompt = 'character 1 folds both arms and smiles.'
  assert.equal(JSON.parse(stored.get('photo-studio-custom-pose')).posePrompt, state.customPose.value.posePrompt)
  assert.deepEqual(state.shotInput().customPose, { posePrompt: state.customPose.value.posePrompt, personCount: 1 })
  state.customPose.value.personCount = 2
  assert.equal(state.duoPose.value, true)
  state.selectPose({ id: 'pose' })
  assert.equal(state.shotInput().customPose, undefined)
  assert.equal(state.customPose.value.personCount, 2, 'switching to a normal pose keeps the uploaded draft')
  state.poseId.value = 'custom-upload'
  state.persistSelection()
  const restored = mount()
  assert.equal(restored.customPose.value.posePrompt, 'character 1 folds both arms and smiles.')
  assert.equal(restored.poseId.value, 'custom-upload')
  restored.customPose.value.posePrompt = '   '
  assert.equal(restored.shootDisabled.value, true)
});

test('pose scrolling appends batches without losing selection, resets on filtering and stops when closed', async t => {
  const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: () => null, setItem() {} } })
  t.after(() => { if (oldStorage) Object.defineProperty(globalThis, 'sessionStorage', oldStorage); else delete globalThis.sessionStorage })
  const poses = Array.from({ length: 530 }, (_, index) => ({ id: `pose_${index}`, name: `姿势${index}`, category: '站姿', system: '单人', angle: '正面', group: '', posePrompt: 'standing' }))
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref(poses), characters: Vue.ref([]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  await Vue.nextTick()
  state.poseId.value = 'pose_10'
  state.poseOpen.value = true
  const root = { clientHeight: 400, scrollTop: 0, scrollHeight: 2000 }
  state.poseScrollRoot.value = root
  await Vue.nextTick()
  assert.equal(state.visiblePoses.value.length, 240)
  root.scrollTop = 1450
  state.checkPoseScroll()
  state.checkPoseScroll()
  root.scrollHeight = 4000
  await Vue.nextTick()
  assert.equal(state.visiblePoses.value.length, 480)
  assert.equal(root.scrollTop, 1450)
  assert.equal(state.poseId.value, 'pose_10')
  root.scrollTop = 3600
  state.checkPoseScroll()
  await Vue.nextTick()
  assert.equal(state.visiblePoses.value.length, 530)
  assert.equal(state.visiblePoseCount.value, 530)
  state.query.value = '姿势1'
  await Vue.nextTick()
  assert.equal(state.visiblePoseCount.value, 240)
  assert.equal(root.scrollTop, 0)
  assert.equal(state.poseId.value, 'pose_10')
  state.query.value = ''
  state.poseOpen.value = false
  await Vue.nextTick()
  root.scrollTop = 3600
  state.checkPoseScroll()
  await Vue.nextTick()
  assert.equal(state.visiblePoseCount.value, 240)
})

test('switching pose systems keeps system choices available and clears dependent filters', async t => {
  const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: () => null, setItem() {} } })
  t.after(() => { if (oldStorage) Object.defineProperty(globalThis, 'sessionStorage', oldStorage); else delete globalThis.sessionStorage })
  const poses = [
    { id: 'standing', name: '站立', system: '全身', category: '站姿', angle: '正面', posePrompt: 'standing' },
    { id: 'portrait', name: '半身', system: '半身', category: '可爱系', angle: '侧面', posePrompt: 'portrait' },
  ]
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref(poses), characters: Vue.ref([]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  await Vue.nextTick()
  assert.equal(state.systemFilter.value, '')
  state.systemFilter.value = '全身'
  await Vue.nextTick()
  assert.deepEqual(state.systemOptions.value.map(option => option.value).sort(), ['', '全身', '半身'])
  assert.deepEqual(state.categoryOptions.value.map(option => option.value), ['', '站姿'])
  state.categoryFilter.value = '站姿'; state.angleFilter.value = '正面'
  state.systemFilter.value = '半身'
  await Vue.nextTick()
  assert.equal(state.categoryFilter.value, '')
  assert.equal(state.angleFilter.value, '')
  assert.deepEqual(state.categoryOptions.value.map(option => option.value), ['', '可爱系'])
  assert.deepEqual(state.filteredPoses.value.map(pose => pose.id), ['portrait'])
  state.categoryFilter.value = '可爱系'
  state.systemFilter.value = ''
  await Vue.nextTick()
  assert.equal(state.categoryFilter.value, '')
  assert.equal(state.filteredPoses.value.length, 2)
})

test('both avatar and outfit entry points promote the selected partner to protagonist', async t => {
  const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: () => null, setItem() {} } })
  t.after(() => { if (oldStorage) Object.defineProperty(globalThis, 'sessionStorage', oldStorage); else delete globalThis.sessionStorage })
  const first = { id: 1, name: 'Alice' }, partner = { id: 2, name: 'Bella' }
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref([]), characters: Vue.ref([first, partner]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({})
  t.after(() => app.unmount())
  await Vue.nextTick()
  for (const choose of [() => state.selectOutfitCharacter(partner), () => state.selectOutfit(partner, 'casual')]) {
    state.characterId.value = first.id
    state.secondCharacterId.value = partner.id
    state.characterSlot.value = 'first'
    choose()
    assert.equal(state.characterId.value, partner.id)
    assert.equal(state.secondCharacterId.value, '')
    assert.equal(state.characterSlotNumber(partner), 1)
    assert.equal(state.characterSlotNumber(first), 0)
  }
})

test('background selection persists and sends only the preset ID or the frozen custom prompt', async t => {
  const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  const stored = new Map([['photo-studio-selection', JSON.stringify({ background: { source: 'library', id: 'bg-001', label: '晨雾松林' } })]])
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value) } })
  t.after(() => { if (oldStorage) Object.defineProperty(globalThis, 'sessionStorage', oldStorage); else delete globalThis.sessionStorage })
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, getPhotoStudioBackgrounds: async () => ({ entries: [{ id: 'bg-001', label: '包豪斯三原色', description: '红黄蓝色块', prompt: 'Bauhaus shapes' }] }), usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref([]), characters: Vue.ref([]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  await state.refreshSavedBackground()
  assert.equal(state.background.value.label, '包豪斯三原色')
  state.characterId.value = 1
  state.applyClothing({ slot: 'first', outfit: { tags: ['striped_shirt'], brief: '白色', customPrompt: 'white' } })
  assert.deepEqual(state.shotInput().clothingTags, ['striped_shirt'])
  assert.equal(state.shotInput().customClothingPrompt, 'white')
  assert.equal(Object.hasOwn(state.shotInput(), 'appearanceOverride'), false)
  assert.equal(state.shotInput().backgroundId, 'bg-001')
  assert.equal(state.shotInput().customBackgroundPrompt, '')
  state.background.value = { source: 'custom', label: '自定义背景', description: '雨夜', prompt: 'An old street on a rainy night.' }
  await Vue.nextTick()
  assert.equal(state.shotInput().backgroundId, '')
  assert.equal(state.shotInput().customBackgroundPrompt, 'An old street on a rainy night.')
  assert.deepEqual(JSON.parse(stored.get('photo-studio-selection')).background, state.background.value)
  state.background.value = null
  await Vue.nextTick()
  assert.equal(state.shotInput().backgroundId, '')
  assert.equal(state.shotInput().customBackgroundPrompt, '')
  assert.equal(JSON.parse(stored.get('photo-studio-selection')).background, null)
})


test('AI polishing defaults off and remembers either explicit choice across page mounts and fresh sessions', async t => {
  const oldSession = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  const oldLocal = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  t.after(() => {
    if (oldSession) Object.defineProperty(globalThis, 'sessionStorage', oldSession); else delete globalThis.sessionStorage
    if (oldLocal) Object.defineProperty(globalThis, 'localStorage', oldLocal); else delete globalThis.localStorage
  })
  const local = new Map()
  const session = new Map([['photo-studio-selection', JSON.stringify({ polishPrompt: true })]])
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: key => local.get(key) || null, setItem: (key, value) => local.set(key, value) } })
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: key => session.get(key) || null, setItem: (key, value) => session.set(key, value) } })
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref([]), characters: Vue.ref([]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  const mount = () => {
    let state
    const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
    const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
    app.mount({})
    return { state, app }
  }
  for (const [initial, next] of [[false, true], [true, false], [false, true]]) {
    const { state, app } = mount()
    try {
      assert.equal(state.polishPrompt.value, initial)
      assert.equal(state.shotInput().polishPrompt, initial)
      state.polishPrompt.value = next
      // Save synchronously, even if the window closes immediately after toggling.
      assert.equal(local.get('photo-studio-polish-enabled'), String(next))
      assert.equal(state.shotInput().polishPrompt, next)
      state.persistSelection()
      assert.equal(Object.hasOwn(JSON.parse(session.get('photo-studio-selection')), 'polishPrompt'), false)
    } finally { app.unmount() }
    session.clear()
  }
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem() { throw new Error('unavailable') }, setItem() { throw new Error('unavailable') } } })
  const { state, app } = mount()
  try {
    assert.equal(state.polishPrompt.value, false)
    assert.doesNotThrow(() => { state.polishPrompt.value = true })
  } finally { app.unmount() }
})


test('extra polish requirements persist and shutter collapses the editor without discarding the submitted draft', async t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  const stored = new Map([['photo-studio-selection', JSON.stringify({ polishInstruction: '柔和光线' })]])
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value) } })
  t.after(() => { if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous); else delete globalThis.sessionStorage })
  let finish, submitted
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, prepareCameraShutterSound() {}, playCameraShutterSound() {}, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref([{ id: 'pose', posePrompt: 'standing', system: '单人' }]), characters: Vue.ref([{ id: 1, name: 'Alice' }]), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {}, createBatch: input => { submitted = input; return new Promise(resolve => { finish = resolve }) },
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  assert.equal(state.polishInstruction.value, '柔和光线')
  assert.equal(state.polishSettingsOpen.value, false)
  state.characterId.value = 1; state.poseId.value = 'pose'; state.polishPrompt.value = true
  state.polishInstruction.value = '保持服装 tag'; state.polishSettingsOpen.value = true
  await Vue.nextTick()
  assert.equal(JSON.parse(stored.get('photo-studio-selection')).polishInstruction, '保持服装 tag')
  const shooting = state.shoot()
  assert.equal(state.polishSettingsOpen.value, false)
  assert.equal(submitted.input.polishInstruction, '保持服装 tag')
  assert.equal(state.polishInstruction.value, '保持服装 tag')
  finish(batchSnapshot(submitted)); await shooting
  state.polishSettingsOpen.value = true
  assert.equal(state.polishInstruction.value, '保持服装 tag')
})

test('the first shutter after enabling polish submits a new job and asynchronous failures remain visible', async t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: () => null, setItem() {} } })
  t.after(() => { if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous); else delete globalThis.sessionStorage })
  const batch = Vue.ref(null), jobs = Vue.ref([]), submissions = []
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, prepareCameraShutterSound() {}, playCameraShutterSound() {}, usePhotoStudio: () => ({
    batch, catalog: Vue.ref([{ id: 'pose', posePrompt: 'standing', system: '单人' }]), characters: Vue.ref([{ id: 1, name: 'Alice' }]), jobs, capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {}, createBatch: async request => { submissions.push(request); batch.value = batchSnapshot(request, { status: 'done' }) },
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  state.characterId.value = 1; state.poseId.value = 'pose'; state.polishPrompt.value = false
  await state.shoot()
  state.polishPrompt.value = true
  await state.shoot()
  assert.equal(submissions.length, 2)
  assert.equal(submissions[0].input.polishPrompt, false)
  assert.equal(submissions[1].input.polishPrompt, true)
  assert.notEqual(submissions[0].id, submissions[1].id)
  const error = 'AI 润色校验失败'
  const failed = batchJob(submissions[1], 1, { status: 'failed', stage: 'failed', error })
  batch.value = batchSnapshot(submissions[1], { status: 'failed', error, jobs: [failed], revision: 2 })
  jobs.value = [failed]
  await Vue.nextTick()
  assert.equal(state.lastFailure.value, 'AI 润色校验失败')
  await state.shoot()
  assert.equal(state.lastFailure.value, '')
  assert.equal(submissions.length, 3)
})

test('shooting slots migrate saved outfits and keep clothes and drafts across actor changes and remounts', async t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  const stored = new Map()
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value) } })
  t.after(() => { if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous); else delete globalThis.sessionStorage })
  const actors = [{ id: 1, name: 'Alice', outfitScenes: ['work', 'casual'] }, { id: 2, name: 'Bella', outfitScenes: ['work', 'home'] }]
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, usePhotoStudio: () => ({
    batch: Vue.ref(null), catalog: Vue.ref([{ id: 'pair', posePrompt: 'standing', system: '双人' }]), characters: Vue.ref(actors), jobs: Vue.ref([]), capability: Vue.ref({ available: true }),
    load: async () => {}, poll: async () => {},
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  const mount = () => {
    let state
    const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
    const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
    app.mount({})
    let mounted = true
    const unmount = () => { if (mounted) { app.unmount(); mounted = false } }
    t.after(unmount); return { state, unmount }
  }
  stored.set('photo-studio-selection', JSON.stringify({
    characterId: 1, secondCharacterId: 2, poseId: 'pair',
    characterOutfits: { 1: 'casual', 2: 'home', 3: 'sleep' },
    customOutfits: { 1: { tags: ['shirt'], brief: '', customPrompt: '' }, 2: { tags: ['skirt'], brief: '', customPrompt: '' } },
    clothingDrafts: { 1: { tags: [], brief: '旧草稿', customPrompt: '' } },
  }))
  const first = mount()
  await Vue.nextTick()
  assert.deepEqual(first.state.slotOutfits.value, { first: 'casual', second: 'home' })
  assert.deepEqual(first.state.customOutfits.value.first.tags, ['shirt'])
  assert.deepEqual(first.state.customOutfits.value.second.tags, ['skirt'])
  assert.equal(first.state.clothingDrafts.value.first.brief, '旧草稿')
  first.state.persistSelection()
  assert.equal(JSON.parse(stored.get('photo-studio-selection')).clothingBinding, 'slot')
  first.state.characterId.value = 1; first.state.secondCharacterId.value = 2; first.state.poseId.value = 'pair'
  first.state.slotOutfits.value = { first: 'casual', second: 'home' }
  const main = { tags: ['striped_shirt'], brief: '蓝色外套', customPrompt: 'blue coat' }
  const partner = { tags: ['skirt'], brief: '', customPrompt: '' }
  first.state.applyClothing({ slot: 'first', outfit: main })
  first.state.applyClothing({ slot: 'second', outfit: partner })
  assert.deepEqual(JSON.parse(stored.get('photo-studio-selection')).customOutfits, { first: main, second: partner })
  first.state.saveClothingDraft({ slot: 'first', outfit: { tags: [], brief: '还没翻译', customPrompt: '' } })
  first.state.saveClothingDraft({ slot: 'second', outfit: { tags: [], brief: '', customPrompt: '' } })
  first.state.selectOutfit(actors[0], 'casual')
  first.state.characterSlot.value = 'second'
  first.state.selectOutfit(actors[1], 'work')
  first.state.selectOutfit(actors[1], 'home')
  assert.deepEqual(first.state.customOutfits.value, { first: main, second: partner })
  first.unmount()
  const second = mount()
  await Vue.nextTick()
  assert.deepEqual(second.state.customOutfits.value, { first: main, second: partner })
  assert.deepEqual(second.state.clothingDrafts.value, {
    first: { tags: [], brief: '还没翻译', customPrompt: '' },
    second: { tags: [], brief: '', customPrompt: '' },
  })
  second.state.characterId.value = 1; second.state.secondCharacterId.value = 2
  assert.equal(second.state.shotInput().outfitScene, 'casual')
  assert.equal(second.state.shotInput().secondOutfitScene, 'home')
  assert.equal(second.state.shotInput().customClothingPrompt, 'blue coat')
  assert.deepEqual(second.state.shotInput().secondClothingTags, ['skirt'])
  // Promote the partner, then choose the former protagonist as partner: clothes stay put.
  second.state.characterSlot.value = 'first'
  second.state.selectOutfitCharacter(actors[1])
  assert.equal(second.state.secondCharacterId.value, '')
  assert.equal(second.state.shotInput().customClothingPrompt, 'blue coat')
  assert.deepEqual(second.state.shotInput().secondClothingTags, ['skirt'], 'random partner keeps the partner outfit')
  assert.equal(second.state.shotInput().outfitScene, 'work', 'missing wardrobe scene temporarily falls back')
  assert.equal(second.state.slotOutfits.value.first, 'casual', 'fallback preserves the slot preference')
  second.state.characterSlot.value = 'second'
  second.state.selectOutfitCharacter(actors[0])
  assert.deepEqual(second.state.shotInput().clothingTags, ['striped_shirt'])
  assert.deepEqual(second.state.shotInput().secondClothingTags, ['skirt'])
  assert.equal(second.state.clothingDrafts.value.first.brief, '还没翻译')
  second.state.characterSlot.value = 'first'
  second.state.selectOutfitCharacter(actors[0])
  assert.equal(second.state.shotInput().outfitScene, 'casual')
  for (const slot of ['first', 'second']) {
    second.state.characterSlot.value = slot
    second.state.selectRandomCharacter()
    assert.equal(second.state.randomSlotSelected.value, true)
  }
  await Vue.nextTick()
  assert.equal(second.state.shootDisabled.value, false, 'both random slots can shoot a pair pose')
  assert.equal(second.state.shootCharactersLabel.value, '随机主角 + 随机搭档')
  assert.deepEqual([second.state.shotInput().characterId, second.state.shotInput().secondCharacterId], [null, null])
  assert.deepEqual([second.state.shotInput().outfitScene, second.state.shotInput().secondOutfitScene], ['casual', 'home'])
  assert.deepEqual(second.state.customOutfits.value, { first: main, second: partner })
  assert.equal(second.state.clothingDrafts.value.first.brief, '还没翻译')
  second.state.persistSelection()
  const randomRestored = mount()
  await Vue.nextTick(); await Promise.resolve(); await Vue.nextTick()
  assert.equal(randomRestored.state.characterId.value, '', 'loading must preserve an explicitly random protagonist')
  assert.equal(randomRestored.state.secondCharacterId.value, '')
  assert.deepEqual(randomRestored.state.slotOutfits.value, { first: 'casual', second: 'home' })
  assert.deepEqual(randomRestored.state.customOutfits.value, { first: main, second: partner })
  assert.equal(randomRestored.state.clothingDrafts.value.first.brief, '还没翻译')
  second.state.characterSlot.value = 'first'
  second.state.selectOutfitCharacter(actors[0])
  assert.equal(second.state.randomSlotSelected.value, false)
  second.state.applyClothing({ slot: 'first', outfit: null })
  assert.deepEqual(JSON.parse(stored.get('photo-studio-selection')).customOutfits, { second: partner })
  assert.equal(Object.hasOwn(JSON.parse(stored.get('photo-studio-selection')).clothingDrafts, 'first'), false)
  assert.equal(second.state.characterOutfit({ id: 1, outfitScenes: ['work'] }), 'work')
})

test('polish-to-render SSE updates and late HTTP responses never replay the shutter effect', async t => {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage')
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { getItem: () => null, setItem() {} } })
  t.after(() => { if (previous) Object.defineProperty(globalThis, 'sessionStorage', previous); else delete globalThis.sessionStorage })
  const handlers = new Map()
  let submitted, finishPost, sounds = 0, posts = 0
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, prepareCameraShutterSound() {}, playCameraShutterSound() { sounds++ }, usePhotoStudio: () => createStudio({
    subscribe: (name, fn) => { handlers.set(name, fn); return () => handlers.delete(name) },
    apiClient: {
      getPhotoStudioCatalog: async () => ({ poses: [{ id: 'pose', posePrompt: 'standing', system: '单人' }] }),
      getPhotoStudioCharacters: async () => ({ characters: [{ id: 1, name: 'Alice' }] }),
      getPhotoStudioCapability: async () => ({ available: true }), getPhotoStudioJobs: async () => ({ jobs: [] }),
      createPhotoStudioBatch: input => { submitted = input; posts++; return new Promise(resolve => { finishPost = resolve }) },
    },
  }) }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  let state
  const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
  app.mount({}); t.after(() => app.unmount())
  await state.load(); await Vue.nextTick()
  state.characterId.value = 1; state.poseId.value = 'pose'; state.polishPrompt.value = true
  const shot = state.shoot()
  const running = batchJob(submitted, 1, { stage: 'polishing' })
  const accepted = batchSnapshot(submitted, { jobs: [running], revision: 2 })
  handlers.get('photo_studio_batch')({ batch: accepted })
  t.mock.timers.tick(1000)
  assert.equal(sounds, 0)
  for (const stage of ['polishing', 'polishing_retry', 'queued', 'generating', 'saving']) {
    handlers.get('photo_studio_progress')({ job: { ...running, stage } })
    await Vue.nextTick()
    assert.equal(state.activeJob.value.stage, stage)
    assert.equal(sounds, 0)
  }
  const done = { ...running, status: 'done', stage: 'done', output_url: '/images/photo_studio/result.png' }
  handlers.get('photo_studio_ready')({ job: done }); await Vue.nextTick()
  handlers.get('photo_studio_batch')({ batch: batchSnapshot(submitted, { jobs: [done], status: 'done', revision: 3 }) })
  assert.equal(sounds, 0)
  state.revealCurtainEnded({ animationName: 'studio-result-close-scope' })
  await state.revealPhoto(done.id)
  state.revealCurtainEnded({ animationName: 'studio-result-open-scope' })
  await Vue.nextTick()
  assert.equal(sounds, 1)
  finishPost({ batch: accepted }); await shot; await Vue.nextTick()
  handlers.get('photo_studio_ready')({ job: done }); await Vue.nextTick()
  handlers.get('photo_studio_progress')({ job: { ...done, status: 'running', stage: 'generating' } }); await Vue.nextTick()
  handlers.get('photo_studio_ready')({ job: done }); await Vue.nextTick()
  assert.equal(sounds, 1)
  assert.equal(posts, 1)
  assert.equal(state.currentPhoto.value.id, done.id)
  assert.equal(state.studio.batch.value.status, 'done')
})

async function mountBurstStudio(t) {
  t.mock.timers.enable({ apis: ['setTimeout', 'setInterval'] })
  const stored = new Map(), handlers = new Map(), posts = [], stopRequests = [], serverJobs = new Map()
  let serverBatch = null, sounds = 0, sidebarOpens = 0
  for (const key of ['sessionStorage', 'localStorage']) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value: { getItem: name => stored.get(name) || null, setItem: (name, value) => stored.set(name, value) } })
    t.after(() => { if (previous) Object.defineProperty(globalThis, key, previous); else delete globalThis[key] })
  }
  function updateBatch(index, fields, notify = true) {
    const { request } = posts[index]
    const revision = serverBatch?.id === request.id ? serverBatch.revision + 1 : 1
    serverBatch = batchSnapshot(request, { ...fields, revision, sequence: index + 1 })
    for (const job of serverBatch.jobs) serverJobs.set(job.id, job)
    if (notify) handlers.get('photo_studio_batch')({ batch: serverBatch })
    return serverBatch
  }
  function acknowledge(index, fields) {
    posts[index].resolve(updateBatch(index, fields, false))
  }
  const sessionScope = Vue.effectScope(true)
  t.after(() => sessionScope.stop())
  const sharedStudio = sessionScope.run(() => createStudio({
    subscribe: (name, fn) => { handlers.set(name, fn); return () => handlers.delete(name) },
    apiClient: {
      getPhotoStudioCatalog: async () => ({ poses: [{ id: 'pose', posePrompt: 'standing', system: '单人' }] }),
      getPhotoStudioCharacters: async () => ({ characters: [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }] }),
      getPhotoStudioCapability: async () => ({ available: true }),
      getPhotoStudioJobs: async () => ({ jobs: [...serverJobs.values()].reverse(), batch: serverBatch }),
      createPhotoStudioBatch: request => new Promise((resolve, reject) => {
        posts.push({ request, reject, resolve: batch => resolve({ batch }) })
      }),
      getPhotoStudioBatch: async id => {
        if (serverBatch?.id !== id) throw new Error('找不到这组连拍')
        return { batch: serverBatch }
      },
      stopPhotoStudioBatch: async id => {
        stopRequests.push(id)
        assert.equal(id, serverBatch?.id)
        const index = posts.findIndex(post => post.request.id === id)
        return { batch: updateBatch(index, { jobs: serverBatch.jobs, status: 'stopping' }, false) }
      },
    },
  }))
  const deps = { ...studioBindings, STUDIO_OUTFIT_LABELS, prepareCameraShutterSound() {}, playCameraShutterSound() { sounds++ }, usePhotoStudio: options => { assert.equal(options.persistent, true); return sharedStudio } }
  const component = new Function('Vue', ...bindings, code)(Vue, ...bindings.map(name => deps[name] || (name === 'createPhotoStudioBurst' ? (studio, options) => { const burst = createPhotoStudioBurst(studio, options); t.after(() => burst.dispose()); return burst } : {})))
  const mount = () => {
    let state
    const renderer = Vue.createRenderer({ createComment: () => ({}), insert() {}, remove() {}, parentNode() {}, nextSibling() {} })
    const app = renderer.createApp({ setup() { state = component.setup({}, { expose() {} }); return () => null } })
    app.provide('toggleMobileSidebar', () => { sidebarOpens++ })
    app.mount({})
    // Supply the CSS and image events absent from this setup-only renderer.
    const stopPresentation = Vue.watch(state.revealPhase, phase => {
      if (phase === 'closing') state.revealCurtainEnded({ animationName: 'studio-result-close-scope' })
      else if (phase === 'closed') void state.revealPhoto(state.revealPhotoId.value)
      else if (phase === 'opening') state.revealCurtainEnded({ animationName: 'studio-result-open-scope' })
    })
    let mounted = true
    const unmount = () => { if (mounted) { stopPresentation(); app.unmount(); mounted = false } }
    t.after(unmount)
    return { state, unmount }
  }
  const { state, unmount } = mount()
  await state.load(); await Vue.nextTick()
  state.poseId.value = 'pose'; state.characterId.value = ''
  const settle = async () => { await Vue.nextTick(); await Promise.resolve(); await Vue.nextTick() }
  return { state, posts, stopRequests, updateBatch, acknowledge, settle, stored, unmount, mount, serverJobs, sounds: () => sounds, sidebarOpens: () => sidebarOpens }
}

function finishedPhoto(request, index = 1) {
  const job = batchJob(request, index, { status: 'done', stage: 'done' })
  return { ...job, output_url: '/images/photo_studio/' + job.id + '.png' }
}

test('one batch submission freezes shooting settings and builds the deck from server snapshots', async t => {
  const { state, posts, updateBatch, acknowledge, settle, stored, sounds, sidebarOpens } = await mountBurstStudio(t)
  state.burstCount.value = 3
  state.polishPrompt.value = false
  const first = state.shoot()
  const request = posts[0].request
  acknowledge(0, { jobs: [batchJob(request)] })
  await first
  assert.equal(request.count, 3)
  assert.equal(request.input.characterId, null)
  state.polishPrompt.value = true
  state.polishInstruction.value = '保留服装'
  const photos = []
  for (let index = 1; index <= request.count; index++) {
    photos.push(finishedPhoto(request, index))
    const jobs = index < request.count ? [...photos, batchJob(request, index + 1)] : [...photos]
    const batch = updateBatch(0, { jobs, status: index < request.count ? 'running' : 'done' })
    await settle()
    assert.deepEqual(state.groupPhotos.value.map(photo => photo.id), photos.map(photo => photo.id))
    assert.equal(state.studio.batch.value.id, batch.id)
  }
  assert.equal(posts.length, 1)
  assert.equal(request.input.polishPrompt, false)
  assert.equal(request.input.polishInstruction, '')
  assert.equal(sounds(), 3)
  assert.equal(state.currentPhoto.value.id, photos[2].id)
  state.groupIndex.value = 0
  state.openPhoto(state.currentPhoto.value.output_url)
  assert.equal(state.lightboxImages.value.length, 3)
  assert.equal(state.lightboxIndex.value, 0)
  assert.equal(JSON.parse(stored.get('photo-studio-selection')).burstCount, 3)
  state.toggleMobileSidebar()
  assert.equal(sidebarOpens(), 1)

  state.burstCount.value = 1
  const next = state.shoot()
  const secondRequest = posts[1].request
  assert.equal(secondRequest.input.polishPrompt, true)
  assert.equal(secondRequest.input.polishInstruction, '保留服装')
  const photo = finishedPhoto(secondRequest)
  acknowledge(1, { jobs: [photo], status: 'done' })
  await next; await settle()
  assert.deepEqual(state.groupPhotos.value.map(item => item.id), [photo.id])
})

test('late submission acknowledgement does not overwrite a failed batch with completed photos', async t => {
  const { state, posts, updateBatch, settle } = await mountBurstStudio(t)
  state.burstCount.value = 10
  const pending = state.shoot()
  const request = posts[0].request
  const accepted = updateBatch(0, { jobs: [batchJob(request)] })
  const photo = finishedPhoto(request)
  const failed = batchJob(request, 2, { status: 'failed', stage: 'failed', error: '冲印失败' })
  updateBatch(0, { jobs: [photo, failed], status: 'failed', error: failed.error, currentJobId: failed.id })
  await settle()
  posts[0].resolve(accepted)
  await pending; await settle()
  assert.equal(posts.length, 1)
  assert.equal(state.burstRunning.value, false)
  assert.equal(state.lastFailure.value, '冲印失败')
  assert.deepEqual(state.groupPhotos.value.map(item => item.id), [photo.id])
})

test('rejected submission clears a queued stop and leaves the next batch stoppable', async t => {
  const { state, posts, stopRequests, updateBatch, settle } = await mountBurstStudio(t)
  state.burstCount.value = 5
  const pending = state.shoot()
  state.shoot()
  posts[0].reject(new Error('提交失败'))
  await pending; await settle()
  assert.equal(posts.length, 1)
  assert.deepEqual(stopRequests, [])
  assert.equal(state.lastFailure.value, '提交失败')
  assert.equal(state.shootDisabled.value, false)

  const next = state.shoot()
  assert.equal(state.canStopBurst.value, true)
  const request = posts[1].request
  posts[1].resolve(updateBatch(1, { jobs: [batchJob(request)] }, false))
  await next
  assert.equal(state.lastFailure.value, '')
  assert.equal(state.canStopBurst.value, true)
  assert.deepEqual(stopRequests, [])
})

test('stop during submission is sent once on SSE acceptance and survives a late POST response', async t => {
  const { state, posts, stopRequests, updateBatch, settle, sounds, unmount, mount } = await mountBurstStudio(t)
  state.burstCount.value = 3
  const pending = state.shoot()
  const request = posts[0].request
  assert.equal(state.shooting.value, true)
  state.poseId.value = ''
  assert.equal(state.canStopBurst.value, true)
  assert.equal(state.shootDisabled.value, false)
  state.shoot()
  assert.equal(state.shootDisabled.value, true)
  state.shoot()
  assert.deepEqual(stopRequests, [])
  unmount()

  const accepted = updateBatch(0, { jobs: [batchJob(request)] })
  await settle()
  assert.deepEqual(stopRequests, [request.id], 'SSE acceptance sends the queued stop before the POST returns')
  assert.equal(state.studio.batch.value.status, 'stopping')
  posts[0].resolve(accepted)
  await pending; await settle()
  assert.equal(state.studio.batch.value.status, 'stopping')

  const photo = finishedPhoto(request)
  updateBatch(0, { jobs: [photo], status: 'stopped' })
  await settle()
  const returning = mount()
  await returning.state.load(); await settle()
  assert.deepEqual(stopRequests, [request.id])
  assert.equal(posts.length, 1)
  assert.deepEqual(returning.state.groupPhotos.value.map(item => item.id), [photo.id])
  assert.equal(returning.state.lastFailure.value, '')
  assert.equal(sounds(), 1)
})

test('stopping a running print retains both photos and allows a fresh single shot', async t => {
  const { state, posts, stopRequests, updateBatch, acknowledge, settle, unmount, mount } = await mountBurstStudio(t)
  state.burstCount.value = 3
  const pending = state.shoot()
  const request = posts[0].request
  acknowledge(0, { jobs: [batchJob(request)] })
  await pending
  const photo = finishedPhoto(request)
  const second = batchJob(request, 2)
  updateBatch(0, { jobs: [photo, second] })
  await settle()
  unmount()

  const returning = mount()
  await returning.state.load(); await settle()
  assert.equal(returning.state.canStopBurst.value, true)
  await returning.state.shoot()
  assert.deepEqual(stopRequests, [request.id])
  assert.equal(returning.state.shootDisabled.value, true)
  assert.equal(returning.state.groupPhotos.value.length, 1)
  returning.unmount()

  const secondPhoto = finishedPhoto(request, 2)
  updateBatch(0, { jobs: [photo, secondPhoto], status: 'stopped' })
  await settle()
  const finished = mount()
  await finished.state.load(); await settle()
  assert.deepEqual(finished.state.groupPhotos.value.map(item => item.id), [photo.id, secondPhoto.id])
  assert.equal(finished.state.shootDisabled.value, false)
  finished.state.burstCount.value = 1
  const next = finished.state.shoot()
  assert.equal(finished.state.canStopBurst.value, false)
  assert.equal(finished.state.shootDisabled.value, true)
  const nextPhoto = finishedPhoto(posts[1].request)
  acknowledge(1, { jobs: [nextPhoto], status: 'done' })
  await next; await settle()
  assert.deepEqual(finished.state.groupPhotos.value.map(item => item.id), [nextPhoto.id])
})

test('a queued stop also takes effect when the POST is the first batch acknowledgement', async t => {
  const { state, posts, stopRequests, updateBatch, acknowledge, settle } = await mountBurstStudio(t)
  state.burstCount.value = 2
  const pending = state.shoot()
  const { request } = posts[0]
  state.shoot()
  acknowledge(0, { jobs: [] })
  await pending; await settle()
  assert.deepEqual(stopRequests, [request.id])
  assert.equal(state.studio.batch.value.status, 'stopping')
  updateBatch(0, { jobs: [], status: 'stopped' })
  await settle()
  assert.equal(state.shootDisabled.value, false)
  assert.equal(state.groupPhotos.value.length, 0)
})

test('leaving during a print keeps the submitted config and returning reuses the batch and selected photo', async t => {
  const { state, posts, updateBatch, acknowledge, settle, stored, unmount, mount } = await mountBurstStudio(t)
  state.burstCount.value = 3
  state.polishPrompt.value = true
  state.polishInstruction.value = '保留本次服装与动作'
  state.customOutfits.value.first = { tags: ['shirt'], brief: '', customPrompt: 'blue shirt' }
  const pending = state.shoot()
  const { request } = posts[0]
  unmount()
  acknowledge(0, { jobs: [batchJob(request)] })
  await pending
  const photos = [finishedPhoto(request), finishedPhoto(request, 2)]
  const last = batchJob(request, 3)
  updateBatch(0, { jobs: [...photos, last] })
  await settle()
  assert.equal(request.input.polishPrompt, true)
  assert.equal(request.input.polishInstruction, '保留本次服装与动作')
  assert.equal(request.input.characterId, null)
  assert.deepEqual(request.input.clothingTags, ['shirt'])
  assert.equal(request.input.customClothingPrompt, 'blue shirt')

  const returning = mount()
  await returning.state.load(); await settle()
  assert.equal(returning.state.canStopBurst.value, true, 'the final pending shot still exposes stop')
  assert.equal(returning.state.shootDisabled.value, false)
  assert.equal(returning.state.groupPhotos.value.length, 2)
  photos.push(finishedPhoto(request, 3))
  updateBatch(0, { jobs: photos, status: 'done' })
  await settle()
  assert.equal(returning.state.currentPhoto.value.id, photos[2].id)
  returning.state.groupIndex.value = 0
  returning.unmount()
  const finished = mount()
  await finished.state.load(); await settle()
  assert.equal(finished.state.groupIndex.value, 0)
  assert.deepEqual(finished.state.groupPhotos.value.map(item => item.id), photos.map(item => item.id))
  assert.deepEqual(JSON.parse(stored.get('photo-studio-group')), photos.map(item => item.id))
  assert.equal(posts.length, 1)
})

test('between shots the shutter can stop a batch with no photo in flight', async t => {
  const { state, posts, stopRequests, updateBatch, acknowledge, settle } = await mountBurstStudio(t)
  state.burstCount.value = 2
  const pending = state.shoot()
  const { request } = posts[0]
  acknowledge(0, { jobs: [batchJob(request)] })
  await pending
  const photo = finishedPhoto(request)
  updateBatch(0, { jobs: [photo] })
  await settle()
  assert.equal(state.activeJob.value, undefined)
  assert.equal(state.canStopBurst.value, true)
  await state.shoot()
  assert.deepEqual(stopRequests, [request.id])
  updateBatch(0, { jobs: [photo], status: 'stopped' })
  await settle()
  assert.equal(state.shootDisabled.value, false)
  assert.equal(state.groupPhotos.value.length, 1)
})

test('the batch request is capped at ten and the deck retains all ten photos', async t => {
  const { state, posts, acknowledge, settle } = await mountBurstStudio(t)
  state.burstCount.value = 99
  const pending = state.shoot()
  const { request } = posts[0]
  assert.equal(request.count, 10)
  const photos = Array.from({ length: request.count }, (_, index) => finishedPhoto(request, index + 1))
  acknowledge(0, { jobs: photos, status: 'done' })
  await pending; await settle()
  assert.equal(posts.length, 1)
  assert.equal(state.groupPhotos.value.length, 10)
  assert.equal(state.shootDisabled.value, false)
})

test('a new batch failing on its first photo leaves the previous photo available', async t => {
  const { state, posts, updateBatch, acknowledge, settle } = await mountBurstStudio(t)
  state.burstCount.value = 2
  const first = state.shoot()
  const { request } = posts[0]
  const photos = [finishedPhoto(request), finishedPhoto(request, 2)]
  acknowledge(0, { jobs: photos, status: 'done' })
  await first; await settle()
  state.burstCount.value = 1
  const next = state.shoot()
  const nextRequest = posts[1].request
  acknowledge(1, { jobs: [batchJob(nextRequest)] })
  await next
  const failed = batchJob(nextRequest, 1, { status: 'failed', stage: 'failed', error: '冲印失败' })
  updateBatch(1, { jobs: [failed], status: 'failed', error: failed.error })
  await settle()
  assert.equal(state.currentPhoto.value.id, photos[1].id)
  assert.ok(photos.every(photo => state.jobs.value.some(job => job.id === photo.id)))
  assert.equal(state.lastFailure.value, '冲印失败')
})

test('off-page polling catches missed completion and server progress without resubmitting', async t => {
  const { state, posts, updateBatch, acknowledge, settle, unmount } = await mountBurstStudio(t)
  state.burstCount.value = 2
  const pending = state.shoot()
  const { request } = posts[0]
  acknowledge(0, { jobs: [batchJob(request)] })
  await pending; await settle()
  unmount()
  const first = finishedPhoto(request)
  const second = batchJob(request, 2)
  updateBatch(0, { jobs: [first, second] }, false)
  t.mock.timers.tick(15000); await settle()
  assert.deepEqual(state.groupPhotos.value.map(item => item.id), [first.id])
  assert.equal(state.activeJob.value.id, second.id)
  const photo = finishedPhoto(request, 2)
  updateBatch(0, { jobs: [first, photo], status: 'done' }, false)
  t.mock.timers.tick(15000); await settle()
  assert.equal(state.groupPhotos.value.length, 2)
  assert.equal(posts.length, 1)
})

test('a batch failure off-page remains visible when returning', async t => {
  const { state, posts, updateBatch, acknowledge, settle, unmount, mount } = await mountBurstStudio(t)
  state.burstCount.value = 3
  const pending = state.shoot()
  const { request } = posts[0]
  acknowledge(0, { jobs: [batchJob(request)] })
  await pending
  unmount()
  const failed = batchJob(request, 1, { status: 'failed', stage: 'failed', error: '冲印失败' })
  updateBatch(0, { jobs: [failed], status: 'failed', error: failed.error })
  await settle()
  const returning = mount()
  await returning.state.load(); await settle()
  assert.equal(posts.length, 1)
  assert.equal(returning.state.lastFailure.value, '冲印失败')
  assert.equal(returning.state.shootDisabled.value, false)
})

test('the current stack survives history eviction while away from the studio', async t => {
  const { state, posts, acknowledge, settle, unmount, mount, serverJobs } = await mountBurstStudio(t)
  const pending = state.shoot()
  const photo = finishedPhoto(posts[0].request)
  acknowledge(0, { jobs: [photo], status: 'done' })
  await pending; await settle()
  unmount()
  serverJobs.clear()
  for (let i = 0; i < 30; i++) {
    const id = 'other-' + i
    serverJobs.set(id, { id, status: 'done', output_url: '/images/photo_studio/' + id + '.png' })
  }
  const returning = mount()
  await returning.state.load(); await settle()
  assert.equal(returning.state.jobs.value.some(job => job.id === photo.id), false)
  assert.equal(returning.state.groupPhotos.value.length, 1)
  assert.equal(returning.state.currentPhoto.value.id, photo.id)
})
