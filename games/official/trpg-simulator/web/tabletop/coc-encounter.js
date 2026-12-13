// CoC7 owns the optional initiative check, HP caps, armor and conditions.
export const resolving = new WeakSet();
export function usesCoC7() {
  return game.system.id === 'CoC7' && !game.linshe.safeMode && !game.linshe.campaign;
}
export async function initiative(actor,entry) {
  const value = await actor.rollInitiative(Boolean(entry.getFlag?.('CoC7','hasGun')), { hidden:entry.hidden });
  if (!Number.isFinite(value)) throw new Error(actor.name+' 先攻值无效，请检查敏捷');
  return value;
}
export function health(actor) {
  const hp = actor?.system?.attribs?.hp;
  if (Number.isSafeInteger(hp?.value) && Number.isSafeInteger(hp.max) && hp.max>0) return hp;
}
export function conditions(actor) {
  const flags = actor?.system?.conditions;
  const statuses = actor?.statuses;
  return Object.entries({ dead:'死亡',dying:'濒死',unconscious:'昏迷',criticalWounds:'重伤',prone:'倒地',
    tempoInsane:'临时疯狂',indefInsane:'不定性疯狂' })
    .filter(([key])=>flags?.[key]?.value || statuses?.has(key)).map(([,label])=>label);
}
export async function resolveHealth(combat,turn,round,target,type,amount) {
  if (resolving.has(combat)) return;
  const actor = target?.actor, token = target?.token, before = health(actor)?.value;
  if (!usesCoC7() || !game.user.isGM || game.paused || game.combat !== combat || combat.round !== round ||
      combat.combatant !== turn || turn.isDefeated || !token?.object?.visible || token.parent !== canvas.scene ||
      combat.combatants.get(target.id) !== target || before == null || actor.getFlag('linshe','managed')) {
    throw new Error('请重新确认当前回合、目标与角色卡');
  }
  if (!['hit','heal','miss'].includes(type) || type !== 'miss' && (!Number.isSafeInteger(amount) || amount<=0)) {
    throw new Error('请填写正整数');
  }
  resolving.add(combat);
  try {
    let taken;
    if (type === 'hit') taken = await actor.dealDamage(amount);
    if (type === 'heal') await actor.setHp(before+amount);
    const after = health(actor)?.value;
    if (after == null || after===before && (type==='hit' && taken>0 && before>0 || type==='heal' && before<health(actor).max)) {
      throw new Error('角色卡未接受生命变化，请检查系统提示');
    }
    const receipt = { combat:combat.id,scene:combat.scene,round,from:turn.tokenId,to:target.tokenId,type,before,after,
      action:'克苏鲁七版 · '+({ hit:'伤害',heal:'治疗',miss:'未命中' })[type],
      damage:type === 'hit' ? { raw:amount,value:taken } : null };
    const name = Handlebars.escapeExpression(target.name);
    const message = await ChatMessage.create({ whisper:[game.userId],speaker:{alias:turn.name,scene:combat.scene,token:turn.tokenId},
      content:'第 '+round+' 轮 · '+receipt.action+' · '+name+(type==='miss' ? '' :
        ' · 输入 '+amount+' · 生命 '+before+' → '+after),
      flags:{ linshe:{ resolution:receipt } } });
    if (!message) throw new Error('未能创建战报');
    canvas.encounter.show(receipt);
  } catch (error) {
    // Native HP and condition changes can commit before chat creation.
    if (health(actor)?.value !== before) throw new Error('生命值已变化，请核对角色状态和战报，勿重复结算。'+error.message);
    throw error;
  } finally {
    resolving.delete(combat);
    if (game.combat === combat) game.refresh();
  }
}
