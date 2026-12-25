import { action, element } from './applications.js';

export function slotAt(actor, level) {
  const slot = actor?.system?.spells?.['spell'+level];
  const max = slot?.override ?? slot?.max ?? 0;
  const value = slot?.value ?? 0;
  return { max,value,available:Number.isInteger(value) && Number.isInteger(max) && value>0 && value<=max };
}

export function resources(actor, refresh) {
  const section = element('details',undefined,'slot-editor');
  section.append(element('summary','法术位与专注'));
  const heading = element('div');
  heading.append(element('span','环阶'),element('span','剩余'),element('span','上限覆盖'));
  section.append(heading);
  const fields = [];
  const original = JSON.stringify(actor._source.system.spells);
  for (let level=1;level<=9;level++) {
    const slot = actor.system.spells?.['spell'+level];
    if (!slot) continue;
    const {max,value} = slotAt(actor,level);
    const row = element('div');
    const left = element('input'), cap = element('input');
    for (const input of [left,cap]) {
      input.type='number';
      input.min=0;
      input.max=99;
      input.step=1;
    }
    left.required=true;
    left.value=value;
    cap.value=slot.override ?? '';
    cap.placeholder=String(max);
    left.setAttribute('aria-label',level+'环剩余');
    cap.setAttribute('aria-label',level+'环上限');
    fields.push({level,slot,left,cap,value});
    row.append(element('span',level+' 环'),left,cap);
    section.append(row);
  }
  const focus = element('input');
  focus.placeholder='专注中的法术，留空结束';
  focus.maxLength=60;
  focus.setAttribute('aria-label','专注法术');
  const initial = actor.getFlag('linshe','focusSpell') || '';
  focus.value=initial;
  const save = action('保存法术资源',async()=>{
    if (save.disabled) return;
    save.disabled=true;
    try {
      if (JSON.stringify(actor._source.system.spells)!==original || (actor.getFlag('linshe','focusSpell') || '')!==initial)
        throw new Error('法术资源已有变化，请重新打开角色卡');
      const changes={};
      for (const {level,slot,left,cap,value} of fields) {
        if (!left.reportValidity() || !cap.reportValidity()) return;
        const override=cap.value==='' ? null : cap.valueAsNumber;
        if (override===slot.override && left.valueAsNumber===value) continue;
        const auto = override==null && slot.override!=null
          ? slotAt(actor.clone({['system.spells.spell'+level+'.override']:null}),level).max : slot.max ?? 0;
        if (left.valueAsNumber>(override ?? auto)) throw new Error(level+' 环余量超过上限 '+(override ?? auto));
        changes['system.spells.spell'+level+'.value']=left.valueAsNumber;
        changes['system.spells.spell'+level+'.override']=override;
      }
      if (focus.value.trim()!==initial) changes['flags.linshe.focusSpell']=focus.value.trim();
      if (Object.keys(changes).length) await actor.update(changes);
      await refresh();
    } catch (e) { ui.notifications.warn(e.message); }
    finally { save.disabled=false; }
  },'primary');
  section.append(element('small','上限留空使用职业计算值。专注可手动登记，受到范围法术伤害时自动检定。'),focus,save);
  return section;
}
