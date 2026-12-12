;(function () {
  const element = id => document.getElementById(id)
  window.LinSheGameSDK?.on('holo-insets', values => {
    const style = document.documentElement.style
    const sides = ['top', 'right', 'bottom', 'left']
    if (!Array.isArray(values) || values.length !== sides.length ||
        !values.every(value => Number.isFinite(value) && value >= 0)) return
    sides.forEach((side, i) => style.setProperty('--safe-' + side, values[i] + 'px'))
    window.dispatchEvent(new Event('safeareachange'))
  })
  let failure = null
  function fail(error) {
    failure = error || new Error('资源加载失败，请重试。')
    const screen = element('boot-screen')
    if (!screen || screen.hidden) return
    screen.classList.add('is-error')
    screen.setAttribute('aria-busy', 'false')
    element('boot-error').textContent = failure.message
    element('boot-error').hidden = false
    element('boot-actions').hidden = false
  }
  async function finish() {
    if (failure) throw failure
    // Let decoded textures and the initial layout reach the screen before uncovering it.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    if (failure) throw failure
    const screen = element('boot-screen')
    document.documentElement.removeAttribute('data-booting')
    screen.setAttribute('aria-busy', 'false')
    screen.classList.add('is-leaving')
    await Promise.allSettled(screen.getAnimations().map(animation => animation.finished))
    screen.hidden = true
    element('game').inert = false
    element('game').removeAttribute('aria-busy')
  }
  window.HoloLoading = { finish, fail }
  // Install before deferred scripts, so a failed bundle also has a recoverable screen.
  window.addEventListener('error', event => {
    if (element('boot-screen')?.hidden) return
    if (event.target instanceof HTMLScriptElement || event.target instanceof HTMLLinkElement) {
      fail(new Error('游戏资源未能加载，请检查连接后重新加载。'))
    } else if (event.error) fail(new Error('游戏启动未完成，请重新加载。'))
  }, true)
  document.addEventListener('DOMContentLoaded', () => {
    if (failure) fail(failure)
    element('boot-retry').addEventListener('click', () => location.reload())
    element('boot-exit').addEventListener('click', () => window.LinSheGameSDK?.ui.exit())
  })
})()
