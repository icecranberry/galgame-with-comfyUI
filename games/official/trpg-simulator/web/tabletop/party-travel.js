import { action,element } from './applications.js';
import { BaseGrid } from './grid.js';
import { randomID,Hooks } from './core.js';
import { arrive,replayTarget } from './quest-graph.mjs';

let busy=false;
function landing(scene,token,occupied) {
  const grid=new BaseGrid(scene.grid);
  const w=(token.width || 1)*grid.sizeX, h=(token.height || 1)*grid.sizeY;
  const centerX=(scene.width-w)/2, centerY=(scene.height-h)/2;
  // Search outward from the middle, including tokens not visible to players.
  for (let ring=0;ring<40;ring++) for (let i=-ring;i<=ring;i++) for (let j=-ring;j<=ring;j++) {
    if (Math.max(Math.abs(i),Math.abs(j))!==ring) continue;
    const {x,y}=grid.getTopLeftPoint({x:centerX+j*grid.sizeX,y:centerY+i*grid.sizeY});
    if (x<0 || y<0 || x+w>scene.width || y+h>scene.height) continue;
    if (occupied.some(t=>x<t.x+(t.width||1)*grid.sizeX && x+w>t.x && y<t.y+(t.height||1)*grid.sizeY && y+h>t.y)) continue;
    if (scene.walls.some(wall=>{
      const [a,b,c,d]=wall.c;
      return Math.max(a,c)>x && Math.min(a,c)<x+w && Math.max(b,d)>y && Math.min(b,d)<y+h;
    })) continue;
    return {x,y};
  }
  throw new Error('目的地中心附近没有足够空位');
}

export async function travel(source,dest,selected,quest=false,ending=null) {
  if (!game.user.isGM || game.linshe.campaign || game.linshe.safeMode) throw Error('当前世界无法带队换场');
  const replay=replayTarget(game.preferences['linshe.quests'],source.id,dest?.id);
  if (replay && !await foundry.applications.api.DialogV2.confirm({
    window:{title:'重新开始目的地的任务'},
    content:'目的地的任务已经结束。带队抵达时清除当地的任务记录，从第一阶段重新开始？地图变化和同伴记忆会保留。'
  })) return;
  if (!Hooks.call('linshePrePartyTravel',source,dest,selected)) return;
  let tokens,activation,combat;
  await game.commit(async()=>{
    if (game.combat?.started && (game.combat!==ending || ending.scene!==source.id)) throw Error('请先在「遭遇」中结束当前遭遇');
    if (!dest || dest===source || canvas.scene!==source || game.scenes.get(dest.id)!==dest ||
        (!selected.length && !quest)) throw Error('请确认目的地和出发成员');
    const occupied=dest.tokens.contents;
    const incoming=[];
    for (const t of selected) {
      if (source.tokens.get(t.id)!==t || !t.isLinked || !t.baseActor || t.hidden) throw Error('队伍有变化，请重新选择');
      if (occupied.some(p=>p.actorId===t.actorId && p.actorLink!==false)) continue;
      const fresh={_id:randomID(),actorId:t.actorId,actorLink:true,name:t.name,width:t.width,height:t.height,
        texture:t.texture,sight:t.sight,light:t.light,disposition:t.disposition,...landing(dest,t,occupied)};
      incoming.push(fresh);
      occupied.push(fresh);
    }
    if (ending) {
      if (game.combat!==ending) throw Error('当前遭遇已变化');
      combat=CONFIG.Combat.documentClass._prepareBatch('Update',[{_id:ending.id,active:false}],{});
      if (!await combat.apply() || ending.active) throw Error('结束遭遇已取消');
    }
    tokens=CONFIG.Token.documentClass._prepareBatch('Create',incoming,{parent:dest});
    await tokens.apply();
    if (tokens.count!==incoming.length) throw Error('有队员未能抵达，队伍留在原场景');
    activation=CONFIG.Scene.documentClass._prepareBatch('Update',[{_id:dest.id,active:true}],{});
    if (!await activation.apply() || !dest.active || canvas.scene!==source) throw Error('场景切换已取消');
    const linked=arrive(game.preferences['linshe.quests'],source.id,dest.id,replay);
    if (quest && !linked) throw Error('任务分支已变化，请重新选择');
  },{questAction:true});
  if (combat) {
    combat.notify();
    Hooks.callAll('combatEnd',ending);
  }
  tokens.notify();
  activation.notify();
  await dest.view();
  Hooks.callAll('linshePartyTravel',source,dest,selected);
  ui.notifications.info('抵达 '+dest.name+(selected.length?' · '+selected.length+' 人':''));
}

export function partyTravel(panel,destination) {
  if (!game.user.isGM || game.linshe.campaign || game.linshe.safeMode || game.scenes.size<2) return;
  const source=canvas.scene;
  const party=new Map();
  for (const token of source.tokens) {
    if (token.isLinked && token.baseActor && !token.hidden && !party.has(token.actorId)) party.set(token.actorId,token);
  }
  if (!party.size && !destination) return;
  const box=element('details',undefined,'travel-party');
  box.append(element('summary',destination?'带队前往 · '+game.scenes.get(destination).name:'带队换场'));
  const select=element('select');
  select.setAttribute('aria-label','目的地');
  for (const scene of game.scenes) if (scene!==source && (!destination || scene.id===destination)) select.add(new Option(scene.name,scene.id));
  box.append(select);
  const checks=[];
  for (const token of party.values()) {
    const field=element('input');
    field.type='checkbox';
    field.checked=!canvas.tokens.controlled.length || !!token.object?.controlled;
    const label=element('label');
    label.append(field,token.name || token.actor.name);
    box.append(label);
    checks.push({token,field});
  }
  box.append(element('small',party.size?'仅带关联角色。原图保留棋子，目的地已有的角色不会重复添加。先结束当前遭遇。':'当前没有关联角色，可直接前往。'));
  const go=action('出发',async()=>{
    if (busy) return;
    busy=go.disabled=true;
    try {
      const dest=game.scenes.get(select.value);
      const selected=checks.filter(c=>c.field.checked).map(c=>c.token);
      if (party.size && !selected.length || destination && destination!==dest?.id) throw Error('请确认目的地和出发成员');
      await travel(source,dest,selected,Boolean(destination));
    } catch(e) { ui.notifications.warn(e.message,{scene:source.id}); }
    finally { busy=go.disabled=false; }
  },'primary');
  box.append(go);
  panel.append(box);
}
