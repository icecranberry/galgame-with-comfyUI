import { statSync } from 'node:fs';
import { startBackgroundTask } from './imageEditTasks.js';

const active = new Set();

export function userAvatarVersion() {
  const file = new URL('../../data/avatars/user_avatar.png', import.meta.url);
  const stat = statSync(file, { throwIfNoEntry: false });
  return stat ? '/avatars/user_avatar.png?v=' + stat.mtimeMs : null;
}

// 转交后只在任务中保留可重新打开的 URL，绝不通过事件流发送图片或人物资料。
export function startImageCandidate(action, meta, generate) {
  const key = action + ':' + meta.characterId;
  if (active.has(key)) throw Object.assign(new Error('该角色已有同类任务进行中'), { status: 409 });
  const task = startBackgroundTask({ action, meta, durable: true });
  active.add(key);
  task.onProgress({ stage: '准备画面描述' });
  Promise.resolve().then(() => generate(task.onProgress)).then(imageUrl => {
    if (!imageUrl) throw new Error('未生成可用图片');
    task.succeed({ imageUrl });
  }).catch(error => task.fail(error)).finally(() => active.delete(key));
  return task.id;
}
