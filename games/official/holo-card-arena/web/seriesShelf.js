;(function () {
  const esc = value => window.HoloViews.escape(value)
  const colors = ['#f5b800', '#e6324b', '#2b66ff', '#e62e8a', '#168a7b', '#794cd6']
  window.HoloSeriesShelf = function ({ state, call, accept, select, selected, refresh, notice }) {
    const modal = document.createElement('dialog')
    modal.id = 'series-studio'
    modal.setAttribute('aria-labelledby', 'series-studio-title')
    document.getElementById('game').append(modal)
    let actors = [], input = null, editingCover = null, coverJob = null, busy = false, poll, trigger
    let nextSeriesId, packPreview, previewTimer
    try { localStorage.removeItem('holo-series-draft-v1') } catch {}
    async function send(path, body) {
      const result = await call(path, { ...body, requestId: state().actionToken })
      if (result.state) accept(result.state)
      return result
    }
    function show(node) {
      trigger = node
      modal.classList.remove('is-closing')
      modal.showModal()
      modal.querySelector('input, button')?.focus()
    }
    async function close() {
      if (!modal.open || busy || modal.classList.contains('is-closing')) return
      clearTimeout(poll)
      if (coverJob) void call('/series/cover/discard', { id: coverJob.id }).catch(() => {})
      coverJob = null
      modal.classList.add('is-closing')
      await new Promise(resolve => setTimeout(resolve, 300))
      modal.close()
      clearTimeout(previewTimer)
      packPreview?.dispose()
      packPreview = null
      input = null
      modal.replaceChildren()
      if (trigger?.isConnected) trigger.focus({ preventScroll: true })
    }
    function lockEditor() {
      const controls = [...modal.querySelectorAll('input,textarea,select,button:not([data-series-action="close"])')]
        .map(element => [element, element.disabled])
      for (const [element] of controls) element.disabled = true
      modal.setAttribute('aria-busy', 'true')
      return () => {
        for (const [element, disabled] of controls) if (element.isConnected) element.disabled = disabled
        modal.removeAttribute('aria-busy')
      }
    }
    function editor() {
      modal.innerHTML = `<header class="sheet-head"><h2 id="series-studio-title">${editingCover ? '更换封面' : '创建系列'}</h2><button type="button" class="utility" data-series-action="close" aria-label="关闭">×</button></header>
        <div class="card-studio-body series-editor">
        <form class="series-form" method="dialog">
        ${editingCover ? '' : `<div class="series-details"><label class="card-studio-field">系列名称<input class="card-studio-select" name="name" maxlength="32" value="${esc(input.name)}" required></label>
        <label class="card-studio-field">系列描述<textarea class="card-studio-select" name="theme" rows="3" maxlength="1200" placeholder="例如：角色们在海边小镇度过夏天，轻便夏装、汽水与海风。" required>${esc(input.theme)}</textarea></label></div>
        <div class="series-cast"><div class="series-actor-heading"><b id="series-actor-title">收录角色 <span data-actor-count>${input.characterIds.length}</span></b>
        <label class="series-random"><input type="checkbox" name="randomCharacters">随机角色</label></div>
        <fieldset class="series-actors" aria-labelledby="series-actor-title"><input class="card-studio-select" data-actor-search placeholder="搜索角色" aria-label="搜索可选角色">
        <div class="series-actor-list">${actors.map(a => `<label data-actor-name="${esc(a.name.toLowerCase())}"><input type="checkbox" name="actor" value="${a.id}"${input.characterIds.includes(a.id) ? ' checked' : ''}><span>${esc(a.name)}</span></label>`).join('')}</div></fieldset></div>`}
        <div class="series-cover-controls"><label class="card-studio-field">封面生成角色<select class="card-studio-select tcg-select" name="hero"></select></label>
        <label class="card-studio-field">系列色<select class="card-studio-select tcg-select" name="accent">${colors.map((c,i) => `<option value="${c}"${input.accent === c ? ' selected' : ''}>${['琥珀','绯红','钴蓝','洋红','青绿','紫罗兰'][i]}</option>`).join('')}</select></label></div>
        ${editingCover ? '' : '<div class="series-quota">100 张 <span>N 35 · R 30 · SR 20 · SSR 10 · UR 5</span></div>'}
        </form>
        <div class="series-cover-area"><div class="card-studio-art series-cover-preview"></div>
        <div class="series-cover-buttons"><button type="button" class="plain" data-series-action="upload-picker">上传封面</button>
        <button class="plain card-studio-generate" type="button" data-series-action="generate">生成封面</button>
        <input type="file" accept="image/png,image/jpeg,image/webp" name="cover" hidden></div></div></div>
        <footer class="card-studio-footer"><div class="card-studio-feedback"><p class="card-studio-status series-job-status" role="status"></p><p class="card-studio-error series-form-error" role="alert"></p></div>
        <div class="card-studio-actions"><button class="primary" type="button" data-series-action="publish"><span>${editingCover ? '保存封面' : '发行系列'}</span><i class="chevrons" aria-hidden="true"></i></button></div></footer>`
      updateHero(input.coverCharacterId)
    }
    async function start(node, coverOnly) {
      const studio = await call('/series/studio')
      actors = studio.actors
      nextSeriesId = studio.nextSeriesId
      editingCover = coverOnly ? state().series.find(s => s.id === selected()) : null
      input = structuredClone(editingCover ||
        { name: '', theme: '', characterIds: [], randomCharacters: false, coverCharacterId: null, coverUrl: '', accent: colors[0] })
      editor()
      show(node)
      updatePreview()
    }
    function updatePreview() {
      clearTimeout(previewTimer)
      const target = modal.querySelector('.series-cover-preview')
      if (!target || modal.classList.contains('is-closing')) return
      const preview = { id: editingCover?.id ?? nextSeriesId, name: input.name.trim() || '新系列',
        accent: input.accent, coverUrl: input.coverUrl }
      try {
        packPreview ??= window.HoloStage.createPackPreview(target)
        void packPreview.show(preview).catch(error => {
          if (target.isConnected) modal.querySelector('.series-form-error').textContent = error.message
        })
      } catch (error) {
        modal.querySelector('.series-form-error').textContent = error.message
      }
    }
    function updateHero(selectedHero) {
      const hero = modal.querySelector('[name=hero]')
      const pool = editingCover || input.randomCharacters ? actors : actors.filter(a => input.characterIds.includes(a.id))
      hero.replaceChildren(new Option('随机选取', ''), ...pool.map(a => new Option(a.name, a.id)))
      hero.value = pool.some(a => String(a.id) === String(selectedHero)) ? selectedHero : ''
      hero.disabled = !pool.length
    }
    function readForm() {
      const form = modal.querySelector('form')
      if (!editingCover) {
        input.name = form.elements.name.value
        input.theme = form.elements.theme.value
        input.characterIds = [...form.querySelectorAll('[name=actor]:checked')].map(el => Number(el.value))
        input.randomCharacters = form.elements.randomCharacters.checked
      }
      input.accent = form.elements.accent.value
    }
    function pollCover(job, unlock) {
      poll = setTimeout(async () => {
        if (coverJob !== job) return
        let result
        try {
          result = (await call('/series/cover/job/' + job.id)).job
        } catch {
          if (coverJob === job) pollCover(job, unlock)
          return
        }
        if (coverJob !== job) return
        if (result?.status === 'pending') return pollCover(job, unlock)
        coverJob = null
        unlock()
        modal.querySelector('.series-job-status').textContent = ''
        if (result?.status === 'ready') {
          input.coverUrl = result.url
          input.coverCharacterId = result.characterId
          updatePreview()
        } else {
          modal.querySelector('.series-form-error').textContent = result?.error || '封面制作已中断，请重试'
        }
        void call('/series/cover/discard', { id: job.id }).catch(() => {})
      }, 2500)
    }
    async function upload(file) {
      if (!file || !/^image\/(png|jpeg|webp)$/.test(file.type)) throw new Error('请选择 JPG、PNG 或 WebP 图片')
      if (file.size > 20 * 1024 * 1024) throw new Error('图片请小于 20 MB')
      const bitmap = await createImageBitmap(file)
      const canvas = document.createElement('canvas')
      canvas.width = 720; canvas.height = 1008
      const c = canvas.getContext('2d')
      const scale = Math.max(canvas.width / bitmap.width, canvas.height / bitmap.height)
      c.drawImage(bitmap, (canvas.width - bitmap.width * scale) / 2, (canvas.height - bitmap.height * scale) / 2, bitmap.width * scale, bitmap.height * scale)
      bitmap.close()
      let data = canvas.toDataURL('image/webp', .82)
      if (data.length > 480000) data = canvas.toDataURL('image/webp', .55)
      if (data.length > 480000) throw new Error('封面内容过大，请换一张图片')
      const result = await call('/series/cover/upload', { data })
      input.coverUrl = result.url
      input.coverCharacterId = null
      updatePreview()
    }
    async function action(action, node) {
      if (action === 'close') return close()
      if (busy || coverJob || modal.classList.contains('is-closing') && modal.open) return
      if (action === 'upload-picker') { modal.querySelector('[name=cover]').click(); return }
      const form = modal.querySelector('form')
      if ((action === 'generate' || action === 'publish') && !form?.reportValidity()) return
      busy = true
      const unlock = lockEditor()
      const box = modal.querySelector('.series-form-error')
      if (box) box.textContent = ''
      try {
        if (action === 'create' || action === 'edit-cover') await start(node, action === 'edit-cover')
        if (action === 'generate') {
          readForm()
          const hero = form.elements.hero.value
          coverJob = (await call('/series/cover/generate', { ...input, seriesId: editingCover?.id, coverCharacterId: hero ? Number(hero) : null })).job
          modal.querySelector('.series-job-status').textContent = '封面制作中…'
          pollCover(coverJob, unlock)
        }
        if (action === 'publish') {
          readForm()
          if (!input.coverUrl) throw new Error('请先上传或生成封面')
          modal.querySelector('.series-job-status').textContent = editingCover ? '正在保存封面…' : '正在筛选卡型并发行…'
          if (editingCover) {
            await send('/series/cover', { seriesId: editingCover.id, coverUrl: input.coverUrl, accent: input.accent, coverCharacterId: input.coverCharacterId })
          } else {
            const result = await send('/series/publish', input)
            select(result.seriesId)
          }
          busy = false
          await close(); refresh()
          notice(editingCover ? '封面已更新' : '系列已发行，可设为收集目标')
        }
      } catch (error) {
        if (box) box.textContent = error.message
        else notice(error.message)
      } finally {
        busy = false
        if (!coverJob) {
          unlock()
          const status = modal.querySelector('.series-job-status')
          if (status) status.textContent = ''
        }
      }
    }
    document.addEventListener('click', event => {
      const node = event.target.closest('[data-series-action]')
      if (node) void action(node.dataset.seriesAction, node)
    })
    modal.addEventListener('submit', event => event.preventDefault())
    modal.addEventListener('keydown', event => {
      if (event.key !== 'Enter' || event.isComposing || event.target.name !== 'name') return
      event.preventDefault()
      void action('publish')
    })
    modal.addEventListener('cancel', event => { event.preventDefault(); void close() })
    modal.addEventListener('click', event => { if (event.target === modal) void close() })
    modal.addEventListener('input', event => {
      if (event.target.hasAttribute('data-actor-search')) {
        for (const label of modal.querySelectorAll('[data-actor-name]')) label.hidden = !label.dataset.actorName.includes(event.target.value.toLowerCase())
      } else if (event.target.name && event.target.name !== 'cover') {
        readForm()
        if (event.target.name === 'actor' || event.target.name === 'randomCharacters') {
          const hero = modal.querySelector('[name=hero]')
          updateHero(hero.value)
          modal.querySelector('.series-actors').disabled = input.randomCharacters
          modal.querySelector('[data-actor-count]').textContent = input.randomCharacters ? actors.length : input.characterIds.length
        }
        if (event.target.name === 'accent') updatePreview()
        if (event.target.name === 'name') {
          clearTimeout(previewTimer)
          previewTimer = setTimeout(updatePreview, 150)
        }
      }
    })
    modal.addEventListener('change', event => {
      if (event.target.name === 'cover' && event.target.files.length) {
        const [file] = event.target.files
        event.target.value = ''
        modal.querySelector('.series-form-error').textContent = ''
        busy = true
        const unlock = lockEditor()
        void upload(file).catch(error => { modal.querySelector('.series-form-error').textContent = error.message })
          .finally(() => { busy = false; unlock() })
      }
    })
    return { isOpen: () => modal.open }
  }
})()
