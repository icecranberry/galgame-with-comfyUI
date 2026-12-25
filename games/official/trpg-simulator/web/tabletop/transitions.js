import { Hooks } from './core.js';

export const transitions = ['短暂淡入', '章节标题', '直接切换'];

// Keep the map live behind draggable sheets except while they move in/out.
// Track the actual effects so a reversed transition or a removed sheet releases
// its hold, even when another window has opened in the meantime.
export function trackMapWindows() {
  const moving = new Set();
  function track(event) {
    const animation = event.target.getAnimations().find(item => event.animationName
      ? item.animationName === event.animationName
      : item.transitionProperty === event.propertyName);
    if (!animation || animation.effect.getTiming().iterations === Infinity) return;
    moving.add(animation);
    const release = () => moving.delete(animation);
    animation.finished.then(release, release);
  }
  document.addEventListener('animationstart', event => {
    if (!event.pseudoElement && event.target.matches('.application, #panel')) track(event);
  });
  document.addEventListener('transitionrun', event => {
    if (event.propertyName === 'opacity' && !event.pseudoElement &&
        event.target.matches('#sidebar, #tools, #directories, #companions')) track(event);
  });
  return () => moving.size > 0 || game.linshe.tableCovered || !!document.querySelector('dialog:modal');
}

// Reuse the live control and its focus. Replace only our own cue if a second
// change arrives while the previous card is still settling.
export function revealChange(node, from = 'translateY(12px) rotate(-1deg)') {
  const move = game.linshe.mapPlay && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  node.getAnimations().find(animation => animation.id === 'folio-change')?.cancel();
  node.animate([
    { opacity: 0, transform: move ? from : 'none' },
    { opacity: 1, transform: 'none' },
  ], { id: 'folio-change', duration: 300, easing: 'cubic-bezier(.2,.5,.32,1)' });
}

export async function leaveWindow(node, state = 'leaving') {
  node.classList.add(state);
  // Wait for the window itself, not decorative loops on its children.
  const exits = node.getAnimations().filter(animation => animation instanceof CSSAnimation &&
    animation.effect.getTiming().iterations !== Infinity);
  await Promise.allSettled(exits.map(animation => animation.finished));
}

// Never retain a screenshot of the previous map: it may no longer be visible
// to the current seat. Only the new scene supplies the public caption.
export function sceneCurtain(map) {
  let current;
  return function play(scene, options = {}) {
    current?.();
    if (!scene || document.hidden || !canvas.environment.cycle) return Promise.resolve(false);
    const mode = options.mode ?? scene.getFlag('linshe', 'transition') ?? 0;
    if (mode === 2) return Promise.resolve(false);
    const title = mode === 1;
    const curtain = document.createElement('div');
    curtain.className = title ? 'scene-curtain chapter' : 'scene-curtain';
    if (title) {
      const heading = document.createElement('strong');
      heading.textContent = scene.name;
      const line = document.createElement('span');
      line.textContent = scene.getFlag('linshe', 'caption') || '';
      curtain.append(heading, line);
    }
    map.append(curtain);
    const animation = curtain.animate([
      { opacity: 1 }, { opacity: 1, offset: title ? .64 : .04 }, { opacity: 0 },
    ], { duration: title ? 2200 : 300, easing: 'ease-in-out', fill: 'both' });
    return new Promise(resolve => {
      const finish = (completed = false) => {
        if (current !== finish) return;
        current = null;
        animation.cancel();
        curtain.remove();
        map.removeEventListener('pointerdown', skip, true);
        document.removeEventListener('keydown', key);
        document.removeEventListener('visibilitychange', skip);
        resolve(completed);
        Hooks.callAll('linsheSceneTransitionEnd', scene, completed);
      };
      const skip = () => finish();
      const key = event => { if (event.key === 'Escape') skip(); };
      current = finish;
      if (title) {
        map.addEventListener('pointerdown', skip, true);
        document.addEventListener('keydown', key);
      }
      document.addEventListener('visibilitychange', skip);
      animation.onfinish = () => finish(true);
      Hooks.callAll('linsheSceneTransitionStart', scene, mode, curtain);
    });
  };
}
