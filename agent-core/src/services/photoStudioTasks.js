import { startBackgroundTask, listEditTasks, updateBackgroundResult } from './imageEditTasks.js';

// 只观察拍摄队列发出的新进度；已拍历史、连拍子图和手动装裱不另起一行。
export function createStudioTaskReporter() {
  const active = new Map();
  const stages = { polishing: '润色', queued: '等待拍摄', sampling: '拍摄', saving: '保存',
    finishing: '装裱', done: '已拍摄', failed: '拍摄失败' };

  return function report({ batch, job }) {
    if (!batch && !job) return;
    const batchId = batch?.id || job?.batch_id;
    const key = batchId ? 'batch:' + batchId : 'job:' + job.id;
    let entry = active.get(key);
    if (!entry) {
      if (!batch && (batchId || job.status !== 'running')) {
        if (job.status === 'done' && job.stage === 'done' && (!job.finish_error || job.finish)) {
          const previous = listEditTasks().find(t => t.action === 'studio' && t.result?.finishFailedIds?.includes(job.id));
          if (previous) {
            const finishFailedIds = previous.result.finishFailedIds.filter(id => id !== job.id);
            updateBackgroundResult(previous.id, { ...previous.result, finishFailedIds, finishErrors: finishFailedIds.length });
          }
        }
        return;
      }
      const total = batch?.total || 1;
      const card = startBackgroundTask({ action: 'studio', durable: 'result',
        meta: { batchId, jobId: batchId ? undefined : job.id, total } });
      entry = { card, total, done: 0 };
      active.set(key, entry);
    }
    const { card, total } = entry;
    if (batch) {
      entry.stopping = batch.status === 'stopping';
      entry.done = batch.completed;
      job = batch.jobs.find(item => item.id === batch.current_job_id);
    }
    const status = batch?.status || (!batchId && job?.status);
    if (['done', 'stopped', 'failed'].includes(status)) {
      const jobs = batch?.jobs || [job];
      const finishFailedIds = jobs.filter(item => item.finish_error && !item.finish).map(item => item.id);
      const result = { completed: jobs.filter(item => item.output_url).length,
        finishFailedIds, finishErrors: finishFailedIds.length, cancelled: status === 'stopped' };
      if (status === 'failed') card.fail(batch?.error || job?.error || '拍摄失败', result);
      else card.succeed(result);
      active.delete(key);
      return;
    }
    const phase = entry.stopping ? 'stopping' : job?.stage || 'queued';
    const title = entry.stopping ? '停止后续拍摄中' : stages[phase] || '准备拍摄';
    const done = job?.status === 'done' ? Math.max(entry.done, job.batch_index || 1) : entry.done;
    const fraction = phase === 'sampling' ? Number(job.progress) || 0 : 0;
    const progress = Math.min(1, (done + fraction) / total);
    // 多次采样及装裱期间以已完成的原片和当前采样高点为准，批次通知不能倒退计数。
    entry.progress = Math.max(entry.progress || 0, progress);
    card.onProgress({ phase, stage: title + (total > 1 ? ' ' + done + '/' + total : ''),
      progress: entry.progress || null });
  };
}
