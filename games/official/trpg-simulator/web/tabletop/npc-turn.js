import { Hooks } from './core.js';
import { revealChange } from './transitions.js';
import { skillName } from './check-rules.js';
import {showSkillDice} from './dice-tray.js';
import {announceQuest,activeStage,route,manualAction,canInvestigate,canAssist,assistLabel,inAssistRange,questAssist,rollInvestigation} from './quests.js';
import {last,pending as deciding} from './quest-graph.mjs';
import {showChoices,showEnding} from './quest-choice.js';
import {travel} from './party-travel.js';
import { element,action } from './applications.js';
import { neighbours,traversal,paintPath,approachPath } from './navigation.js';

const modes={follow:'跟随',avoid:'避让',guard:'护卫'};
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const performer=entry=>game.linshe.performer?.(entry?.token?.actorId);
const supportsPolicy=entry=>performer(entry)?.kind!=='player' &&
  (['linshe','dnd5e'].includes(game.system.id) || performer(entry)?.kind==='character');
const policy=entry=>supportsPolicy(entry) ? entry.getFlag('linshe','npc') : undefined;
const canParticipate=entry=>canInvestigate(entry?.token,undefined,entry);
import { history } from './npc-memory.js';
const receipt=entry=>history(entry.token)?.step ?? entry.token?.getFlag('linshe','npcStep');
function remember(entry,combat,config,label,decision) {
  const previous=receipt(entry);
  const journal=Array.isArray(previous?.journal) ? previous.journal.slice(-11) : [];
  if (!journal.length && previous?.memory) {
    const {combat,round,label,speech,memory}=previous;
    journal.push({combat,round,label,speech,memory});
  }
  const bonds=Array.isArray(previous?.bonds) ? previous.bonds.filter(b=>b?.id).slice(-40) : [];
  const other=combat.combatants.get(config.target);
  // The token flag is merged with the previous turn. Clear the target when
  // waiting or pursuing an objective, so observers see the actual last action.
  const target=other?.tokenId ?? null;
  const mode=config.mode;
  const note={combat:combat.id,round:combat.round,sceneName:canvas.scene.name,label,mode,target,speech:decision?.speech,memory:decision?.memory};
  if (target && mode!=='wait') {
    const actorId=other.token?.isLinked ? other.token.actorId : undefined;
    const index=bonds.findIndex(b=>actorId && b.actorId ? b.actorId===actorId : b.id===target);
    const old=index<0 ? 0 : Number(bonds.splice(index,1)[0].score)||0;
    const score=Math.clamp(old+(mode==='avoid'?-1:1),-5,5);
    bonds.push({id:target,actorId,name:other.name,score});
    note.delta=score-old;
  }
  return {...note,journal:[...journal,note],bonds:bonds.slice(-40)};
}

function memoryPanel(last) {
  const panel=element('section',undefined,'npc-memory');
  if (Array.isArray(last?.bonds)) for (const bond of last.bonds) {
    const line=element('div',undefined,'npc-bond');
    const score=Math.clamp(Number(bond?.score)||0,-5,5);
    line.append(element('span',bond?.name),element('strong',score>0?'+'+score:String(score)));
    const meter=element('div');
    for (let i=-5;i<=5;i++) {
      const tick=element('i');
      if (i===0) tick.className='zero';
      else if (score>0 && i>0 && i<=score) tick.className='warm';
      else if (score<0 && i<0 && i>=score) tick.className='cool';
      meter.append(tick);
    }
    line.append(meter);
    panel.append(line);
  }
  if (last?.chapters?.length) {
    const past=element('details');
    past.append(element('summary','往日足迹 · '+last.chapters.length));
    for (const chapter of [...last.chapters].reverse()) {
      const item=element('article');
      item.append(element('strong',chapter.scene),element('p',chapter.memory || chapter.action));
      past.append(item);
    }
    panel.append(past);
  }
  if (Array.isArray(last?.journal)) {
    const log=element('details');
    log.append(element('summary','行动手记 · '+last.journal.length));
    for (const note of [...last.journal].reverse()) {
      const item=element('article');
      item.append(element('strong',(note.sceneName ? note.sceneName+' · ' : '')+'第 '+note.round+' 轮 · '+note.label));
      if (note.check) item.append(element('div',(note.check.displaySkill ?? note.check.skill)+' · '+note.check.content,'npc-check'));
      if (note.speech) item.append(element('p','「'+note.speech+'」'));
      if (note.memory) item.append(element('small',note.memory));
      log.append(item);
    }
    panel.append(log);
  }
  return panel;
}
const played=(entry,combat)=>{
  const last=receipt(entry);
  return last?.combat===combat.id && last.round>=combat.round;
};
let pending;
let awaitingDecision;
let exploring;
let operating=false;
let waitingForCompanion;
let aiEpoch=0;
const turnGuard=Symbol('npcTurnGuard');

// Return manual control while the host aborts the model request. A save
// already in progress must settle before another action can start.
function interruptTurns() {
  aiEpoch++;
  awaitingDecision?.controller.abort();
  if (exploring?.advancing) exploring.stopped=true;
  else exploring=null;
  if (pending && !pending.committing) {
    pending.notice?.remove();
    pending=null;
  }
  game.linshe.refreshExploration?.();
}

let bubble;
function speak(entry,speech) {
  if (!speech) return;
  const image=performer(entry)?.standing;
  const portrait=image && new Image();
  if (portrait) portrait.src=image;
  bubble={entry,speech,portrait,start:performance.now(),turn:game.combat?.combatant};
  const active=bubble;
  const tick=()=>{
    if (active!==bubble) return;
    if (performance.now()-active.start>5600 || active.turn!==game.combat?.combatant) bubble=null;
    canvas.paint();
    if (bubble) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function drawNpcSpeech(ctx,scale) {
  if (!bubble || !game.user.isGM || canvas.visibility.active) return;
  const token=bubble.entry.token?.object;
  if (!token?.visible || token.document.parent!==canvas.scene) return;
  const {x,y}=token.displayCenter;
  const elapsed=performance.now()-bubble.start;
  const fade=canvas.environment.cycle ? Math.max(0,Math.min(1,elapsed/300,(5600-elapsed)/300)) : 1;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(1/scale,1/scale);
  ctx.globalAlpha=fade;
  ctx.font='bold 15px sans-serif';
  ctx.textAlign='left';
  ctx.textBaseline='alphabetic';
  const art=bubble.portrait;
  const hasArt=art?.naturalWidth>0 && art.complete;
  const inset=hasArt ? 64 : 0;
  const m=ctx.getTransform();
  const lineWidth=Math.min(245,ctx.canvas.width/m.a-inset-56);
  const lines=[''];
  for (const ch of bubble.speech) {
    if (ctx.measureText(lines.at(-1)+ch).width>lineWidth) lines.push('');
    lines[lines.length-1]+=ch;
  }
  const width=Math.max(...lines.map(line=>ctx.measureText(line).width))+34+inset;
  const height=Math.max(lines.length*23+22,hasArt ? 80 : 0);
  const left=Math.max(8-m.e/m.a,Math.min(-width/2,(ctx.canvas.width-m.e)/m.a-width-8));
  const gap=token.h*scale/2+25;
  const above=-height-gap;
  const below=gap+12;
  const blocked=canvas.tokens.placeables.some(other=>{
    if (other===token || !other.visible) return false;
    const dx=(other.displayCenter.x-x)*scale,dy=(other.displayCenter.y-y)*scale;
    return dx>left-other.w*scale/2 && dx<left+width+other.w*scale/2 &&
      dy>above-other.h*scale/2-20 && dy<above+height+other.h*scale/2;
  });
  const top=(m.f/m.d>gap+height+10 && (!blocked || (ctx.canvas.height-m.f)/m.d<below+height) ? above : below)+6*(1-fade);
  ctx.translate(left,top);
  const fill=ctx.createLinearGradient(0,0,width,height);
  fill.addColorStop(0,'#153642fa');
  fill.addColorStop(1,'#182138fc');
  ctx.shadowBlur=14;
  ctx.shadowColor='#08111cbb';
  ctx.fillStyle=fill;
  ctx.beginPath();
  ctx.roundRect(0,0,width,height,12);
  ctx.fill();
  ctx.shadowBlur=0;
  ctx.strokeStyle='#91d6c8';
  ctx.lineWidth=1;
  ctx.stroke();
  ctx.fillStyle='#fff0cb';
  if (hasArt) {
    const scale=Math.min(inset/art.naturalWidth, (height-5)/art.naturalHeight);
    const w=art.naturalWidth*scale,h=art.naturalHeight*scale;
    ctx.drawImage(art,8+(inset-w)/2,height-h-2,w,h);
  }
  lines.forEach((line,i)=>ctx.fillText(line,17+inset,height/2-(lines.length-1)*11.5+5+23*i));
  ctx.restore();
}

// Pick a reachable endpoint. A single movement transaction also saves the
// round marker, so a rollback or repeated turn cannot move a token twice.
function choose(entry,combat,decision) {
  const config={...policy(entry),...decision};
  if (decision?.mode==='quest' || decision?.mode==='assist') {
    const stage=activeStage(),token=entry.token.object;
    if (!stage || stage.id!==decision.stage || !token?.visible) return;
    const area=canvas.scene.regions.get(stage.region);
    if (!area?.center || !Number.isInteger(config.steps) || config.steps<1 || config.steps>12) return;
    const assisting=decision.mode==='assist';
    const other=assisting && combat.combatants.get(decision.target);
    if (assisting) {
      if (!other || !canAssist(stage,entry.token,other.token,decision.skill)) return;
    } else if (stage.agent!==entry.token.id) return;
    const origin=token.center,clear=traversal(token);
    const accept=assisting ? p=>inAssistRange(entry.token,other.token,p) :
      p=>area.testPoint({...p,elevation:entry.token.elevation,level:entry.token.level});
    const destination=assisting ? other.token.getCenterPoint() : area.center;
    const path=approachPath(token,destination,[],{compact:false,accept});
    if (!path && !assisting) return;
    let end=origin;
    for (const point of path?.points.slice(1) ?? []) {
      if (distance(origin,point)>canvas.grid.size*config.steps+.001 || !clear(origin,point)) break;
      end=point;
    }
    return {token,origin,end,mode:decision.mode,target:assisting ? other.token.name : area.name,arrived:accept(end)};
  }
  if (decision?.mode==='wait') {
    const token=entry.token.object;
    return {origin:token.center,end:token.center,token,mode:'wait',target:''};
  }
  if (!Object.hasOwn(modes,config?.mode) || !Number.isInteger(config.steps) || config.steps<1 || config.steps>12) return;
  const token=entry.token?.object;
  const other=combat.combatants.get(config.target);
  if (!canParticipate(other)) return;
  const target=other.token.object;
  if (!token?.visible || !target?.visible || target===token) return;
  const origin=token.center, anchor=target.center;
  const grid=canvas.grid, clear=traversal(token);
  const max=grid.size*config.steps;
  const minGap=(Math.min(token.w,token.h)+Math.min(target.w,target.h))/2;
  const hazard=game.messages.contents.findLast(m=>m.flags?.linshe?.spell?.scene===canvas.scene.id)?.flags.linshe.spell?.point;
  const guard=config.mode==='guard' && Number.isFinite(hazard?.x) && Number.isFinite(hazard?.y);
  const toward=guard ? Math.atan2(hazard.y-anchor.y,hazard.x-anchor.x) : 0;
  const goal=guard ? {x:anchor.x+Math.cos(toward)*minGap,y:anchor.y+Math.sin(toward)*minGap} : anchor;
  const score=p=>config.mode==='avoid' ? -distance(p,anchor) : guard ? distance(p,goal) : Math.max(0,distance(p,anchor)-minGap);
  let best=origin, bestCost=score(origin);
  const consider=p=>{
    const length=distance(origin,p);
    const cost=score(p)+length*.025;
    if (length<=max+.001 && cost<bestCost-.01 && clear(origin,p)) { best=p;bestCost=cost; }
  };
  // Follow a route around corners across successive rounds, stopping before
  // the first occluded segment so the persisted move never cuts through walls.
  if (config.mode!=='avoid' && token.checkCollision(anchor)) {
    const route=approachPath(token,anchor,[],{reach:minGap+grid.size*.65,compact:false});
    if (route) {
      for (const point of route.points.slice(1)) {
        if (distance(origin,point)>max+.001 || !clear(origin,point)) break;
        best=point;
      }
      return {origin,end:best,token,mode:config.mode,target:target.name};
    }
  }
  if (grid.isGridless) {
    const direction=Math.atan2(goal.y-origin.y,goal.x-origin.x);
    for (let i=0;i<32;i++) {
      const angle=direction+i*Math.PI/16;
      for (let n=1;n<=config.steps*2;n++) consider({
        x:origin.x+Math.cos(angle)*n*grid.size/2,y:origin.y+Math.sin(angle)*n*grid.size/2,
      });
    }
  } else {
    const queue=[origin], seen=new Set();
    for (let i=0;i<queue.length && i<1024;i++) {
      for (const p of neighbours(queue[i],grid,token)) {
        const key=Math.round(p.x*100)+','+Math.round(p.y*100);
        if (seen.has(key) || distance(origin,p)>max+.001) continue;
        seen.add(key);
        queue.push(p);
        consider(p);
      }
    }
  }
  return {origin,end:best,token,mode:config.mode,target:target.name};
}

function allowed(combat,entry) {
  return game.user.isGM && !game.linshe.campaign && !game.linshe.safeMode && game.combat===combat &&
    combat.started && !game.paused && !canvas.visibility.active && combat.scene===canvas.scene.id &&
    combat.combatant===entry && canParticipate(entry) && !played(entry,combat);
}

async function run(combat,entry,continueTurn=()=>true) {
  if (!entry || !allowed(combat,entry) || !policy(entry)?.mode || document.hidden) return;
  const round=combat.round;
  const epoch=aiEpoch;
  const active=()=>continueTurn() && epoch===aiEpoch && !document.hidden;
  await game.linshe.afterTurnWrites();
  if (!active() || !allowed(combat,entry) || round!==combat.round || !policy(entry)?.mode) return;
  if (pending || operating) return;
  let decision;
  const revision=game.linshe.worldRevision?.();
  const ai=policy(entry).mode==='ai';
  if (ai) {
    if (!game.linshe.npcDecision || !game.linshe.npcEnabled) return;
    if (awaitingDecision) return ui.notifications.info('上一条 AI 请求尚未结束，可以先手动操作');
    const request={entry,controller:new AbortController()};
    pending=awaitingDecision=request;
    game.linshe.refreshExploration?.();
    if (!exploring) request.notice=ui.notifications.info(entry.name+' 正在观察局势…',{scene:canvas.scene.id});
    try {
      decision=await game.linshe.npcDecision(entry.id,request.controller.signal);
      if (!active() || !game.linshe.npcEnabled || pending!==request || !allowed(combat,entry) || combat.round!==round || revision!==game.linshe.worldRevision()) return;
    } catch(e) { if (active()) ui.notifications.warn(e.message); return; }
    finally {
      request.notice?.remove();
      if (awaitingDecision===request) awaitingDecision=null;
      if (pending===request) pending=null;
      game.linshe.refreshExploration?.();
    }
  }
  const plan=choose(entry,combat,decision);
  if (!plan) return ui.notifications.warn('托管目标不在场，请重新选择');
  const {token,origin,end,mode,target}=plan;
  pending=Object.assign(plan,{entry});
  const current=()=>active() && pending===plan && (!ai || game.linshe.npcEnabled) && allowed(combat,entry) &&
    combat.round===round && revision===game.linshe.worldRevision?.();
  try {
    game.linshe.refreshExploration?.();
    if (exploring && canvas.environment.cycle && distance(origin,end)>.01) void canvas.framePath([origin,end]);
    canvas.paint();
    if (canvas.environment.cycle) await new Promise(resolve=>setTimeout(resolve,520));
    if (!current()) return;
    const live=choose(entry,combat,decision);
    if (!live || live.mode!==mode || live.target!==target || live.arrived!==plan.arrived ||
        distance(live.origin,origin)>.01 || distance(live.end,end)>.01) return;
    const stationary=distance(origin,end)<.01;
    let label;
    if (mode==='quest') label=(plan.arrived?'调查':'前往')+' · '+target;
    else if (mode==='assist') label=(plan.arrived?'协助':stationary?'通路受阻，等待协助':'靠近以协助')+' · '+target;
    else if (mode==='wait') label=decision.light ? '点亮引航灯' : '原地等待';
    else label=modes[mode]+' · '+target+(stationary?'（原地）':'');
    const mark=remember(entry,combat,decision ?? policy(entry),label,decision);
    // Token flags merge recursively. Movement must clear the previous roll.
    mark.check=null;
    const note=mark.journal.at(-1);
    mark.origin=origin;
    mark.end=end;
    let check;
    const stage=activeStage();
    const skill=plan.arrived===false ? undefined : mode==='quest' ? stage?.skill : decision?.skill;
    const aid=mode==='quest' && skill ? questAssist(stage,entry.token) : undefined;
    if (game.system.id==='linshe' && skill && game.system.api.canAct(entry.actor,skill)) {
      const {roll,...result}=await rollInvestigation(entry.token,skill,aid);
      if (!current()) return;
      if (mode==='assist' && result.success) result.content+=' · '+assistLabel(stage,combat.combatants.get(decision.target).token);
      mark.check=note.check=result;
      check={roll,result};
    } else if (mode==='quest' && skill) {
      throw Error(entry.name+' 无法检定「'+skillName(entry.actor,skill)+'」，请更换任务指派');
    }
    const changes={'flags.linshe.npcStep':mark};
    let quest;
    const options={npcTurn:true,[turnGuard]:current,beaconItem:decision?.light,questToken:entry.token.id,
      questStage:decision?.stage,questAssist:aid,onQuest:event=>{quest=event;}};
    plan.committing=true;
    game.linshe.refreshExploration?.();
    const ok=stationary ? await entry.token.update(changes,options) :
      await entry.token.move({x:end.x-token.w/2,y:end.y-token.h/2,...changes},options);
    if (ok) {
      Hooks.callAll('linsheNpcTurn',entry,mark);
      if (check) {
        Hooks.callAll('linsheSkillCheck',entry.actor,check.result,check.roll);
        await entry.token?.object?.movementAnimationPromise;
        if (active()) await showSkillDice(entry.name,check.result,check.roll,true);
      }
      if (quest) void announceQuest(quest);
      if (active()) {
        if (mark.speech) speak(entry,mark.speech);
        else ui.notifications.info(entry.name+' · '+label);
      }
      return true;
    }
  } catch (error) { if (active() || plan.committing) ui.notifications.warn(error.message); }
  finally {
    if (pending===plan) pending=null;
    game.linshe.refreshExploration?.();
    canvas.paint();
  }
}

// The caller may be in the 1.8 s pause between automatic turns. Stop the
// queued advance, but let a current decision, roll or save finish first.
function pauseIfRequested() {
  if (!waitingForCompanion || pending || awaitingDecision || exploring?.advancing || operating) return;
  const resume=waitingForCompanion;
  waitingForCompanion=null;
  interruptTurns();
  resume();
}

export function installNpcTurns() {
  if (!game.linshe.npcDecision || !game.user.isGM) return;
  game.linshe.pauseForCompanion = async () => {
    if (waitingForCompanion) return false;
    const scene=canvas.scene;
    await new Promise(resolve=>{
      waitingForCompanion=resolve;
      pauseIfRequested();
      if (waitingForCompanion) ui.notifications.info('完成当前行动后暂停，稍候就能和队友互动');
    });
    return canvas.scene===scene && !document.hidden;
  };
  for (const event of ['linsheNpcToggle','pauseGame','canvasTearDown','linsheWorldSync']) Hooks.on(event,interruptTurns);
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) interruptTurns(); });
  // A queued update can outlive its turn. Recheck inside the document write,
  // after earlier saves and async document validation have finished.
  Hooks.on('preUpdateToken',(_token,_changes,options)=>options?.[turnGuard]?.());
  Hooks.on('updateCombat',(combat,changes,options,userId)=>{
    if (!exploring && userId===game.userId && !options.remote && options.direction===1 && ('turn' in changes || 'round' in changes))
      return run(combat,combat.combatant).finally(pauseIfRequested);
  });
}

function explorationIssue(stage) {
  const combat=game.combat;
  if (combat && combat.scene!==canvas.scene.id) {
    const name=game.scenes.get(combat.scene)?.name ?? '其他场景';
    return '请先结束「'+name+'」的遭遇';
  }
  if (combat && !combat.started) return '请先在「遭遇」中开始回合';
  if (!stage?.agent) return;
  const token=canvas.scene.tokens.get(stage.agent);
  if (!canInvestigate(token)) return '指派角色无法行动，请在「遭遇」中更换';
  if (stage.skill && !game.system.api.canAct(token.actor,stage.skill)) return token.name+'缺少「'+skillName(token.actor,stage.skill)+'」，请更换指派';
}

// Auto-play is local to this window. A revision, scene or seat change while
// waiting for the model must never advance someone else's turn.
async function explore(beginEncounter,refresh,passTurn) {
  if (exploring || pending || awaitingDecision || operating || !game.linshe.npcEnabled) return;
  const scene=canvas.scene;
  const session=exploring={advancing:false};
  async function advance(fn) {
    session.advancing=true;
    try { return await fn(); }
    finally { session.advancing=false; pauseIfRequested(); }
  }
  const active=()=>exploring===session && !session.stopped && game.linshe.npcEnabled && !document.hidden &&
    !game.paused && !canvas.visibility.active && canvas.scene===scene;
  try {
    refresh();
    const combat=game.combat ?? await advance(beginEncounter);
    if (!combat || !active()) return;
    if (passTurn) {
      if (combat.combatant!==passTurn || performer(passTurn)?.kind!=='player' || combat.scene!==scene.id) return;
      await advance(()=>combat.nextTurn());
    }
    for (let i=0;i<12 && active() && activeStage() && game.combat===combat;i++) {
      const issue=explorationIssue(activeStage());
      if (issue) return ui.notifications.warn(issue);
      const entry=combat.combatant;
      if (!entry || !policy(entry)?.mode) {
        if (performer(entry)?.kind!=='player') ui.notifications.info('轮到'+(entry?.name || '未托管角色')+'，已交回手动操作');
        return;
      }
      if (!played(entry,combat)) {
        if (!allowed(combat,entry)) return ui.notifications.warn(entry.name+' 无法行动，请在「遭遇」中切换回合');
        const acted=await run(combat,entry,active).finally(pauseIfRequested);
        if (acted!==true || !active() || !activeStage()) return;
      }
      const revision=game.linshe.worldRevision();
      await new Promise(resolve=>setTimeout(resolve,1800));
      if (!active() || game.combat!==combat || combat.combatant!==entry || revision!==game.linshe.worldRevision()) return;
      await advance(()=>combat.nextTurn());
    }
    if (active() && activeStage()) ui.notifications.info('已探索 12 次行动，随时可以继续');
  } catch(e) { if (exploring===session) ui.notifications.warn(e.message); }
  finally {
    if (exploring===session) {
      exploring=null;
      refresh();
    }
  }
}

export function installExploration(beginEncounter) {
  if (!game.linshe.npcDecision || game.system.id!=='linshe') return;
  const hud=element('section',undefined,'exploration');
  const copy=element('div'),title=element('strong'),detail=element('span');
  const button=action('');
  const pass=action('交给队友',null,'pass-turn');
  pass.hidden=true;
  copy.append(title,detail);
  hud.append(copy,button,pass);
  hud.hidden=true;
  document.querySelector('#acting').append(hud);
  async function perform(fn) {
    if (operating || button.disabled) return;
    operating=button.disabled=true;
    const scene=canvas.scene.id;
    const epoch=aiEpoch;
    try { await fn(()=>epoch===aiEpoch); }
    catch(e) { ui.notifications.warn(e.message,{scene}); }
    finally { operating=false; refresh(); pauseIfRequested(); }
  }
  function refresh() {
    const q=route(),row=last(q),stage=activeStage();
    game.linshe.manualToken=null;
    canvas.requestPaint();
    const source=canvas.scene;
    const dest=row?.travel==='ready' && game.scenes.get(row.choice.scene);
    const ending=row?.choice?.ending;
    hud.hidden=canvas.visibility.active || !(stage || deciding(q) || dest || ending);
    if (hud.hidden) return;
    const previousTitle=title.textContent;
    delete button.dataset.manual;
    pass.hidden=true;
    button.disabled=operating;
    if (deciding(q)) {
      title.textContent=row.name;
      detail.textContent='队伍正在等待你的决定';
      button.textContent='决定下一步';
      button.onclick=()=>showChoices(route);
    } else if (dest) {
      title.textContent='前往 '+dest.name;
      detail.textContent=row.choice.label;
      const encounter=game.combat;
      button.textContent=encounter?.started?'结束遭遇并带队出发':'全队出发';
      button.onclick=()=>perform(()=>{
        const members=source.tokens.filter(t=>t.isLinked && t.baseActor && !t.hidden);
        return travel(source,dest,members,true,encounter);
      });
    } else if (ending) {
      title.textContent='终幕 · '+ending;
      detail.textContent=row.choice.label;
      button.textContent='回看结局';
      button.onclick=()=>showEnding(row.choice);
    } else {
      const turn=game.combat?.combatant;
      const myTurn=game.linshe.npcEnabled && game.combat?.scene===source.id && performer(turn)?.kind==='player';
      title.textContent=stage.name;
      if (exploring?.stopped || !exploring && pending?.committing) {
        detail.textContent=pending ? '正在保存'+pending.entry.name+'的行动' : '正在保存遭遇回合';
        button.textContent='保存中';
        button.disabled=true;
      } else if (exploring || pending) {
        const phase=pending?.committing ? '正在保存行动' : pending && pending===awaitingDecision ? '等待 AI 决定' : '行动中';
        detail.textContent=turn ? '第 '+game.combat.round+' 轮 · '+turn.name+' '+phase : '准备出发';
        button.textContent=exploring ? '停止探索' : '停止行动';
        button.onclick=interruptTurns;
      } else if (game.linshe.npcEnabled && !awaitingDecision && !myTurn) {
        const issue=explorationIssue(stage);
        detail.textContent=issue ?? '遇到抉择时暂停 · 每次最多 12 次行动';
        button.textContent='自动探索';
        button.disabled=operating || game.paused || !!issue;
        button.onclick=()=>explore(beginEncounter,refresh);
      } else {
        const next=manualAction(stage,myTurn ? turn.token : undefined);
        game.linshe.manualToken=next?.member?.id;
        const hint=next?.detail ?? '在「遭遇」中检查区域和行动角色';
        detail.textContent=awaitingDecision ? '正在取消 AI，可手动操作 · '+hint : (myTurn ? '轮到你 · ' : '')+hint;
        button.textContent=next?.label ?? '等待角色';
        button.dataset.manual = 'true';
        button.disabled=operating || game.paused || !next?.run;
        button.onclick=()=>perform(next.run);
        if (myTurn && game.combat.turns.some(other=>policy(other)?.mode)) {
          pass.hidden=false;
          pass.disabled=operating || game.paused || !!awaitingDecision;
          pass.onclick=()=>explore(beginEncounter,refresh,turn);
        }
      }
    }
    if (previousTitle && title.textContent!==previousTitle && game.linshe.mapPlay) revealChange(copy);
  }
  game.linshe.refreshExploration=refresh;
  Hooks.on('controlToken',refresh);
}

export function drawNpcPath(ctx,scale) {
  if (!pending?.token || canvas.visibility.active || !game.user.isGM || pending.token.document.parent!==canvas.scene) return;
  paintPath(ctx,[pending.origin,pending.end],scale,canvas.environment.seconds);
}

export function npcControls(panel,combat,entry) {
  if (!game.linshe.npcDecision || !game.user.isGM || !supportsPolicy(entry) ||
      combat.scene!==canvas.scene.id || !canParticipate(entry)) return;
  const config=policy(entry);
  const box=element('details',undefined,'npc-policy');
  const last=receipt(entry);
  if (!game.linshe.creating && !config?.mode && !last) return;
  const caption=config?.mode==='ai' ? 'AI · '+entry.name : config?.mode ? '托管 · '+modes[config.mode] : game.linshe.creating ? '设置 NPC 托管' : '行动记录';
  box.append(element('summary',caption+(last?.combat===combat.id ? '　上次 '+last.label : '')));
  if (game.linshe.creating) policyEditor(box, combat, entry, config);
  if (last?.memory) box.append(element('p','记忆 · '+last.memory));
  if (last?.check) {
    const {skill,displaySkill,content,success}=last.check;
    const benefit=last.mode!=='assist' && {侦查:'下轮追踪移动方向',聆听:'下轮回忆更多对白',心理学:'下轮梳理同伴互动'}[skill];
    box.append(element('p',[displaySkill ?? skill,content,success && benefit].filter(Boolean).join(' · '),'npc-check'));
  }
  if (last?.journal) box.append(memoryPanel(last));
  if (!game.linshe.creating && config?.mode && allowed(combat,entry)) box.append(action('执行本轮行动',()=>run(combat,entry)));
  panel.append(box);
  if (last?.speech && last.combat===combat.id) {
    const quote=element('blockquote',last.speech,'npc-speech');
    quote.append(action('重读',()=>speak(entry,last.speech)));
    panel.append(quote);
  }
}

function policyEditor(box, combat, entry, config) {
  const mode=element('select'),target=element('select'),steps=element('input');
  mode.add(new Option('手动操作',''));
  if (game.linshe.npcDecision) mode.add(new Option('AI 自主行动','ai',false,config?.mode==='ai'));
  for (const [key,label] of Object.entries(modes)) mode.add(new Option(label,key,false,key===config?.mode));
  for (const other of combat.turns) if (other!==entry && canParticipate(other))
    target.add(new Option(other.name,other.id,false,other.id===config?.target));
  steps.type='number';steps.min=1;steps.max=12;steps.value=config?.steps ?? 3;steps.required=true;
  for (const [name,field] of [['行为',mode],['参照角色',target],['最多移动格数',steps]]) {
    const label=element('label',name);
    label.append(field);
    box.append(label);
  }
  const personality=element('textarea');
  const guest=performer(entry);
  personality.setAttribute('aria-label',guest ? '本局补充目标' : '角色性格与目标');
  personality.maxLength=180;
  personality.value=config?.personality || '';
  personality.placeholder=guest ? '补充本局目标，例如优先照应受伤的旅人' : '角色性格与目标，例如谨慎的向导，优先照应受伤的旅人';
  const hint=element('small');
  mode.onchange=()=>{
    const ai=mode.value==='ai';
    target.parentElement.hidden=ai;
    personality.hidden=!ai;
    hint.textContent=ai?'开启顶部 AI 托管后，角色会结合性格、职业、技能、伤势、理智和最近六次行动决定如何回应同伴。':'向前切换至本角色时自动移动一次，结束回合由主持人决定。护卫会靠近同伴与上次法术落点之间。';
  };
  mode.onchange();
  box.append(personality,hint);
  box.append(action('保存托管',async()=>{
    if (mode.value && (!steps.reportValidity() || mode.value!=='ai' && !target.value)) return;
    try { await entry.setFlag('linshe','npc',{mode:mode.value,target:target.value,steps:steps.valueAsNumber,personality:personality.value.trim()}); }
    catch(e) { ui.notifications.warn(e.message); }
  }));
}
