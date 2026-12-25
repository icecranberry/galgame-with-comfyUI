import {randomID,Hooks} from './core.js';
import {blocks,intersection} from './vision.js';
import {daylight} from './daylight.js';

const scope='linshe.beacons';
const available=()=>game.userId==='local' && game.user.isGM && game.system.id==='linshe' &&
  !game.linshe.campaign && !game.linshe.safeMode && canvas.scene;
const current=()=>available() && game.preferences[scope]?.['scene:'+canvas.scene.id];
const center=t=>({x:t.x+t.width*canvas.grid.size/2,y:t.y+t.height*canvas.grid.size/2});
function reachable(t,b) {
  const p=center(t);
  return Math.hypot(p.x-b.x,p.y-b.y)<=canvas.grid.size*3 &&
    !t.parent.walls.some(w=>blocks(w,'move') && intersection(p,b,w)<1);
}

// Called inside the token transaction. A failed save also restores the clue and the wick.
export function resolveBeacon(t,step,itemId) {
  if (step.mode==='assist') return;
  const b=current();
  const actor=t.baseActor;
  if (!b || b.lit || t.parent!==canvas.scene || t.hidden || !t.isLinked || !actor || !reachable(t,b)) {
    if (itemId) throw Error('无法触及灯座，请靠近或打开通路');
    return;
  }
  const id='actor:'+actor.id;
  if (!itemId) {
    if (step.check?.success && b.clues[step.check.skill] && !b.discoveries[id]) {
      b.discoveries[id]=b.clues[step.check.skill];
    }
    return;
  }
  const scene=t.parent;
  const item=actor.items.get(itemId);
  if (!b.discoveries[id] || b.owner!==actor.id || b.itemId!==itemId ||
      item?.getFlag('linshe','beaconFuel')!==scene.id) throw Error('缺少调查线索或专属灯芯');
  actor.updateSource({items:actor.items.toJSON().filter(i=>i._id!==itemId)});
  const light={_id:randomID(),x:b.x,y:b.y,config:{dim:5,bright:1,alpha:.55,color:'#ffae51',
    animation:{type:'torch',speed:4,intensity:5}}};
  const changes={lights:[...scene.lights.toJSON(),light]};
  b.clearedMist=!daylight(scene) && scene.weather==='mist';
  if (b.clearedMist) changes.weather='embers';
  scene.updateSource(changes);
  b.lit=true;
  b.litBy=actor.name;
  b.lightId=light._id;
}

async function setup(t,name,clues) {
  await game.commit(()=>{
    if (!available() || current() || t?.parent!==canvas.scene || !t.isLinked || !t.baseActor || t.hidden)
      throw Error('请选择当前场景的关联角色');
    const scene=t.parent,actor=t.baseActor,p=center(t),s=canvas.grid.size;
    const pos=[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]]
      .map(([dx,dy])=>({x:p.x+dx*s,y:p.y+dy*s}))
      .find(q=>q.x>0 && q.y>0 && q.x<scene.width && q.y<scene.height && reachable(t,q) &&
        !scene.tokens.some(other=>Math.hypot(center(other).x-q.x,center(other).y-q.y)<s*.8));
    if (!pos) throw Error('角色周围没有空位');
    const item={_id:randomID(),type:'gear',name:'引航灯芯',flags:{linshe:{beaconFuel:scene.id}}};
    actor.updateSource({items:[...actor.items.toJSON(),item]});
    (game.preferences[scope]??={})['scene:'+scene.id]={...pos,name,clues,owner:actor.id,itemId:item._id,discoveries:{},lit:false};
  });
  Hooks.callAll('linsheBeaconPlaced',canvas.scene,current());
}

async function clearBeacon(b,mist) {
  if (!await foundry.applications.api.DialogV2.confirm({window:{title:'撤下引航灯'},
    content:'移除本次事件的光源、专属灯芯与调查记录？保留角色记忆和回合进度。'})) return;
  await game.commit(()=>{
    if (current()!==b) throw Error('事件已变化');
    const scene=canvas.scene;
    const owner=game.actors.get(b.owner);
    if (owner?.items.get(b.itemId)?.getFlag('linshe','beaconFuel')===scene.id)
      owner.updateSource({items:owner.items.toJSON().filter(i=>i._id!==b.itemId)});
    const changes={};
    if (b.lightId && scene.lights.has(b.lightId)) changes.lights=scene.lights.toJSON().filter(l=>l._id!==b.lightId);
    if (mist && !daylight(scene) && scene.weather==='embers') changes.weather='mist';
    if (Object.keys(changes).length) scene.updateSource(changes);
    delete game.preferences[scope]['scene:'+scene.id];
  });
}

export function beaconControls(panel,element,action) {
  if (!available()) return;
  const b=current();
  if (!b && !game.linshe.creating) return;
  const box=element('details',undefined,'beacon-panel');
  const members=canvas.scene.tokens.filter(t=>!t.hidden && t.isLinked && t.baseActor);
  const fifth=members.some(t=>t.baseActor.system.ruleset==='dnd5e');
  const mixed=fifth && members.some(t=>t.baseActor.system.ruleset!=='dnd5e');
  const inspect=mixed ? '侦查 / 调查' : fifth ? '调查' : '侦查';
  const listen=mixed ? '聆听 / 察觉' : fifth ? '察觉' : '聆听';
  const button=(label,run)=>action(label,()=>run().catch(e=>ui.notifications.warn(e.message)));
  box.append(element('summary',b ? b.name+' · '+(b.lit?'已点亮':Object.keys(b.discoveries).length?'发现线索':'待调查') : '场景事件 · 布置引航灯'));
  panel.append(box);
  if (b) {
    const owner=game.actors.get(b.owner);
    box.append(element('p',b.lit ? b.litBy+' 点燃了灯芯。' : '灯芯持有者 · '+(owner?.items.has(b.itemId)?owner.name:'灯芯已遗失')));
    for (const [id,clue] of Object.entries(b.discoveries))
      box.append(element('p',(game.actors.get(id.slice(6))?.name ?? '离队角色')+' · '+clue));
    const mist=element('input');
    mist.type='checkbox';
    if (game.linshe.creating && b.lit && !daylight(canvas.scene) && canvas.scene.weather==='embers') {
      const label=element('label','撤下时切回薄雾');
      mist.checked=!!b.clearedMist;
      label.prepend(mist);
      box.append(label);
    }
    if (game.linshe.creating) box.append(button('撤下并重新布置',()=>clearBeacon(b,mist.checked)));
  } else {
    const select=element('select');
    for (const t of members) select.add(new Option(t.name,t.id));
    if (!select.length) return box.append(element('p','先放置关联角色'));
    box.append(element('label','灯芯持有者'),select);
    const field=(title,value)=>{
      const input=element('input');
      input.value=value;
      input.maxLength=100;
      box.append(element('label',title),input);
      return ()=>input.value.trim()||value;
    };
    const name=field('事件名','渡口引航灯');
    const see=field(inspect,'铜灯座上有干涸的灯油，凹槽正好能放入灯芯。');
    const hear=field(listen,'雾里传来两短一长的应答声，像是有人等着岸上亮灯。');
    box.append(button('放置并发放灯芯',()=>setup(canvas.scene.tokens.get(select.value),name().slice(0,50),{侦查:see(),聆听:hear()})));
  }
  if (!b?.lit) box.append(element('p',`开启 AI 托管，靠近三格内检定「${inspect}」或「${listen}」。持有者自己调查成功后，可在之后的回合点灯。点灯会将手动薄雾切换为流萤。`));
}

export function drawBeacon(ctx) {
  const b=current();
  if (!b || canvas.visibility.active) return;
  const time=canvas.environment.cycle?canvas.environment.seconds:0;
  const rgb=b.lit?'255,172,61':'98,233,239';
  ctx.save();
  ctx.translate(b.x,b.y);
  const unit=canvas.grid.size/80;
  ctx.scale(unit,unit);
  ctx.globalCompositeOperation='lighter';
  const r=(b.lit?94:48)+5*Math.sin(time*2);
  const glow=ctx.createRadialGradient(0,0,0,0,0,r);
  glow.addColorStop(0,'rgba('+rgb+',.85)');
  glow.addColorStop(.36,'rgba('+rgb+',.21)');
  glow.addColorStop(1,'rgba('+rgb+',0)');
  ctx.fillStyle=glow;
  ctx.fillRect(-r,-r,2*r,2*r);
  ctx.strokeStyle='rgb('+rgb+')';
  ctx.lineWidth=1.6;
  for (let i=0;i<4;i++) {
    const a=time*.5+i*Math.PI/2;
    ctx.beginPath();ctx.arc(0,0,23,a,a+1.15);ctx.stroke();
  }
  ctx.fillStyle='#fff6c7';
  for (let i=0;i<16;i++) {
    const p=(time*.33+i/16)%1;
    ctx.globalAlpha=Math.sin(Math.PI*p);
    ctx.fillRect(Math.sin(i*27+time)*p*33,-p*(b.lit?105:56),2,3);
  }
  ctx.globalAlpha=1;
  ctx.rotate(Math.PI/4);
  ctx.strokeRect(-10,-10,20,20);
  ctx.fillRect(-5,-5,10,10);
  ctx.restore();
}
