import {Hooks,randomID} from './core.js';
import {atmospheres,finishes} from './scene-effects.js';
import {paintDestination} from './isometric.js';
import {showSkillDice} from './dice-tray.js';
import {regionGeometry} from './region-geometry.js';
import {position,stateOf,last,pending,validateBranches,resetRoute} from './quest-graph.mjs';
import {editBranches,showChoices} from './quest-choice.js';
import {approachPath,traversal} from './navigation.js';
import {dndAliases,investigationDice,skillName,skillRating} from './check-rules.js';

const key='linshe.quests';
const enabled=()=>game.userId==='local' && game.user.isGM && !game.linshe.safeMode &&
  !game.linshe.campaign && game.system.id==='linshe' && canvas.scene;
export const route=()=>enabled() ? game.preferences[key]?.['scene:'+canvas.scene.id] : undefined;
export function activeStage() {
  return enabled() && route() ? stateOf(game.preferences[key],canvas.scene.id).stage : undefined;
}
export function canInvestigate(token,skill,entry=token?.combatant) {
  if (!token || token.hidden || entry?.hidden || entry?.isDefeated) return false;
  if (game.system.id==='linshe') return game.system.api.canAct(token.actor,skill);
  const system=token.actor?.system;
  const hp=system?.attributes?.hp ?? system?.attribs?.hp ?? system?.hp;
  return !!system && !system.outOfAction && (hp?.value ?? (typeof hp === 'number' ? hp : 1))>0;
}
const inside=stage=>Array.from(canvas.scene.regions.get(stage.region)?.tokens ?? []).filter(t=>canInvestigate(t,stage.skill));
function stageLabel(token,stage) {
  if (!stage.skill) return '确认到达';
  const {actor}=token;
  const bonus=questAssist(stage,token) ? ' · '+benefit(token) : '';
  return skillName(actor,stage.skill)+' · '+investigationDice(actor,stage.skill).toUpperCase()+bonus;
}

// A single pending aid belongs to this keeper's current stage and assignee.
// Free checks, nearby companions and the next stage never inherit it.
export function questAssist(stage,token) {
  if (!token || !stage?.skill || stage.agent!==token.id) return;
  const aid=route()?.assist;
  if (aid && aid.stage===stage.id && aid.target===token.id) return aid;
}
const benefit=token=>token.actor.system.ruleset==='dnd5e' ? '优势' : '奖励骰';
export function assistLabel(stage,token) {
  return token.name+' 下次「'+skillName(token.actor,stage.skill)+'」获得'+benefit(token);
}
export function canAssist(stage,helper,target,skill) {
  if (!stage?.skill || !target || target.id!==stage.agent || questAssist(stage,target) || !skill ||
      !canInvestigate(helper,skill) || !canInvestigate(target,stage.skill) || helper.actorId===target.actorId ||
      (helper.level ?? null)!==(target.level ?? null) || (helper.elevation ?? 0)!==(target.elevation ?? 0)) return false;
  const {ruleset,build,skills,skillModifiers}=helper.actor.system;
  const ratings=ruleset==='dnd5e' ? skillModifiers : skills;
  return ['coc7','dnd5e'].includes(ruleset) && build?.ruleset===ruleset && target.actor.system.ruleset===ruleset &&
    target.actor.system.build?.ruleset===ruleset && Object.hasOwn(ratings ?? {},skill);
}
export function inAssistRange(helper,target,origin) {
  const a=helper.object,b=target.object;
  if (!a?.visible || !b?.visible) return false;
  const gap=(Math.min(a.w,a.h)+Math.min(b.w,b.h)+canvas.grid.size)/2;
  const point=target.getCenterPoint();
  return Math.hypot(point.x-origin.x,point.y-origin.y)<=gap && !a.checkCollision(point,{origin}) &&
    !a.checkCollision(point,{origin,type:'sight'});
}
export async function rollInvestigation(token,skill,aid) {
  const {actor}=token;
  const mode=aid ? (actor.system.ruleset==='dnd5e' ? 'advantage' : 'bonus') : 'normal';
  const result=await actor.rollSkill(skill,{dice:investigationDice(actor,skill),mode,create:false,notify:false});
  if (aid) result.content+=' · '+aid.helper+'以「'+aid.skill+'」协助';
  return result;
}
function consumeAssist(stage,token,aid) {
  if (activeStage()!==stage || questAssist(stage,token)!==aid || !inside(stage).includes(token)) throw Error('任务、协助或位置已经变化');
  if (aid) delete route().assist;
}
const skies=['keep','','mist','embers','rain','snow'];

function finish(stage,token,check,speech) {
  const scene=canvas.scene;
  if (activeStage()!==stage || !inside(stage).includes(token)) throw Error('任务或位置已经变化');
  const door=scene.walls.get(stage.door);
  const light=scene.lights.get(stage.light);
  if (stage.door && !door?.door || stage.light && !light) return {error:'关联的门或灯已移除，请编辑当前阶段'};
  if (stage.sky!=='keep' && scene.flags?.linshe?.forecast) return {error:'自动天气已启用，请将任务天气设为保持'};
  canvas.visibility.remember();
  if (door) door.updateSource({ds:1});
  if (light) light.updateSource({hidden:false});
  if (stage.sky!=='keep') scene.updateSource({weather:stage.sky});
  if ([1,2,3,4,5,6].includes(stage.afterFx)) scene.updateSource({'flags.linshe.fxMode': stage.afterFx === 4 ? 0 : stage.afterFx});
  const record={id:stage.id,name:stage.name,actor:token.name,clue:stage.clue,at:game.time.worldTime,
    check:check?.content,displaySkill:check?.displaySkill};
  if (speech) record.speech=speech;
  if (stage.choices?.length) {
    record.question=stage.question;
    record.choices=stage.choices.map(c=>({...c}));
  }
  const q=route();
  delete q.assist;
  q.cursor=position(q)+1;
  q.history.push(record);
  return {record,scene,token,center:scene.regions.get(stage.region).center,finish:stage.finish};
}

// Compare with the pre-write snapshot. A stationary token only advances
// through an explicit action or a freshly resolved NPC skill check.
export function onQuestMutation(before,options) {
  // Placing a token while arranging the map must not consume a quest stage.
  if (game.linshe.authoring) return;
  const stage=activeStage();
  if (!stage || game.paused) return;
  const old=before.scenes.get(canvas.scene.id);
  const area=old?.regions.get(stage.region);
  if (!area) return;
  const actingToken=options?.npcTurn && canvas.scene.tokens.get(options.questToken);
  const step=actingToken && actingToken.getFlag('linshe','npcStep');
  const check=step?.journal?.at(-1)?.check;
  if (step?.mode==='assist') {
    if (!check) return;
    const target=canvas.scene.tokens.get(step.target);
    if (options.questStage!==stage.id || !canAssist(stage,actingToken,target,check.skill) ||
        !inAssistRange(actingToken,target,actingToken.getCenterPoint()))
      throw Error('同伴或通路已变化，请重新决定行动');
    if (check.success) route().assist={stage:stage.id,target:target.id,helper:actingToken.name,skill:check.displaySkill};
    return;
  }
  if (step?.mode==='quest' && check) consumeAssist(stage,actingToken,options.questAssist);
  for (const token of inside(stage)) {
    const was=old.tokens.get(token.id);
    if (!was) continue;
    if (!stage.skill) {
      if (options?.questStage===stage.id && options.questToken===token.id ||
          !area.inside.has(token.id) && (token.x!==was.position.x || token.y!==was.position.y || token.elevation!==was.position.elevation))
        return finish(stage,token,null,actingToken===token ? step?.speech : undefined);
    } else if (step?.mode==='quest' && actingToken===token && check?.success && check.skill===stage.skill) {
      return finish(stage,token,check,step.speech);
    }
  }
}

let burst;
export async function announceQuest(event) {
  if (!event) return;
  if (event.error) return ui.notifications.warn(event.error);
  const {record,scene,center,token}=event;
  Hooks.callAll('linsheQuestStage',scene,structuredClone(record));
  await token.object?.movementAnimationPromise;
  if (canvas.scene!==scene || last(route())!==record) return;
  const effects = canvas.sceneEffects;
  const custom = [null,'reveal','echo','focus',null,'bell'][event.finish];
  const showPulse = center && canvas.environment.cycle && !canvas.visibility.active && !effects.muted &&
    event.finish !== 4 && !custom && Hooks.call('linsheQuestPulse',scene,record.id,{x:center.x,y:center.y});
  const themed = showPulse && effects.enabled;
  const accent = custom || effects.iso.frame?.profile.cues?.[record.id] || (effects.mode === 2 ? 'echo' : 'reveal');
  const cue = (custom || themed) && effects.play(accent, center);
  burst=showPulse && !themed ? {scene,center,start:performance.now()} : null;
  canvas.paint();
  if (!record.choices) return ui.notifications.info(record.actor+' · '+record.name+'　'+record.clue,{scene:scene.id});
  if (canvas.environment.cycle) {
    const pause = cue?.kind === 'bell' ? Math.min(1600,cue.duration) : 0;
    await new Promise(resolve=>setTimeout(resolve,Math.max(pause,record.speech ? 1450 : 640)));
  }
  if (canvas.scene===scene && last(route())===record && !game.paused && !document.hidden) showChoices(route,true);
}
async function attempt(stage,t) {
  if (!t || game.paused || activeStage()!==stage || !inside(stage).includes(t)) throw Error('请先让可行动的角色进入区域并解除暂停');
  const aid=questAssist(stage,t);
  const result=stage.skill && await rollInvestigation(t,stage.skill,aid);
  const failed=result && !result.success;
  let event;
  if (!failed || aid) await game.commit(()=>{
    if (game.paused) throw Error('游戏已暂停');
    consumeAssist(stage,t,aid);
    if (failed) return;
    event=finish(stage,t,result);
    if (event.error) throw Error(event.error);
  },{questAction:true});
  if (result) {
    Hooks.callAll('linsheSkillCheck',t.actor,result,result.roll);
    await showSkillDice(t.name,result,result.roll);
    if (canvas.scene!==t.parent) return;
  }
  if (failed) return ui.notifications.warn(result.displaySkill+' · '+result.content);
  announceQuest(event);
}

export function manualAction(stage, onlyToken) {
  const scene=canvas.scene, region=scene.regions.get(stage.region);
  if (!region?.center) return;
  const present=inside(stage).filter(t=>!onlyToken || t===onlyToken);
  const party=present.length ? present : scene.tokens.filter(t=>(!onlyToken || t===onlyToken) && canInvestigate(t,stage.skill));
  const member=party.find(t=>t.object?.controlled) ?? party.find(t=>t.id===stage.agent) ?? party[0];
  if (!member) return {detail:stage.skill ? '没有可进行「'+stage.skill+'」检定的角色' : '没有可行动的角色',label:'等待角色'};
  const rating=stage.skill && investigationDice(member.actor,stage.skill)==='d100' ?
    ' · '+skillName(member.actor,stage.skill)+' '+Math.min(99,skillRating(member.actor,stage.skill)) : '';
  const detail=member.name+' · '+region.name+rating;
  if (present.length) return {member,detail,label:stageLabel(member,stage),run:()=>attempt(stage,member)};
  return {member,detail,label:'走近目标',async run(active=()=>true) {
    const token=member.object;
    const accept=p=>region.testPoint({...p,elevation:member.elevation,level:member.level});
    const path=approachPath(token,region.center,[],{accept});
    if (!path) throw Error('没有找到通路，请检查阻挡或拖动角色靠近目标');
    // framePath snaps without animation under reduced motion. A tall model
    // viewport may otherwise lose both the pawn and the off-screen target.
    if (canvas.environment.cycle || canvas.sceneEffects.iso.frame && !document.hidden) void canvas.framePath(path.points);
    for (const end of path.points.slice(1)) {
      if (!active() || game.paused || activeStage()!==stage || canvas.visibility.active || document.hidden) return;
      if (member.object!==token || !canInvestigate(member,stage.skill) || !traversal(token)(token.center,end) ||
          !await member.move({x:end.x-token.w/2,y:end.y-token.h/2})) throw Error('路线被阻挡，已停止移动');
    }
  }};
}

function edit(promptFor,region,existing) {
  const scene=canvas.scene;
  const regions=scene.regions.contents,doors=scene.walls.filter(w=>w.door),lights=scene.lights.contents;
  const list=docs=>['无',...docs.map((d,i)=>(i+1)+' · '+(d.name || (d.c ? d.c.slice(0,2).join(', ') : [d.x,d.y].join(', '))))];
  const index=(docs,id)=>docs.findIndex(d=>d.id===id)+1;
  const original=route();
  const agents=scene.tokens.filter(t=>t.isLinked && canInvestigate(t));
  const actors=scene.tokens.filter(t=>!t.hidden && t.actor).map(t=>t.actor);
  const fifth=actors.filter(actor=>actor.system.ruleset==='dnd5e');
  const skills=new Map([['','进入区域']]);
  for (const [key,name] of Object.entries(dndAliases)) {
    const label=fifth.length===actors.length ? name : key+' / 五版 · '+name;
    skills.set(key,fifth.length ? label : key);
  }
  const shared=new Set(Object.values(dndAliases));
  for (const actor of fifth) {
    for (const skill of Object.keys(actor.system.skillModifiers ?? {})) {
      if (!shared.has(skill)) skills.set(skill,skill);
    }
  }
  if (existing?.skill && !skills.has(existing.skill)) skills.set(existing.skill,existing.skill);
  const skillNames=[...skills.keys()];
  return promptFor(existing?'编辑任务阶段':'追加任务阶段',[
    ['name','阶段标题',existing?.name ?? region?.name],
    ['region','触发区域',Math.max(0,index(regions,existing?.region ?? region?.id)-1),regions.map(r=>r.name)],
    ['skill','区域内的条件',Math.max(0,skillNames.indexOf(existing?.skill)),[...skills.values()]],
    ['agent','向指定 AI 托管棋子提供目标',index(agents,existing?.agent),['不指派',...agents.map(t=>t.name)]],
    ['clue','完成后揭示',existing?.clue,'textarea'],
    ['finish','完成演出',existing?.finish ?? 0,finishes],
    ['afterFx','完成后场景特效',existing?.afterFx ?? 0,['保持',...atmospheres.slice(1,4),'恢复剧本默认',...atmospheres.slice(5)]],
    ['door','打开指定门（包括上锁的门）',index(doors,existing?.door),list(doors)],
    ['light','点亮已有光源',index(lights,existing?.light),list(lights)],
    ['sky','天气',Math.max(0,skies.indexOf(existing?.sky)),['保持','晴朗','薄雾','流萤','斜雨','飘雪']]
  ],data=>game.commit(()=>{
    if (!enabled() || scene!==canvas.scene || original!==route() || !scene.regions.has(regions[data.region]?.id))
      throw Error('区域已变化，请重新选择');
    if (!data.name || data.name.length>60 || data.clue.length>400) throw Error('标题限 1–60 字，线索限 400 字');
    const q=(game.preferences[key]??={})['scene:'+scene.id]??={stages:[],history:[]};
    const stage={id:existing?.id ?? randomID(),name:data.name,clue:data.clue,region:regions[data.region].id,
      finish:data.finish,afterFx:data.afterFx,
      skill:skillNames[data.skill],agent:agents[data.agent-1]?.id,door:doors[data.door-1]?.id,light:lights[data.light-1]?.id,sky:skies[data.sky]};
    if (existing) {
      const pos=q.stages.indexOf(existing);
      if (pos<position(q)) throw Error('已完成的阶段不能修改');
      if (q.assist?.stage===existing.id) delete q.assist;
      q.stages[pos]={...existing,...stage};
    } else q.stages.push(stage);
  }));
}

const expanded=new Set();
export function questControls(panel,element,action,promptFor,partyTravel) {
  if (!enabled()) return;
  const scene=canvas.scene,q=route(),stages=q?.stages ?? [],done=q?.history.length ?? 0;
  if (!game.linshe.creating && !stages.length && !done && !q?.arrival) return;
  const stage=activeStage(),cursor=position(q),row=last(q);
  const {locked,waiting}=stateOf(game.preferences[key],scene.id);
  const destination=waiting && game.scenes.get(row.choice.scene);
  const box=element('details',undefined,'quest-panel');
  box.open=expanded.has(scene.id);
  box.ontoggle=()=>{
    if (box.isConnected) box.open ? expanded.add(scene.id) : expanded.delete(scene.id);
  };
  let caption=done?'已结束 · '+done:game.linshe.creating?'编排阶段':'已抵达';
  if (pending(q)) caption='等待抉择';
  else if (locked) caption='等待前置剧情';
  else if (stage) caption=(cursor+1)+' / '+stages.length+'　'+stage.name;
  else if (waiting) caption=(row.travel==='ready'?'下一站 · ':'等待返回 · ')+(destination?.name ?? '已移除');
  box.append(element('summary','场景任务　'+caption));
  panel.append(box);
  const button=(text,fn)=>action(text,()=>Promise.resolve().then(fn).catch(e=>ui.notifications.warn(e.message)));
  if (game.linshe.creating && q && !done && !q.arrival) box.append(button(q.requireArrival?'解除前置要求':'要求其他场景分支解锁',()=>game.commit(()=>{
    if (route()!==q || q.history.length) throw Error('进度已改变');
    q.requireArrival=!q.requireArrival;
  })));
  if (locked) box.append(element('p','在另一张地图的任务分支中选择这里，带队抵达后即可开始。'));
  if (q?.arrival) {
    const {source,label,clue}=q.arrival;
    box.append(element('p','来自 '+(game.scenes.get(source)?.name ?? '旧场景')+' · '+label));
    if (clue) box.append(element('small',clue));
  }
  for (const record of q?.history ?? []) {
    const line=element('p','✓ '+record.name+' · '+record.actor);
    if (record.check) line.append(element('small',[record.displaySkill,record.check].filter(Boolean).join(' · ')));
    if (record.clue) line.append(element('small',record.clue));
    if (record.choice) line.append(element('small','◆ '+record.choice.label));
    box.append(line);
  }
  if (!game.linshe.creating && pending(q)) box.append(button('决定下一步',()=>showChoices(route)));
  if (!game.linshe.creating && destination && row.travel==='ready') partyTravel(box,destination.id);
  if (!game.linshe.creating && waiting && (row.travel==='away' || !destination)) box.append(button('手动接续本图',()=>game.commit(()=>{
    if (route()!==q || last(q)!==row) throw Error('进度已改变');
    row.travel='done';
  })));
  if (stage && !game.linshe.creating) {
    const region=scene.regions.get(stage.region);
    const tokens=inside(stage);
    const selected=scene.tokens.get(stage.agent) ?? tokens[0] ?? scene.tokens.find(t=>canInvestigate(t,stage.skill));
    const location=element('p');
    const describe=token=>{
      location.textContent=(region?.name ?? '区域缺失')+'　'+(skillName(token?.actor,stage.skill) || '进入区域');
    };
    describe(selected);
    box.append(location);
    if (stage.agent) box.append(element('small','AI 目标 · '+(scene.tokens.get(stage.agent)?.name ?? '棋子已移除')+'（需开启对应棋子的 AI 托管）'));
    const agent=scene.tokens.get(stage.agent);
    const aid=questAssist(stage,agent);
    if (aid && agent?.actor) box.append(element('small',aid.helper+'以「'+aid.skill+'」协助 · '+assistLabel(stage,agent)));
    if (tokens.length) {
      const select=element('select');
      for (const t of tokens) select.add(new Option(t.name,t.id));
      if (tokens.includes(selected)) select.value=selected.id;
      const run=button('',()=>attempt(stage,scene.tokens.get(select.value)));
      select.onchange=()=>{
        const member=scene.tokens.get(select.value);
        describe(member);
        run.textContent=stageLabel(member,stage);
      };
      select.onchange();
      box.append(select,run);
    } else box.append(element('small','将棋子移入高亮区域'));
  }
  if (!game.linshe.creating) return;
  const editor=element('details',undefined,'quest-editor');
  editor.append(element('summary','编排任务'));
  for (const [i,s] of stages.entries()) {
    if (i<cursor) continue;
    const line=element('div');
    line.append(element('span',(i+1)+' · '+s.name));
    const change=remove=>game.commit(()=>{
      if (route()!==q || q.stages[i]!==s || i<position(q)) throw Error('进度已改变');
      q.stages.splice(i,1);
      if (!remove) q.stages.splice(i-1,0,s);
      if (q.assist && q.assist.stage!==activeStage()?.id) delete q.assist;
      validateBranches(q.stages);
    });
    if (i>cursor) line.append(button('上移',()=>change(false)));
    line.append(button(s.choices?.length?'分支 '+s.choices.length:'分支',()=>editBranches(q,s,route,promptFor)));
    if (scene.regions.size) line.append(button('编辑',()=>edit(promptFor,null,s)));
    line.append(button('移除',async()=>{
      if (await foundry.applications.api.DialogV2.confirm({window:{title:'移除阶段'},content:'移除此未完成阶段？'})) await change(true);
    }));
    editor.append(line);
  }
  if (scene.regions.size) editor.append(button('追加阶段',()=>edit(promptFor,scene.regions.contents[0])));
  else editor.append(element('p','用地图上方「绘图 → 触发区域」拖出范围，再添加任务阶段。'));
  if (done || q?.arrival) editor.append(button('重置进度',async()=>{
    if (await foundry.applications.api.DialogV2.confirm({window:{title:'重置任务'},content:'清除完成记录并回到第一阶段？保留地图、天气、场景特效和门灯状态。'}))
      await game.commit(()=>{if (route()===q) resetRoute(q);});
  }));
  box.append(editor);
}

export function questAnimating() {
  return enabled() && !canvas.visibility.active && (activeStage() || burst?.scene===canvas.scene && performance.now()-burst.start<1600);
}
// The guide is a bearing, not a movement path. Keep the region geometry
// and let the existing pathfinder decide how to approach it.
function paintBearing(ctx,scale,region,time) {
  const {x,y}=region.center;
  const piece=canvas.tokens.get(game.linshe.manualToken);
  const ink='#222420',orange='#ff7824';
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1/scale,1/scale);
  if (piece?.visible) {
    const dx=(piece.displayCenter.x-x)*scale,dy=(piece.displayCenter.y-y)*scale;
    if (Math.hypot(dx,dy)>55) {
      ctx.beginPath();
      ctx.moveTo(dx,dy);
      ctx.lineTo(0,0);
      ctx.lineCap='round';
      ctx.setLineDash([2,8]);
      ctx.strokeStyle=ink;
      ctx.lineWidth=4;
      ctx.stroke();
      ctx.strokeStyle=orange;
      ctx.lineWidth=2;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  const ring=(r,color,width) => {
    ctx.beginPath();
    ctx.arc(0,0,r,0,Math.PI*2);
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.stroke();
  };
  ring(15+Math.sin(time*3)*2,orange,2);
  ring(5,ink,3);
  ctx.translate(0,-34+Math.sin(time*2)*2);
  ctx.shadowColor='#18191155';
  ctx.shadowBlur=7;
  ctx.shadowOffsetY=3;
  ctx.beginPath();
  ctx.arc(0,0,16,Math.PI*.77,Math.PI*2.23);
  ctx.lineTo(0,24);
  ctx.closePath();
  ctx.fillStyle=orange;
  ctx.fill();
  ctx.shadowColor='transparent';
  ctx.lineWidth=2;
  ctx.strokeStyle=ink;
  ctx.stroke();
  ring(7,ink,2);
  ring(1,ink,3);
  ctx.font='bold 13px system-ui';
  const name=region.name || '';
  const w=Math.min(ctx.measureText(name).width,144);
  if (w) {
    ctx.fillStyle='#fffef7';
    ctx.beginPath();
    ctx.roundRect(-w/2-10,-48,w+20,24,3);
    ctx.fill();
    ctx.lineWidth=1;
    ctx.strokeStyle=ink;
    ctx.stroke();
    ctx.fillStyle=ink;
    ctx.textAlign='center';
    ctx.fillText(name,0,-31,w);
  }
  ctx.restore();
}

export function paintQuest(ctx,scale) {
  if (!questAnimating()) return;
  const stage=activeStage(),region=canvas.scene.regions.get(stage?.region);
  const time=canvas.environment.cycle ? canvas.environment.seconds : 0;
  ctx.save();
  if (region?.center && canvas.sceneEffects.iso.frame && !game.linshe.authoring) {
    paintDestination(ctx,region,scale,time,canvas.tokens.get(game.linshe.manualToken));
  } else if (region) {
    const path=regionGeometry(region).path();
    ctx.lineWidth=1.5/scale;
    ctx.fillStyle='#ff792618';
    ctx.fill(path,'evenodd');
    ctx.strokeStyle='#e15f16bd';
    ctx.setLineDash([5/scale,5/scale]);
    ctx.stroke(path);
    ctx.setLineDash([]);
    if (region.center) paintBearing(ctx,scale,region,time);
  }
  if (burst?.scene===canvas.scene && burst.center && canvas.environment.cycle) {
    const p=(performance.now()-burst.start)/1600;
    if (p<1) {
      ctx.translate(burst.center.x,burst.center.y);
      ctx.globalCompositeOperation='lighter';
      ctx.shadowColor='#ffcd67';
      ctx.shadowBlur=9;
      ctx.strokeStyle='#ffda87';
      ctx.fillStyle='#fff0af';
      ctx.globalAlpha=(1-p)**2;
      ctx.lineWidth=3/scale;
      const radius=(1-(1-p)**3)*canvas.grid.size*2;
      ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.stroke();
      for (let i=0;i<36;i++) {
        const a=i*2.4+p*.35,r=radius*(.6+(i%7)*.12);
        ctx.fillRect(Math.cos(a)*r,Math.sin(a)*r,3/scale,3/scale);
      }
    }
  }
  ctx.restore();
}
