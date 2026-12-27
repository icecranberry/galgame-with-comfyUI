;(function () {
  const screen = document.createElement('section')
  screen.className = 'battle-entrance'
  screen.hidden = true
  screen.tabIndex = -1
  screen.setAttribute('role', 'dialog')
  screen.setAttribute('aria-modal', 'true')
  screen.setAttribute('aria-label', '进入战斗')
  screen.innerHTML = `
    <div class="battle-entry-half battle-entry-player" aria-hidden="true"><div class="battle-entry-portrait"></div><strong></strong></div>
    <div class="battle-entry-half battle-entry-enemy" aria-hidden="true"><div class="battle-entry-portrait"></div><strong></strong></div>
    <div class="battle-entry-seam" aria-hidden="true"></div>
    <div class="battle-entry-title" aria-hidden="true"><b>VS</b></div>
    <div class="battle-entry-footer"><p role="status" aria-live="polite">准备交锋</p>
      <div class="battle-entry-track" aria-hidden="true"></div>
      <div class="battle-entry-actions" hidden><button type="button" data-entry="retry">重新准备 ↗</button><button type="button" data-entry="back">返回备战</button></div>
    </div>`
  document.body.append(screen)
  const game = document.getElementById('game')
  const status = screen.querySelector('[role="status"]')
  const actions = screen.querySelector('.battle-entry-actions')
  const sides = ['player', 'enemy'].map(side => {
    const panel = screen.querySelector(`.battle-entry-${side}`)
    return { side, portrait: panel.querySelector('.battle-entry-portrait'), label: panel.querySelector('strong') }
  })
  let previousFocus, previousInert, covering, entrance, decide, portraitEpoch = 0
  function animations(subtree = false, onClash) {
    const tracks = screen.getAnimations({ subtree })
      .filter(animation => animation.effect.getTiming().iterations !== Infinity)
    if (onClash) {
      // Start the portraits, VS and audio together. Waiting for animation.ready
      // can cost the entire wind-up on the first frame of a GPU-heavy fight.
      const impact = tracks.find(animation => animation.animationName === 'battle-entry-impact')
      const timing = impact?.effect.getComputedTiming()
      const start = performance.now()
      for (const track of tracks) {
        if (track.effect.target !== screen && track.timeline === document.timeline) track.startTime = start
      }
      // Both the VS burst and fighter contact land on the 48% keyframe.
      onClash(timing ? (timing.delay + timing.duration * .48) / 1000 : undefined)
    }
    return Promise.allSettled(tracks.map(animation => animation.finished))
  }
  function clearFighters() {
    screen.classList.remove('has-fighters')
    for (const { portrait, label } of sides) {
      portrait.replaceChildren()
      label.textContent = ''
    }
  }
  function open() {
    if (!screen.hidden) return covering
    previousFocus = document.activeElement
    previousInert = game.inert
    game.inert = true
    screen.classList.remove('is-leaving', 'is-error')
    actions.hidden = true
    status.textContent = '准备交锋'
    screen.setAttribute('aria-busy', 'true')
    clearFighters()
    entrance = undefined
    screen.hidden = false
    screen.focus({ preventScroll: true })
    // Mount the battle only once the 300ms cover is opaque. Fetching runs in parallel.
    covering = animations()
    return covering
  }
  async function setFighters(fighters, loadPortrait, onClash, clashReady) {
    const epoch = ++portraitEpoch
    const portraits = sides.map(async ({ side, portrait, label }) => {
      const fighter = fighters.find(fighter => fighter.side === side)
      const image = fighter && await loadPortrait(fighter)
      if (!image) throw new Error('对阵立绘未能加载，请重试。')
      return { portrait, label, image, name: fighter.name }
    })
    // The clash has a fixed contact frame. Do not start its clock while the
    // opening sound is still decoding, even if the portraits are cached.
    const [pair] = await Promise.all([Promise.all(portraits), covering, clashReady])
    if (screen.hidden || epoch !== portraitEpoch) return
    for (const { portrait, label, image, name } of pair) {
      label.textContent = name
      portrait.replaceChildren(image)
    }
    screen.classList.add('has-fighters')
    entrance = animations(true, onClash)
    await entrance
  }
  async function close(onReveal) {
    if (screen.hidden) return
    ++portraitEpoch
    await covering
    await entrance
    screen.setAttribute('aria-busy', 'false')
    screen.classList.add('is-leaving')
    onReveal?.()
    await animations(true)
    screen.hidden = true
    game.inert = previousInert
    if (!game.inert) {
      const target = previousFocus?.isConnected && previousFocus.getClientRects().length
        ? previousFocus : game.querySelector('#showcase')
      target?.focus({ preventScroll: true })
    }
  }
  function fail(error) {
    ++portraitEpoch
    screen.classList.add('is-error')
    screen.setAttribute('aria-busy', 'false')
    status.textContent = error.message || '战斗资源未能准备完成。'
    actions.hidden = false
    actions.querySelector('button').focus()
    return new Promise(resolve => { decide = resolve })
  }
  function choose(choice) {
    if (!choice || !decide) return
    const resolve = decide
    decide = null
    actions.hidden = true
    screen.classList.remove('is-error')
    if (choice === 'retry') clearFighters()
    screen.setAttribute('aria-busy', 'true')
    status.textContent = '准备交锋'
    screen.focus({ preventScroll: true })
    resolve(choice === 'retry')
  }
  actions.addEventListener('click', event => {
    choose(event.target.closest('[data-entry]')?.dataset.entry)
  })
  screen.addEventListener('keydown', event => {
    if (event.key === 'Escape' && decide) {
      event.preventDefault()
      choose('back')
    } else if (event.key === 'Tab') {
      const buttons = actions.hidden ? [] : [...actions.querySelectorAll('button')]
      event.preventDefault()
      if (!buttons.length) return screen.focus()
      const index = buttons.indexOf(document.activeElement)
      buttons[(index + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus()
    }
  })
  window.addEventListener('pagehide', () => { decide?.(false) }, { once: true })
  window.HoloBattleEntrance = { open, setFighters, close, fail }
})()
