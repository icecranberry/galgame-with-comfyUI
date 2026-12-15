import { Hooks } from './core.js';

export const transitions = ['短暂淡入', '章节标题', '直接切换'];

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
      Hooks.callAll('linsheSceneTransitionStart', scene, mode);
    });
  };
}
