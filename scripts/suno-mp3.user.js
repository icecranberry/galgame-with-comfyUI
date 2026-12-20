// ==UserScript==
// @name         Suno · 快速定位 MP3
// @namespace    local.suno.shortcuts
// @version      1.0.0
// @description  鼠标指向歌曲或打开歌曲菜单后按 Alt+M，定位官方 MP3 选项。手动确认下载。
// @match        https://suno.com/*
// @match        https://www.suno.com/*
// @grant        GM_registerMenuCommand
// @noframes
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict'

  const more = 'button[aria-haspopup="menu"], [role="button"][aria-haspopup="menu"]'
  const song = 'a[href*="/song/"]'
  const visible = el => el.getClientRects().length && getComputedStyle(el).visibility === 'visible'
  const label = el => el.innerText?.trim() || el.getAttribute('aria-label') || ''
  const disabled = el => el.matches(':disabled, [aria-disabled="true"], [data-disabled]')
  const menuItems = () => [...document.querySelectorAll('[role="menu"] [role="menuitem"]')].filter(visible)
  const mp3 = () => menuItems().find(el => /\bmp3\b/i.test(label(el)))
  const download = () => menuItems().find(el => /^(?:download(?: all)?\b|下载|下載)/i.test(label(el)))
  let busy = false

  function hint(text) {
    const node = document.createElement('div')
    node.setAttribute('role', 'status')
    node.textContent = text
    node.style.cssText = 'position:fixed;z-index:2147483647;top:12%;left:50%;transform:translateX(-50%);' +
      'pointer-events:none;padding:10px 16px;border-radius:14px;color:CanvasText;background:Canvas;' +
      'color-scheme:light dark;box-shadow:0 2px 16px #0003;font:14px/1.5 system-ui;max-width:90vw'
    document.body.append(node)
    const fade = node.animate([{opacity:0},{opacity:1,offset:0.1},{opacity:1,offset:0.9},{opacity:0}], 3000)
    fade.onfinish = () => node.remove()
  }

  function findMore(start) {
    for (let el = start; el && el !== document.body; el = el.parentElement) {
      const buttons = el.matches(more) ? [el] : [...el.querySelectorAll(more)].filter(visible)
      const options = buttons.filter(b => /more options|more actions|更多/i.test(b.getAttribute('aria-label') || b.title))
      if (options.length > 1) return
      if (options.length === 1) return options[0]
      if (buttons.length === 1 && el.querySelector(song)) return buttons[0]
    }
  }

  function currentSong() {
    // 同名歌曲可能有多个版本，只用播放元数据中的歌曲 ID 匹配列表。
    const art = navigator.mediaSession?.metadata?.artwork || []
    const id = art.map(a => a.src.match(/[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}/i)?.[0]).find(Boolean)
    if (!id) return
    return [...document.querySelectorAll(song)].find(a => visible(a) && a.pathname === '/song/' + id)
  }

  async function waitFor(read) {
    for (let i = 0; i < 25; i++) {
      const result = read()
      if (result) return result
      await new Promise(resolve => setTimeout(resolve, 50))
    }
  }

  async function locate(usePointer) {
    if (busy) return
    busy = true
    try {
      if (!menuItems().length) {
        const hovered = usePointer && document.querySelectorAll(':hover')
        const button = hovered?.length ? findMore(hovered[hovered.length - 1]) : findMore(currentSong())
        if (!button || disabled(button)) return hint('请指向歌曲或先打开歌曲的「…」菜单，再按 Alt+M')
        button.scrollIntoView({block:'nearest', inline:'nearest'})
        button.click()
        if (!await waitFor(() => menuItems().length)) return hint('请手动打开歌曲菜单，再按 Alt+M')
      }

      let target = mp3() || download()
      if (!target || disabled(target)) return hint('当前菜单没有可用的下载选项，请在自己的作品库中查看')
      // 只展开明确标记为子菜单的入口。最终操作留给用户，避免消耗额度。
      if (!mp3() && target.getAttribute('aria-haspopup') === 'menu') {
        target.focus()
        target.dispatchEvent(new KeyboardEvent('keydown', {
          key:'ArrowRight', code:'ArrowRight', bubbles:true, cancelable:true
        }))
        target = await waitFor(mp3)
        if (!target || disabled(target)) return hint('请检查下载菜单中是否有可用的 MP3 选项')
      }
      target.scrollIntoView({block:'nearest'})
      target.focus({preventScroll:true})
      target.animate([{outline:'2px solid currentColor'}, {outline:'2px solid transparent'}], {duration:900, iterations:2})
    } finally {
      busy = false
    }
  }

  document.addEventListener('keydown', event => {
    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.code !== 'KeyM') return
    if (!event.isTrusted || event.repeat || event.isComposing || event.target.isContentEditable ||
        event.target.closest?.('input, textarea, select, [role="textbox"]')) return
    event.preventDefault()
    event.stopPropagation()
    locate(true)
  }, true)
  GM_registerMenuCommand('定位当前播放歌曲的 MP3 下载选项', () => locate(false))
})()
