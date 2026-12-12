;(function () {
  const esc = value => window.HoloViews.escape(value)
  const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('')
  window.HoloCardStudio = function ({ state, call, accept, refresh, notice, selected }) {
    const modal = document.createElement('dialog')
    modal.id = 'card-studio'
    modal.setAttribute('aria-labelledby', 'card-studio-title')
    const viewer = document.createElement('dialog')
    viewer.id = 'card-studio-viewer'
    viewer.setAttribute('aria-labelledby', 'card-studio-viewer-title')
    const formEditor = document.createElement('dialog')
    formEditor.id = 'card-form-editor'
    formEditor.setAttribute('aria-labelledby', 'card-form-title')
    const clearDialog = document.createElement('dialog')
    clearDialog.id = 'card-studio-clear'
    clearDialog.setAttribute('aria-labelledby', 'card-studio-clear-title')
    document.getElementById('game').append(modal, viewer, formEditor, clearDialog)
    let savingForm = false
    let data, work, selection, savedSelection, busy = false, timer, trigger, error = '', viewerTrigger, modelStage
    let openVersion = 0, queuedSettings, savingSettings = Promise.resolve()
    const pending = () => busy || work?.job?.status === 'pending'
    const compatible = () => work && ['characterId', 'seriesId', 'rarity', 'formPrefix'].every(key => work.card[key] === selection[key])
    const hasArtwork = () => compatible() && (work.subjectUrl || work.backgroundUrl)
    const ready = () => compatible() && work.subjectUrl && (selection.rarity !== 'UR' || work.backgroundUrl)
    let dropdown = null
    const choices = () => ({
      formPrefix: data.forms.map(x => [x, x]), characterId: data.actors.map(x => [x.id, x.name]),
      rarity: data.rarities.map(x => [x, x]), seriesId: state().series.filter(s => s.size < 1000).map(x => [x.id, x.name]),
    })
    const selectedLabel = field => choices()[field].find(([value]) => value === selection[field])?.[1] || '请选择'
    const normalizeSearch = value => String(value || '').normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, '')
    const fuzzyScore = (label, query) => {
      const text = normalizeSearch(label), needle = normalizeSearch(query)
      if (!needle) return 0
      const exact = text.indexOf(needle)
      if (exact >= 0) return exact === 0 ? 0 : 20 + exact
      let cursor = 0, first = -1
      for (const char of needle) {
        cursor = text.indexOf(char, cursor)
        if (cursor < 0) return Infinity
        if (first < 0) first = cursor
        cursor += 1
      }
      return 100 + first + (text.length - needle.length)
    }
    const selectField = (name, label) => `<div class="card-studio-field"><div class="card-studio-field-heading"><span id="studio-label-${name}">${label}</span>${name === 'formPrefix' ? '<button type="button" class="card-studio-add-form" data-card-action="add-form" aria-label="新增卡型">＋ 新增</button>' : ''}</div>
      ${name === 'characterId'
        ? `<input type="text" class="card-studio-select card-studio-character-input" data-select="${name}" role="combobox" aria-labelledby="studio-label-${name}" aria-haspopup="listbox" aria-expanded="false" aria-autocomplete="list" autocomplete="off" value="${esc(selectedLabel(name))}">`
        : `<button type="button" class="card-studio-select" data-select="${name}" aria-labelledby="studio-label-${name} studio-value-${name}" aria-haspopup="listbox" aria-expanded="false"><span id="studio-value-${name}">${esc(selectedLabel(name))}</span><i aria-hidden="true"></i></button>`}</div>`
    async function closeDropdown(restoreFocus = false) {
      const current = dropdown
      if (!current) return
      dropdown = null
      current.cleanup?.()
      if (current.field === 'characterId' && current.trigger.isConnected) current.trigger.value = selectedLabel(current.field)
      current.trigger.setAttribute('aria-expanded', 'false')
      current.trigger.removeAttribute('aria-controls')
      current.trigger.removeAttribute('aria-activedescendant')
      current.menu.classList.add('is-closing')
      current.menu.setAttribute('aria-hidden', 'true')
      current.menu.removeAttribute('id')
      for (const option of current.menu.children) option.removeAttribute('id')
      if (restoreFocus && current.trigger.isConnected) current.trigger.focus({ preventScroll: true })
      await new Promise(resolve => setTimeout(resolve, 300))
      current.menu.remove()
    }
    function openDropdown(button, editing = false) {
      if (pending()) return
      if (dropdown?.trigger === button) {
        if (button.dataset.select !== 'characterId') void closeDropdown(true)
        return
      }
      void closeDropdown()
      const field = button.dataset.select, items = choices()[field]
      if (!items.length) return
      const menu = document.createElement('div')
      menu.id = `studio-options-${field}`; menu.className = 'card-studio-options'
      menu.setAttribute('role', 'listbox'); menu.setAttribute('aria-labelledby', `studio-label-${field}`); menu.tabIndex = -1
      modal.append(menu)
      button.setAttribute('aria-expanded', 'true'); button.setAttribute('aria-controls', menu.id)
      const current = dropdown = { trigger: button, menu, field, items, active: 0, search: '' }
      let typeahead = '', searchAt = 0
      function position() {
        if (dropdown !== current) return
        const bounds = modal.getBoundingClientRect(), rect = button.getBoundingClientRect()
        const below = bounds.bottom - rect.bottom - 16, above = rect.top - bounds.top - 16
        const upward = below < 180 && above > below
        const height = Math.min(280, Math.max(80, upward ? above : below))
        const width = Math.min(Math.max(rect.width, 180), bounds.width - 26)
        menu.style.width = `${width}px`; menu.style.maxHeight = `${height}px`
        menu.style.left = `${Math.max(8, Math.min(rect.left - bounds.left - modal.clientLeft, bounds.width - width - 14))}px`
        menu.style.top = `${upward ? rect.top - bounds.top - modal.clientTop - Math.min(menu.scrollHeight, height) - 6 : rect.bottom - bounds.top - modal.clientTop + 6}px`
      }
      function filteredItems() {
        if (field !== 'characterId') return items
        return items.map((item, index) => ({ item, index, score: fuzzyScore(item[1], current.search) }))
          .filter(entry => Number.isFinite(entry.score)).sort((a, b) => a.score - b.score || a.index - b.index).map(entry => entry.item)
      }
      function renderOptions() {
        current.items = filteredItems()
        if (!current.items.length) {
          menu.innerHTML = '<div class="card-studio-options-empty" role="option" aria-disabled="true">没有匹配的角色</div>'
          menu.removeAttribute('aria-activedescendant')
          button.removeAttribute('aria-activedescendant')
          position()
          return
        }
        menu.innerHTML = current.items.map(([value, label], i) => `<div id="studio-option-${field}-${i}" role="option" aria-selected="${value === selection[field]}" data-option="${i}"><span>${esc(label)}</span><i aria-hidden="true">${value === selection[field] ? '✓' : ''}</i></div>`).join('')
        const selected = current.items.findIndex(([value]) => value === selection[field])
        current.active = !current.search && selected >= 0 ? selected : 0
        position(); highlight(current.active)
      }
      function highlight(index) {
        if (!current.items.length) return
        current.active = Math.max(0, Math.min(current.items.length - 1, index))
        Array.from(menu.children).forEach((option, i) => option.classList.toggle('is-focused', i === current.active))
        ;(field === 'characterId' ? button : menu).setAttribute('aria-activedescendant', menu.children[current.active].id)
        menu.children[current.active].scrollIntoView({ block: 'nearest' })
      }
      async function choose(index) {
        if (dropdown !== current || pending()) return
        if (!current.items[index]) return
        selection[field] = current.items[index][0]; error = ''
        saveSettings()
        await closeDropdown(true)
        if (!modal.open) return
        render(); modal.querySelector(`[data-select="${field}"]`)?.focus({ preventScroll: true })
      }
      function setSearch(value) {
        if (field !== 'characterId' || dropdown !== current) return
        current.search = value
        renderOptions()
      }
      current.setSearch = setSearch
      // Keep keyboard focus in the combobox while choosing with a pointer.
      menu.addEventListener('mousedown', event => { if (field === 'characterId') event.preventDefault() })
      menu.addEventListener('click', event => {
        const option = event.target.closest('[data-option]')
        if (option) void choose(Number(option.dataset.option))
      })
      menu.addEventListener('keydown', event => {
        if (event.key === 'Tab') { void closeDropdown(true); return }
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); void closeDropdown(true); return }
        if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(event.key)) {
          event.preventDefault()
          if (event.key === 'Enter' || event.key === ' ') { void choose(current.active); return }
          highlight(event.key === 'Home' ? 0 : event.key === 'End' ? current.items.length - 1 : current.active + (event.key === 'ArrowDown' ? 1 : -1))
        } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
          typeahead = (Date.now() - searchAt < 800 ? typeahead : '') + event.key.toLocaleLowerCase(); searchAt = Date.now()
          const index = items.findIndex(([, label]) => label.toLocaleLowerCase().startsWith(typeahead))
          if (index >= 0) highlight(index)
        }
      })
      const triggerKeydown = event => {
        if (dropdown !== current) return
        if (event.isComposing || event.keyCode === 229) return
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); void closeDropdown(true); return }
        if (event.key === 'Tab') { void closeDropdown(); return }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault(); event.stopPropagation()
          if (!current.items.length) return
          highlight(current.active + (event.key === 'ArrowDown' ? 1 : -1))
        } else if (event.key === 'Enter') {
          event.preventDefault(); event.stopPropagation(); void choose(current.active)
        }
      }
      if (field === 'characterId') button.addEventListener('keydown', triggerKeydown)
      const blur = event => { if (dropdown === current && !menu.contains(event.relatedTarget)) void closeDropdown() }
      if (field === 'characterId') button.addEventListener('blur', blur)
      current.cleanup = () => {
        button.removeEventListener('keydown', triggerKeydown)
        button.removeEventListener('blur', blur)
      }
      renderOptions()
      if (field === 'characterId') {
        button.focus({ preventScroll: true })
        if (!editing) button.select()
      } else menu.focus({ preventScroll: true })
    }
    async function dismiss(target) {
      if (!target.open || target.classList.contains('is-closing')) return
      target.classList.add('is-closing')
      await new Promise(resolve => setTimeout(resolve, 300))
      target.close()
      target.classList.remove('is-closing')
      if (target === viewer) {
        modelStage?.dispose()
        modelStage = null
        target.replaceChildren()
        viewerTrigger?.focus({ preventScroll: true })
      }
      else if (target === formEditor) modal.querySelector('[data-card-action=add-form]')?.focus({ preventScroll: true })
      else if (target === clearDialog) modal.querySelector('[data-card-action=clear]')?.focus({ preventScroll: true })
      else if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
    function openFormEditor() {
      if (pending() || formEditor.open) return
      void closeDropdown()
      formEditor.innerHTML = `<header class="sheet-head"><h2 id="card-form-title">新增卡型</h2><button type="button" class="utility" data-form-close aria-label="关闭新增卡型">×</button></header>
        <div class="card-form-fields">
          <label class="card-studio-field"><span>卡型名称</span><input class="card-studio-select" name="name" required maxlength="16" placeholder="例如：星旅型" autocomplete="off"></label>
          <label class="card-studio-field"><span>卡型描述</span><textarea class="card-studio-select" name="description" required maxlength="1200" rows="5" placeholder="描述这一卡型的服饰、配饰、气质或场景特征…"></textarea></label>
          <p class="card-studio-error" role="alert"></p>
          <footer><button type="button" class="plain" data-form-close>取消</button><button type="button" class="primary" data-form-save>保存并选用</button></footer>
        </div>`
      formEditor.showModal()
      formEditor.querySelector('input').focus()
    }
    async function saveForm() {
      if (savingForm) return
      const name = formEditor.querySelector('[name=name]').value.trim()
      const description = formEditor.querySelector('[name=description]').value.trim()
      const feedback = formEditor.querySelector('[role=alert]')
      if (!name || !description) { feedback.textContent = '请填写卡型名称与描述'; return }
      savingForm = true; feedback.textContent = ''
      for (const control of formEditor.querySelectorAll('input,textarea,button')) control.disabled = true
      formEditor.setAttribute('aria-busy', 'true')
      const submit = formEditor.querySelector('[data-form-save]'); submit.textContent = '正在保存…'
      try {
        const response = await call('/card-studio/forms', { name, description, requestId: state().actionToken })
        accept(response.state)
        data.forms = response.forms; data.customForms = response.customForms
        selection.formPrefix = response.form.name; error = ''
        saveSettings()
        render()
        await dismiss(formEditor)
        modal.querySelector('[data-select=formPrefix]')?.focus({ preventScroll: true })
      } catch (e) { feedback.textContent = e.message }
      finally {
        savingForm = false; formEditor.removeAttribute('aria-busy')
        for (const control of formEditor.querySelectorAll('input,textarea,button')) control.disabled = false
        submit.textContent = '保存并选用'
      }
    }
    formEditor.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target.matches('input') && !event.isComposing) { event.preventDefault(); void saveForm() }
    })
    formEditor.addEventListener('cancel', event => { event.preventDefault(); if (!savingForm) void dismiss(formEditor) })
    formEditor.addEventListener('click', event => {
      if (event.target.closest('[data-form-save]')) { void saveForm(); return }
      if (!savingForm && (event.target === formEditor || event.target.closest('[data-form-close]'))) void dismiss(formEditor)
    })
    async function close() {
      if (busy || !modal.open || modal.classList.contains('is-closing')) return
      clearTimeout(timer)
      openVersion++
      void closeDropdown()
      await dismiss(modal)
      modal.replaceChildren()
    }
    function layer(part, title) {
      const url = compatible() ? work[part === 'subject' ? 'subjectUrl' : 'backgroundUrl'] : ''
      const requirement = part === 'subject' ? 'subjectExtra' : 'backgroundExtra'
      const field = `<label class="card-studio-extra"><span>${title}额外要求</span><textarea name="${requirement}" rows="2" maxlength="1200" placeholder="${part === 'subject' ? '服饰、姿势、神情或道具…' : '场景、光线或环境细节…'}">${esc(selection[requirement] || '')}</textarea></label>`
      const generateButton = `<button class="plain card-studio-generate" data-card-action="${part}">${url ? '重新生成' : '生成'}${title}<span aria-hidden="true">↗</span></button>`
      const tools = url ? `<div class="card-studio-tools"><details><summary>额外要求</summary>${field}</details>${generateButton}</div>` : field + (hasArtwork() ? generateButton : '')
      return `<section class="card-studio-layer${url ? ' is-ready' : ''}"><header><h3>${title}</h3></header>
        ${tools}
        <div class="card-studio-art${url ? ' has-image' : ''}">${url ? `<button data-card-action="view-${part}" aria-label="查看${title}原图"><img src="${esc(url)}" alt="${esc(work.card.name)}${title}"><span>查看原图</span></button>` : `<div class="card-studio-empty"><b>${selection.rarity}</b><span>生成后预览${title}</span></div>`}</div></section>`
    }
    function render() {
      const scrollTop = modal.querySelector('.card-studio-body')?.scrollTop || 0
      const layered = selection.rarity === 'UR'
      const artwork = hasArtwork()
      modal.innerHTML = `<header class="sheet-head"><h2 id="card-studio-title">卡牌制作器</h2><div class="card-studio-header-actions"><button class="plain" data-card-action="clear">清空草稿</button><button class="utility" data-card-action="close" aria-label="关闭卡牌制作器">×</button></div></header>
        <div class="card-studio-body">
          <div class="card-studio-selection">
            ${selectField('formPrefix', '卡型')}${selectField('characterId', '角色')}
            ${selectField('rarity', '等级')}${selectField('seriesId', '加入系列')}
          </div>
          ${data.customForms?.find(form => form.name === selection.formPrefix) ? `<details class="card-studio-form-description"><summary>卡型描述</summary><p>${esc(data.customForms.find(form => form.name === selection.formPrefix).description)}</p></details>` : ''}
          ${compatible() ? `<p class="card-studio-card-name">${esc(work.card.name)}</p>` : ''}
          <div class="card-studio-layers${layered ? ' has-background' : ''}">${layer('subject', selection.rarity === 'SSR' ? '插画' : '立绘')}${layered ? layer('background', '背景') : ''}</div>
        </div>
        <footer class="card-studio-footer"><div class="card-studio-feedback"><p class="card-studio-status" role="status" aria-live="polite"></p><p class="card-studio-error" role="alert"></p></div><div class="card-studio-actions">
          <button class="plain" data-card-action="preview">预览卡面</button>
          <button class="primary" data-card-action="${artwork ? 'publish' : 'card'}"><span>${artwork ? '确认加入图鉴' : '生成卡面'}</span><i class="chevrons" aria-hidden="true"></i></button>
        </div></footer>`
      for (const image of modal.querySelectorAll('img')) image.addEventListener('error', () => {
        error = '图片加载失败，可点击「查看原图」重试，或重新生成。'; updateStatus()
      })
      modal.querySelector('.card-studio-body').scrollTop = scrollTop
      modal.querySelector('.card-studio-body').addEventListener('scroll', () => { void closeDropdown() }, { passive: true })
      if (modal.open) modal.querySelector('.card-studio-layers').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
      updateStatus()
    }
    function updateStatus() {
      const locked = pending()
      modal.setAttribute('aria-busy', String(locked))
      for (const control of modal.querySelectorAll('textarea,button,input')) control.disabled = locked
      modal.querySelector('[data-card-action=close]').disabled = busy
      modal.querySelector('[data-card-action=clear]').disabled = busy || !(work || savedSelection)
      const publish = modal.querySelector('[data-card-action=publish]')
      if (publish) publish.disabled = locked || !ready()
      const status = modal.querySelector('.card-studio-status')
      status.textContent = locked ? work?.job?.status === 'pending' ? `${work.job.phase || '正在制作图片'}，请在此等待…` : '正在提交…' : ''
      status.classList.toggle('is-working', locked)
      modal.querySelector('.card-studio-error').textContent = error || work?.job?.error || ''
    }
    function saveSettings() {
      queuedSettings = { ...selection, cardId: work?.id ?? null }
      savingSettings = savingSettings.then(async () => {
        if (!queuedSettings) return
        const fields = queuedSettings
        queuedSettings = null
        try {
          await call('/card-studio/draft', fields)
          savedSelection = fields
          if (modal.open) updateStatus()
        } catch (e) { notice(e.message || '草稿保存失败') }
      })
    }
    function selectedFields(saved) {
      const series = state().series.filter(item => item.size < 1000)
      return {
        characterId: data.actors.find(actor => actor.id === saved?.characterId)?.id ?? data.actors[0].id,
        seriesId: series.find(item => item.id === saved?.seriesId)?.id ?? series.find(item => item.id === selected())?.id ?? series[0].id,
        rarity: data.rarities.includes(saved?.rarity) ? saved.rarity : 'SR',
        formPrefix: data.forms.includes(saved?.formPrefix) ? saved.formPrefix : data.forms[0],
        subjectExtra: saved?.subjectExtra || '', backgroundExtra: saved?.backgroundExtra || '',
      }
    }
    function openClear() {
      if (busy || clearDialog.open || !(work || savedSelection)) return
      void closeDropdown()
      clearDialog.innerHTML = `<header class="sheet-head"><h2 id="card-studio-clear-title">清空草稿</h2><button type="button" class="utility" data-clear-cancel aria-label="关闭确认">×</button></header>
        <div class="card-form-fields"><p class="card-studio-clear-copy">${work?.job?.status === 'pending' ? '清空后会停止本次生成，并移除当前草稿。' : '清空后会移除当前草稿及其素材。'}</p>
        <p class="card-studio-error" role="alert"></p><footer><button type="button" class="plain" data-clear-cancel autofocus>返回</button><button type="button" class="primary" data-clear-confirm>确认清空</button></footer></div>`
      clearDialog.showModal()
    }
    clearDialog.addEventListener('cancel', event => { event.preventDefault(); if (!busy) void dismiss(clearDialog) })
    clearDialog.addEventListener('click', async event => {
      if (busy) return
      if (event.target === clearDialog || event.target.closest('[data-clear-cancel]')) return dismiss(clearDialog)
      if (!event.target.closest('[data-clear-confirm]')) return
      busy = true
      clearTimeout(timer)
      openVersion++
      const confirm = clearDialog.querySelector('[data-clear-confirm]')
      confirm.disabled = true
      try {
        await savingSettings
        await call('/card-studio/clear', { cardId: work?.id ?? null })
        work = null; savedSelection = null; error = ''
        selection = selectedFields(null)
        render()
        await dismiss(clearDialog)
      } catch (e) {
        clearDialog.querySelector('[role=alert]').textContent = e.message
        if (work?.job?.status === 'pending') poll()
      } finally {
        busy = false; confirm.disabled = false; updateStatus()
        if (!clearDialog.open) modal.querySelector('[data-select]')?.focus({ preventScroll: true })
      }
    })
    async function open(node) {
      if (modal.open || busy) return
      busy = true
      trigger = node || document.activeElement
      try {
        await savingSettings
        data = await call('/card-studio')
        if (!data.actors.length || !state().series.some(s => s.size < 1000)) throw Error('请先准备可用角色和未满的系列')
        work = data.work
        savedSelection = data.selection
        selection = selectedFields(savedSelection)
        openVersion++
        error = ''; busy = false
        render(); modal.showModal()
        if (work?.job?.status === 'pending') poll()
        modal.querySelector('[data-select]')?.focus()
      } catch (e) { notice(e.message) }
      finally { busy = false }
    }
    function poll() {
      clearTimeout(timer)
      const version = openVersion
      timer = setTimeout(async () => {
        if (openVersion !== version) return
        try {
          const response = await call('/card-studio/work')
          if (openVersion !== version) return
          if (response.work?.id !== work?.id) selection = selectedFields(response.selection)
          savedSelection = response.selection
          work = response.work; error = ''
          if (work?.job?.status === 'pending') { updateStatus(); poll() }
          else render()
        } catch (e) {
          if (openVersion !== version) return
          error = `暂未取得生成结果：${e.message}。正在重新连接…`
          updateStatus(); poll()
        }
      }, 1500)
    }
    async function generate(part) {
      busy = true; error = ''; updateStatus()
      const generationId = newId()
      try {
        await savingSettings
        const response = await call('/card-studio/generate', { ...selection, part, generationId })
        work = response.work
        savedSelection = response.selection
        busy = false; render()
        if (work?.job?.status === 'pending') poll()
      } catch (e) {
        error = e.message
        // A response can be lost after the server has accepted the generation.
        // Reconnect to the job in this window before attempting another generation.
        try {
          const response = await call('/card-studio/work')
          if (response.work?.job?.id === generationId) {
            work = response.work
            savedSelection = response.selection
            error = ''
            if (work.job.status === 'pending') poll()
            render()
          }
        } catch {}
      } finally { busy = false; updateStatus() }
    }
    async function view(title, load, label, trigger = document.activeElement) {
      viewerTrigger = trigger
      viewer.innerHTML = `<header class="sheet-head"><h2 id="card-studio-viewer-title">${title}</h2><div><button class="plain" data-image-zoom aria-pressed="false" disabled>原始尺寸</button><button class="utility" data-image-close aria-label="关闭预览">×</button></div></header>
        <div class="card-studio-image-scroll"></div><p class="card-studio-image-size" role="status">正在加载…</p>`
      const viewport = viewer.querySelector('.card-studio-image-scroll')
      const status = viewer.querySelector('[role=status]')
      const zoom = viewer.querySelector('[data-image-zoom]')
      zoom.onclick = () => {
        const actual = viewport.classList.toggle('actual-size')
        zoom.textContent = actual ? '适应窗口' : '原始尺寸'
        zoom.setAttribute('aria-pressed', String(actual))
      }
      viewer.querySelector('[data-image-close]').onclick = () => dismiss(viewer)
      viewer.showModal()
      try {
        const media = await load()
        if (!viewer.open || !viewport.isConnected || viewer.classList.contains('is-closing')) return
        viewport.append(media)
        zoom.disabled = false
        status.textContent = `${media.naturalWidth ?? media.width} × ${media.naturalHeight ?? media.height} · ${label}`
      } catch (e) { status.textContent = e.message || '预览加载失败，请重试。' }
    }
    function viewLayer(part) {
      const subject = part === 'subject'
      const url = work[subject ? 'subjectUrl' : 'backgroundUrl']
      const title = subject ? '立绘原图' : '背景原图'
      const image = new Image()
      image.alt = work.card.name + title
      image.src = url
      return view(title, async () => { await image.decode(); return image }, '原始图片')
    }
    async function preview() {
      if (!compatible()) {
        busy = true; error = ''; updateStatus()
        try {
          await savingSettings
          const draft = await call('/card-studio/preview', selection)
          work = draft.work
          savedSelection = draft.selection
          render()
        } catch (e) { error = e.message; return }
        finally { busy = false; updateStatus() }
      }
      const { card, subjectUrl, backgroundUrl } = work
      const portrait = subjectUrl || card.characterPortrait || card.cutoutUrl
      const fullArt = card.rarity === 'UR' || card.rarity === 'SSR'
      const layout = card.rarity === 'SSR' && subjectUrl ? 'scene' : fullArt ? 'layered' : 'cutout'
      const print = {
        ...card, artLayout: layout, artStatus: ready() ? 'ready' : card.artStatus,
        artUrl: layout === 'layered' ? backgroundUrl || card.seriesArt : portrait,
        sceneSubjectUrl: layout === 'layered' ? portrait : '',
        cutoutUrl: layout !== 'scene' ? portrait : '',
      }
      viewerTrigger = modal.querySelector('[data-card-action=preview]')
      viewer.innerHTML = `<header class="sheet-head"><h2 id="card-studio-viewer-title">卡牌预览</h2><div><button class="plain" data-card-flip disabled>翻面</button><button class="utility" data-image-close aria-label="关闭预览">×</button></div></header>
        <div class="card-studio-model" aria-label="${esc(card.name)}"></div><p class="card-studio-image-size" role="status">正在加载模型…</p>`
      const pane = viewer.querySelector('.card-studio-model')
      const status = viewer.querySelector('[role=status]')
      const flip = viewer.querySelector('[data-card-flip]')
      viewer.querySelector('[data-image-close]').onclick = () => dismiss(viewer)
      viewer.showModal()
      let stage
      try {
        stage = await window.HoloStage.createStage(pane, { embeddedInspection: true })
        if (!viewer.open || !pane.isConnected || viewer.classList.contains('is-closing')) {
          stage.dispose()
          return
        }
        if (stage.renderer !== 'webgl') throw Error('当前环境无法打开 3D 卡牌预览。')
        modelStage = stage
        stage.showInspect(print)
        await stage.ready()
        if (modelStage !== stage || viewer.classList.contains('is-closing')) return
        flip.onclick = () => stage.flip()
        flip.disabled = false
        status.textContent = ready() ? '拖动旋转卡牌' : '草稿预览 · 拖动旋转卡牌'
      } catch (e) {
        if (pane.isConnected) status.textContent = e.message || '3D 卡牌加载失败，请重试。'
        stage?.dispose()
        if (modelStage === stage) modelStage = null
      }
    }
    modal.addEventListener('input', event => {
      if (event.target.matches('[data-select="characterId"]')) {
        if (pending()) return
        if (!dropdown || dropdown.trigger !== event.target) openDropdown(event.target, true)
        dropdown?.setSearch?.(event.target.value)
        return
      }
      if (!event.target.name || pending()) return
      selection[event.target.name] = event.target.value
      saveSettings()
    })
    modal.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229) return
      const button = event.target.closest('[data-select]')
      if (button && ['ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); openDropdown(button) }
    })
    modal.addEventListener('click', async event => {
      const select = event.target.closest('[data-select]')
      if (select) { openDropdown(select); return }
      const action = event.target.closest('[data-card-action]')?.dataset.cardAction
      if (!action) return
      if (action === 'close') return close()
      if (action === 'clear') return openClear()
      if (pending()) return
      if (action === 'add-form') return openFormEditor()
      if (action === 'preview') return preview()
      if (action.startsWith('view-')) return viewLayer(action.slice(5))
      if (['card', 'subject', 'background'].includes(action)) return generate(action)
      if (action !== 'publish') return
      busy = true; error = ''; updateStatus()
      try {
        await savingSettings
        const response = await call('/card-studio/publish', { cardId: work.id, requestId: state().actionToken })
        accept(response.state)
        work = null
        savedSelection = null
        await dismiss(modal)
        modal.replaceChildren()
        refresh(); notice('卡牌已加入系列图鉴')
      } catch (e) { error = e.message }
      finally { busy = false; if (modal.open) updateStatus() }
    })
    modal.addEventListener('cancel', event => { event.preventDefault(); if (dropdown) void closeDropdown(true); else close() })
    modal.addEventListener('click', event => { if (event.target === modal) close() })
    viewer.addEventListener('cancel', event => { event.preventDefault(); void dismiss(viewer) })
    viewer.addEventListener('click', event => { if (event.target === viewer) void dismiss(viewer) })
    document.addEventListener('click', event => {
      const node = event.target.closest('[data-card-studio-open]')
      if (node) void open(node)
    })
    document.addEventListener('pointerdown', event => {
      if (dropdown && !dropdown.menu.contains(event.target) && !dropdown.trigger.contains(event.target)) void closeDropdown()
    })
    window.addEventListener('resize', () => { void closeDropdown(true) })
    return { open }
  }
})()
