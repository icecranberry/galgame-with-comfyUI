export function batchJob({ id }, index = 1, fields = {}) {
  return { id: `${id}-${index}`, batch_id: id, batch_index: index, status: 'running', stage: 'queued', ...fields }
}

export function batchSnapshot({ id, count }, { jobs = [], status = 'running', sequence = 1, revision = 1, error = null,
  currentJobId = jobs.find(job => job.status === 'running')?.id || null } = {}) {
  return {
    id, total: count, status, sequence, revision, error, jobs,
    job_ids: Array.from({ length: count }, (_, index) => `${id}-${index + 1}`),
    current_job_id: currentJobId,
    completed: jobs.filter(job => job.status === 'done').length,
  }
}
