import { deepClone } from './core.js';

// This namespace lives in the local keeper's private world preferences.
const key='linshe.npcHistory';
const enabled=()=>game.userId==='local' && !game.linshe.campaign && !game.linshe.safeMode;
const linked=token=>token?.isLinked && token.actorId && token.baseActor;
const identity=token=>'actor:'+token.actorId;

export function history(token) {
  if (!enabled() || !linked(token)) return;
  return game.preferences[key]?.[identity(token)];
}

export function startingPolicy(token) {
  const guest = game.linshe.performer?.(token.actorId);
  if (guest?.kind === 'player') return;
  const record=history(token);
  if (record?.ai) return {mode:'ai',steps:record.steps,personality:record.personality,target:''};
  if (!record && guest?.kind === 'character') return {mode:'ai',steps:4,personality:'',target:''};
}

function normalize(token, step) {
  const copy=deepClone(step);
  copy.sceneId=token.parent.id;
  copy.sceneName=token.parent.name;
  for (const bond of copy.bonds ?? []) {
    const other=token.parent.tokens.get(bond.id);
    if (linked(other)) bond.actorId=other.actorId;
  }
  for (const event of copy.journal ?? []) event.sceneName ??= copy.sceneName;
  return copy;
}

function recordFor(token) {
  const archive=game.preferences[key] ??= {};
  return archive[identity(token)] ??= {};
}

// Seed old worlds once, before a keeper can remove the original token.
export function seedNpcHistory() {
  if (!enabled()) return;
  for (const combat of [...game.combats].reverse()) {
    for (const c of combat.combatants) {
      const token=c.token;
      if (!linked(token) || history(token)) continue;
      const step=token.getFlag('linshe','npcStep');
      const config=c.getFlag('linshe','npc');
      if (step?.combat===combat.id || config?.mode==='ai') {
        const record=recordFor(token);
        if (step) record.step=normalize(token,step);
        if (config) savePolicy(record,config);
      }
    }
  }
}

function savePolicy(record,config) {
  record.ai=config.mode==='ai';
  record.personality=config.personality;
  record.steps=config.steps;
}

// Called inside the existing document commit. A rejected save rolls back
// movement, memory and the round marker together.
export function trackNpcUpdate(doc,changes) {
  if (!enabled()) return;
  if (doc.documentName==='Actor' && !doc.parent && !changes && game.preferences[key]) {
    delete game.preferences[key]['actor:'+doc.id];
  }
  if (!changes) return;
  if (doc.documentName==='Combatant' && linked(doc.token) && changes['flags.linshe.npc']) {
    savePolicy(recordFor(doc.token),doc.getFlag('linshe','npc'));
  }
  if (doc.documentName!=='Token' || !linked(doc) || !changes['flags.linshe.npcStep']) return;
  const record=recordFor(doc);
  const step=normalize(doc,doc.getFlag('linshe','npcStep'));
  const old=record.step;
  const chapters=Array.isArray(old?.chapters) ? old.chapters.slice(-15) : [];
  if (old?.sceneId && old.sceneId!==step.sceneId) {
    const lastThought=old.journal?.findLast(e=>e.memory && e.sceneName===old.sceneName);
    chapters.push({scene:old.sceneName,round:old.round,action:old.label,memory:lastThought?.memory || old.memory});
  }
  record.step={...step,chapters};
}
