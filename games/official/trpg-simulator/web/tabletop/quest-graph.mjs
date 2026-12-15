// Stage ids survive renames. Legacy linear saves have no explicit cursor.
export const position=q=>q?.cursor ?? q?.history?.length ?? 0;
export const last=q=>q?.history?.at(-1);
export const pending=q=>Boolean(last(q)?.choices?.length);

export function stateOf(routes,sceneId) {
  const q=routes?.['scene:'+sceneId];
  if (!q) return {};
  const row=last(q);
  const locked=q.requireArrival && !q.history.length && !q.arrival;
  const waiting=row?.travel==='ready' || row?.travel==='away';
  const stop=locked || pending(q) || row?.choice?.end || waiting;
  return {q,locked,waiting,stage:stop ? undefined : q.stages[position(q)]};
}

// A completed chapter can be replayed only with the keeper's consent. A
// return through the active chain resumes the waiting chapter instead.
export function replayTarget(routes,source,destination) {
  const from=last(routes?.['scene:'+source]);
  if (from?.travel!=='ready' || from.choice.scene!==destination) return;
  const {q,waiting,stage}=stateOf(routes,destination);
  if (!q?.stages.length || !q.history.length || waiting || stage || pending(q)) return;
  return last(q);
}

function returnsFrom(routes,destination,source) {
  const seen=new Set();
  let next=destination;
  while (!seen.has(next)) {
    seen.add(next);
    const hop=last(routes['scene:'+next]);
    if (!['away','done'].includes(hop?.travel)) return false;
    next=hop.choice.scene;
    if (next===source) return true;
  }
  return false;
}

export function arrive(routes,source,destination,replay) {
  const q=routes?.['scene:'+source],row=last(q);
  if (row?.travel!=='ready' || row.choice.scene!==destination) return false;
  if (replayTarget(routes,source,destination)!==replay) throw Error('目的地的任务进度已变化，请重新出发');
  const target=routes['scene:'+destination] ??= {stages:[],history:[]};
  if (last(target)?.travel==='away') {
    if (!returnsFrom(routes,destination,source)) throw Error('目的地正在等待另一支队伍返回，请先在当地接续任务');
    last(target).travel='done';
  }
  if (replay) resetRoute(target);
  row.travel=position(q)<q.stages.length ? 'away' : 'done';
  target.arrival={source,index:target.history.length,label:row.choice.label,clue:row.clue};
  return true;
}

export function resetRoute(q) {
  q.history=[];
  q.cursor=0;
  delete q.assist;
  if (q.requireArrival && q.arrival) q.arrival.index=0;
  else delete q.arrival;
}
export function validateBranches(stages) {
  const index=new Map(stages.map((s,i)=>[s.id,i]));
  for (const [i,s] of stages.entries()) for (const c of s.choices ?? []) {
    if (c.target && !(index.get(c.target)>i)) throw Error('分支只能指向后续阶段，请先修改「'+s.name+'」的分支');
  }
}
export function selectBranch(q,row,index) {
  if (!row || row!==last(q) || !pending(q) || !row.choices[index]) throw Error('此选择已失效');
  const choice=row.choices[index];
  if (choice.target) {
    const next=q.stages.findIndex(s=>s.id===choice.target);
    if (next<position(q)) throw Error('目标阶段已变化');
    q.cursor=next;
  }
  row.choice={...choice};
  if (choice.scene) row.travel='ready';
  delete row.choices;
  return row.choice;
}
