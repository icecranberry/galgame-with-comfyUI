import { Hooks, Roll } from './core.js';
import { action, element } from './applications.js';
import { blocks, intersection } from './vision.js';
import { drawSpell } from './spell-light.js';
import { slotAt } from './spell-resources.js';

const palette = { fire:'#ff8938', cold:'#80efff', lightning:'#9faaff', radiant:'#ffdf79', thunder:'#b590ff' };
const abilities = { str:'力量',dex:'敏捷',con:'体质',int:'智力',wis:'感知',cha:'魅力' };
const units = { ft:.3048, m:1, '米':1, '英尺':.3048, feet:.3048 };
function profile(item) {
  if (item?.type !== 'spell') return;
  const { target, range, activities,level,properties } = item._source.system;
  if (!Number.isInteger(level) || level<1 || level>9) return;
  const area = target?.template;
  const list = Object.values(activities ?? {});
  const a = list[0], part = a?.damage?.parts?.[0];
  const kind = part?.types?.[0];
  if (list.length !== 1 || a?.type !== 'save' || !['sphere','cylinder','radius'].includes(area?.type) ||
    !Object.hasOwn(abilities,a.save?.ability) || a.save.dc?.calculation !== 'spellcasting' ||
    !['half','none'].includes(a.damage?.onSave) || a.damage.parts?.length !== 1 || !part ||
    part.custom?.enabled || part.bonus || part.types?.length !== 1 || !Object.hasOwn(palette,kind) ||
    !Number.isInteger(part.number) || part.number<1 || part.number>100 || ![4,6,8,10,12,20].includes(part.denomination)) return;
  const unit = units[canvas.scene.grid.units];
  const factor = canvas.grid.size / (unit * canvas.grid.distance);
  const radius = Number(area.size)*units[area.units]*factor;
  const reach = Number(range?.value)*units[range?.units]*factor;
  if (![radius,reach].every(n=>Number.isFinite(n) && n>0 && n<100000)) return;
  const scaling = part.scaling;
  const extra = scaling?.mode==='whole' && !scaling.formula && Number.isSafeInteger(scaling.number) && scaling.number>=0
    ? scaling.number : null;
  return { item:item.id, name:item.name, kind, color:palette[kind], radius, reach, ability:a.save.ability, level, extra,
    concentration:!!properties?.includes?.('concentration'),
    half:a.damage.onSave==='half', formula:part.number+'d'+part.denomination, size:area.size+' '+area.units };
}

function prepareCast(spell,actor,rank) {
  if (!spell || !actor) throw new Error('找不到法术或施法者');
  if (!rank) return {...spell,rank:0,slotBefore:null};
  if (!Number.isInteger(rank) || rank<spell.level || rank>9 || (rank>spell.level && spell.extra===null))
    throw new Error('该法术不支持此环阶');
  const slot = slotAt(actor,rank);
  if (!slot.available) throw new Error(rank+' 环法术位不足，请在角色卡中核对资源');
  const [count,faces] = spell.formula.split('d');
  const dice = Number(count)+(rank-spell.level)*(spell.extra ?? 0);
  if (dice>100) throw new Error('升环骰数超出范围');
  return {...spell,formula:dice+'d'+faces,rank,slotBefore:slot.value};
}

function measure(plan,point) {
  const source = canvas.tokens.get(plan.from);
  if (!source?.visible || !game.user.isGM || canvas.scene.id !== plan.scene || canvas.visibility.active ||
      game.paused || game.linshe.campaign || game.system.id!=='dnd5e') throw new Error('请在守秘人视角、未暂停的原场景施法');
  const origin = source.center;
  const targets = [];
  let error;
  if (point.x<0 || point.y<0 || point.x>canvas.scene.width || point.y>canvas.scene.height) error = '超出地图';
  else if (Math.hypot(point.x-origin.x,point.y-origin.y)>plan.reach) error = '超出施法距离';
  else if (canvas.scene.walls.some(w=>blocks(w,'move') && intersection(origin,point,w)<1)) error = '施法路径被阻挡';
  const seen = new Set();
  for (const token of canvas.tokens.placeables) {
    if (!token.visible || Math.hypot(token.center.x-point.x,token.center.y-point.y)>plan.radius) continue;
    const actor = token.actor;
    if (!actor || seen.has(actor)) continue;
    seen.add(actor);
    const hp = actor.system?.attributes?.hp;
    const mod = actor.system?.abilities?.[plan.ability]?.save?.value;
    const traits = actor.system?.traits;
    const has = key => !!traits?.[key]?.value?.has?.(plan.kind);
    const multiplier = has('di') ? 0 : has('dr')===has('dv') ? 1 : has('dr') ? .5 : 2;
    const before = hp?.value, temp = hp?.temp ?? 0;
    if (![before,temp,mod].every(Number.isSafeInteger) || before<0 || temp<0) error = '目标缺少生命或豁免数据';
    const focus = actor===source.actor && plan.concentration ? plan.name : actor.getFlag('linshe','focusSpell') || '';
    const con = actor.system.abilities?.con?.save?.value;
    if (focus && !Number.isSafeInteger(con)) error='目标缺少专注豁免数据';
    targets.push({id:token.id,actor:actor.id,name:actor.name,before,temp,mod,multiplier,focus,con,x:token.center.x,y:token.center.y});
  }
  return { ...plan, caster:source.actor?.id,previousFocus:source.actor?.getFlag('linshe','focusSpell') || '',origin,point,targets,error };
}

async function settle(plan) {
  const user = game.userId;
  const options = { spell:plan.item };
  let message;
  const updates = [];
  await game.commit(async () => {
    const casterToken = canvas.scene.tokens.get(plan.from);
    const caster = casterToken?.actor;
    const spell = prepareCast(profile(game.items.get(plan.item)),caster,plan.rank);
    const live = measure(plan,plan.point);
    if (Object.keys(spell).some(k=>spell[k]!==plan[k]) || live.error || live.caster!==plan.caster || live.previousFocus!==plan.previousFocus ||
        JSON.stringify(live.targets)!==JSON.stringify(plan.targets) || live.origin.x!==plan.origin.x || live.origin.y!==plan.origin.y) {
      throw new Error('场景或角色发生变化，请重新瞄准');
    }
    const roll = await new Roll(plan.formula).evaluate();
    const rolls = [roll], results = [];
    for (const target of live.targets) {
      const token = canvas.scene.tokens.get(target.id), actor = token.actor;
      const save = await new Roll('1d20'+target.mod.signedString()).evaluate();
      rolls.push(save);
      const passed = save.total>=plan.dc;
      const base = passed ? (plan.half ? Math.floor(roll.total/2) : 0) : roll.total;
      const damage = Math.floor(base*target.multiplier);
      const after = Math.max(0,target.before-Math.max(0,damage-target.temp));
      const remaining = Math.max(0,target.temp-damage);
      const result = {...target,save:save.total,passed,damage,after,remaining};
      results.push(result);
      const changes = {};
      if (target.before!==after || target.temp!==remaining) Object.assign(changes,{'system.attributes.hp.value':after,'system.attributes.hp.temp':remaining});
      if (target.focus && damage>0) {
        const dc = actor.getConcentrationDC(damage);
        const check = after>0 ? await new Roll('1d20'+target.con.signedString()).evaluate() : null;
        if (check) rolls.push(check);
        const held = !!check && check.total>=dc;
        result.concentration = {dc,total:check?.total ?? null,held};
        if (!held) changes['flags.linshe.focusSpell']='';
      }
      if (!Object.keys(changes).length) continue;
      updates.push({actor,token,changes,after,remaining});
    }
    // Combine self damage and resource changes so every actor has one update.
    if (spell.rank || spell.concentration) {
      let row = updates.find(u=>u.actor===caster);
      if (!row) {
        row={actor:caster,token:casterToken,changes:{}};
        updates.push(row);
      }
      if (spell.rank) row.changes['system.spells.spell'+spell.rank+'.value']=spell.slotBefore-1;
      if (spell.concentration) row.changes['flags.linshe.focusSpell'] ??= spell.name;
    }
    for (const {actor,changes} of updates) {
      if (await actor._preUpdate(changes,options,user)===false || !Hooks.call('preUpdateActor',actor,changes,options,user))
        throw new Error('扩展取消了施法');
    }
    const receipt = { ...plan, targets:results, total:roll.total };
    const lines = results.map(r=>r.name+' '+r.save+(r.passed?' 成功':' 失败')+' · 伤害 '+r.damage+' · HP '+r.before+' → '+r.after+focusText(r));
    if (spell.rank) lines.unshift(spell.rank+' 环法术位 '+spell.slotBefore+' → '+(spell.slotBefore-1));
    message = new CONFIG.ChatMessage.documentClass({
      author:user, timestamp:Date.now(), whisper:[user], rolls:rolls.map(r=>r.toJSON()),
      speaker:{scene:plan.scene,token:plan.from,alias:canvas.tokens.get(plan.from).actor.name},
      flags:{linshe:{spell:receipt}},
      content:Handlebars.escapeExpression([plan.name+' · '+plan.formula+' = '+roll.total+' · '+abilities[plan.ability]+' DC '+plan.dc,...lines].join(' ／ ')),
    });
    if (await message._preCreate(message.toObject(),options,user)===false ||
        !Hooks.call('preCreateChatMessage',message,message.toObject(),options,user)) throw new Error('扩展取消了施法记录');
    for (const {actor,token,changes,after,remaining} of updates) {
      actor.updateSource(changes);
      const hp = actor.system.attributes.hp;
      if (after!==undefined && (hp.value!==after || (hp.temp ?? 0)!==remaining)) throw new Error('角色生命校验失败，已取消施法');
      if (actor===caster && spell.rank && slotAt(actor,spell.rank).value!==spell.slotBefore-1)
        throw new Error('法术位校验失败，已取消施法');
      if (actor.isToken) token.delta.capture(actor);
      else for (const scene of game.scenes) for (const piece of scene.tokens) if (piece.actorId===actor.id) piece.refreshActor();
    }
    game.messages.set(message.id,message);
  });
  // Post-commit listeners must never turn a saved cast into a retry.
  const notify = async fn => {
    try { await fn(); }
    catch (error) { Hooks.onError('施法已保存，扩展通知失败',error); }
  };
  for (const {actor,changes} of updates) {
    await notify(()=>actor._onUpdate(changes,options,user));
    Hooks.callAll('updateActor',actor,changes,options,user);
  }
  await notify(()=>message._onCreate(message.toObject(),options,user));
  Hooks.callAll('createChatMessage',message,options,user);
  Hooks.callAll('linsheSpellCast',message);
  return message;
}

function focusText(target) {
  const check = target.concentration;
  if (!check) return '';
  return ' · 专注'+(check.held?'维持':'中断')+(check.total==null?'':' '+check.total+' / DC '+check.dc);
}

export class SpellStage {
  controls(panel) {
    if (game.system.id!=='dnd5e' || !game.user.isGM || game.linshe.campaign || canvas.visibility.active) return;
    const box = element('section',undefined,'spell-stage');
    panel.append(box);
    box.append(element('strong','范围施法'));
    if (this.busy) return box.append(element('p','正在结算…'));
    if (this.aim) {
      const plan = this.aim;
      box.append(element('span',plan.name+' · '+plan.formula+' · DC '+plan.dc));
      box.append(element('small',plan.rank ? plan.rank+' 环法术位 '+plan.slotBefore+' → '+(plan.slotBefore-1) : '守秘人免消耗施法'));
      if (plan.concentration) box.append(element('small','需要专注'+(plan.previousFocus?'，将结束 '+plan.previousFocus:'')));
      if (this.locked) {
        box.append(element('small','范围内 '+plan.targets.length+' 个目标 · 包含友方和施法者'));
        for (const t of plan.targets) box.append(element('div',t.name+' · HP '+t.before+' · '+abilities[plan.ability]+t.mod.signedString()));
        box.append(action('确认施法',()=>this.resolve(),'primary'));
      } else box.append(element('small','单击地图锁定落点，右键或 Esc 取消'));
      box.append(action('取消瞄准',()=>this.select(null,true)));
      return;
    }
    const spells = game.items.map(profile).filter(Boolean);
    const casters = canvas.tokens.placeables.filter(t=>t.visible && t.actor?.system?.attributes?.spell);
    if (spells.length && casters.length) {
      const source = element('select'), choice = element('select'), dc = element('input'), rank=element('select');
      for (const t of casters) source.add(new Option(t.name || t.actor.name,t.id,false,t.controlled));
      for (const s of spells) choice.add(new Option(s.name+' · '+s.formula+' · '+s.size,s.item));
      const caster = ()=>canvas.tokens.get(source.value);
      dc.type='number'; dc.min=1; dc.max=99; dc.required=true;
      const describe=element('small');
      rank.required=true;
      const updateRanks=()=>{
        rank.replaceChildren();
        const spell=spells[choice.selectedIndex];
        for (let level=spell.level;level<=9;level++) {
          if (level>spell.level && spell.extra===null) break;
          const actor=caster()?.actor;
          const {available,value,max}=slotAt(actor,level);
          if (!available && !max) continue;
          const dice = available ? ' · '+prepareCast(spell,actor,level).formula : '';
          const option=new Option(level+' 环 · '+value+'/'+max+dice,level);
          option.disabled=!available;
          rank.add(option);
        }
        if (![...rank.options].some(o=>!o.disabled)) rank.add(new Option('法术位不足 · 请选择',''));
        rank.add(new Option('守秘人免消耗 · 原环',0));
        rank.selectedIndex=[...rank.options].findIndex(opt=>!opt.disabled);
        rank.onchange();
      };
      rank.onchange=()=>{
        describe.textContent=rank.value==='' ? '当前法术位不足，可由守秘人选择免消耗。' :
          Number(rank.value) ? '按棋子中心判定，确认后自动扣除法术位。' : '本次不扣法术位。';
      };
      choice.onchange=updateRanks;
      source.onchange=()=>{ dc.value=caster()?.actor.system.attributes.spell.dc ?? 10; updateRanks(); };
      source.onchange();
      for (const [name,field] of [['施法者',source],['法术',choice],['使用法术位',rank],['豁免难度 DC',dc]]) {
        const label = element('label',name);
        label.append(field);
        box.append(label);
      }
      box.append(describe);
      box.append(action('瞄准落点',()=>{
        if (!rank.reportValidity() || !dc.reportValidity()) return;
        try {
          this.clear();
          const spell=prepareCast(spells[choice.selectedIndex],caster().actor,Number(rank.value));
          this.aim = measure({...spell,scene:canvas.scene.id,from:source.value,dc:dc.valueAsNumber},caster().center);
          game.refresh();
        } catch (e) { ui.notifications.warn(e.message); }
      },'primary'));
    } else if (game.linshe.creating) box.append(element('small',!spells.length?'从「资料」导入范围法术，例如 Spells (SRD) 中的 Fireball。':'请先把角色放上地图。'));
    else box.append(element('small','当前没有可用的范围法术。'));
    const message = game.messages.contents.findLast(m=>m.flags?.linshe?.spell?.scene===canvas.scene.id);
    const last = message?.flags.linshe.spell;
    if (last && Array.isArray(last.targets)) {
      box.append(element('strong',last.name+' · '+last.total));
      if (last.rank) box.append(element('small',last.rank+' 环 · '+last.formula+' · 余量 '+(last.slotBefore-1)));
      for (const t of last.targets) {
        const temp = t.temp ? ' · 临时 '+t.temp+' → '+t.remaining : '';
        box.append(element('div',t.name+' · '+t.save+(t.passed?' 成功':' 失败')+' · HP '+t.before+' → '+t.after+temp+focusText(t)));
      }
      box.append(action('回放光效',()=>this.play(last)));
      if (game.linshe.describeSpell) box.append(action('AI 主持旁白',()=>game.linshe.describeSpell(message.id)
        .catch(e=>ui.notifications.warn(e.message))));
    }
  }
  clear() { this.aim = this.effect = null; this.locked = false; }
  move(point) {
    if (this.locked) return;
    try { this.aim = measure(this.aim,point); }
    catch { this.clear(); }
    canvas.paint();
  }
  select(point, cancel) {
    if (this.busy) return;
    if (cancel) this.clear();
    else {
      this.locked = false;
      this.move(point);
      if (this.aim?.error) return ui.notifications.warn(this.aim.error);
      this.locked = !!this.aim;
    }
    game.refresh();
  }
  play(record) {
    if (!game.user.isGM || canvas.visibility.active || record.scene!==canvas.scene.id ||
        !Object.hasOwn(palette,record.kind) || !(record.radius>0 && record.radius<100000) ||
        ![record.origin?.x,record.origin?.y,record.point?.x,record.point?.y].every(Number.isFinite)) return;
    this.clear();
    this.effect = {...record,color:palette[record.kind],start:performance.now()};
    canvas.paint();
  }
  labels(ctx,scale) {
    if (!this.effect || !game.user.isGM || canvas.visibility.active) return;
    const ms = performance.now()-this.effect.start;
    if (ms<510 || ms>=1900) return;
    const u = (ms-510)/1390;
    ctx.save();
    ctx.scale(1/scale,1/scale);
    ctx.globalAlpha = Math.min(1,u*10,(1-u)*4);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#100f1a';
    ctx.textAlign = 'center';
    ctx.font = 'bold 16px sans-serif';
    for (const t of this.effect.targets) {
      if (!Number.isFinite(t.x) || !Number.isFinite(t.y)) continue;
      const x=t.x*scale, y=t.y*scale-35-(canvas.environment.cycle ? 30*Math.sqrt(u) : 0);
      const text = (t.passed?'豁免成功':'豁免失败')+'  −'+t.damage;
      ctx.fillStyle = t.passed ? '#94ffed' : '#ffd09a';
      ctx.strokeText(text,x,y);
      ctx.fillText(text,x,y);
    }
    ctx.restore();
  }
  paint(ctx,scale) {
    const motion = canvas.environment.cycle;
    if (canvas.visibility.active || !game.user.isGM) return this.clear();
    if (this.aim) drawSpell(ctx,scale,this.aim,null,motion);
    else if (this.effect) {
      const ms = performance.now()-this.effect.start;
      if (ms>=1900) this.effect = null;
      else drawSpell(ctx,scale,this.effect,ms,motion);
    }
  }
  async resolve() {
    if (this.busy || !this.locked || !this.aim) return;
    this.busy = true;
    try {
      const message = await settle(this.aim);
      this.play(message.flags.linshe.spell);
    } catch (e) { this.clear(); ui.notifications.error(e.message); }
    finally { this.busy=false; game.refresh(); }
  }
}
