import { ref, shallowRef, onMounted, onBeforeUnmount, computed } from 'vue';
import { MiniTourScene } from './MiniTourScene.js';
import { PaperMap } from './paperMap.js';
import { createTravelAudio } from './travelAudio.js';
import { createPostcardMount } from './postcardMount.js';
import board from 'virtual:island-board';

function requestId() {
  // randomUUID is unavailable on a phone that opens the host by plain LAN HTTP.
  return [...crypto.getRandomValues(new Uint32Array(4))].map(v=>v.toString(16).padStart(8,'0')).join('-');
}

export function useTour() {
  const stage=ref(null),lobby=shallowRef(null),trip=shallowRef(null),view=ref('lobby');
  const pending=ref(false),error=ref(''),rolling=ref(false),walking=ref(false),charge=ref(0),selectedPhoto=ref(null);
  const photo=computed(()=>trip.value?.photos.find(p=>p.id===selectedPhoto.value)||null);
  const sdk=window.LinSheGameSDK;
  const audio=createTravelAudio(),soundMuted=ref(audio.muted),inspecting=ref(false),graphicsReady=ref(false);
  const prints=shallowRef({}),requestedPrints=new Set();
  let mount=createPostcardMount();
  const canInspect=computed(()=>graphicsReady.value && !rolling.value && !walking.value);
  let scene,live=true,unsubscribe,pressed,holdFrame,poll,filmTimer,filmKey='',pulling=false,again=false,uploading;
  let lastIntent=null,sessionKey=null,filmShown=null,previewPerson=null;
  const post=(path,body)=>sdk.ext.request(path,{method:'POST',body});
  function toggleSound(){audio.setMuted(!soundMuted.value);soundMuted.value=audio.muted;}
  function toggleInspection(){
    if(!canInspect.value)return;
    inspecting.value=!inspecting.value;
    scene.setInspection(inspecting.value?(trip.value?.position??2):null);
  }
  function previewCompanion(person){
    if(!trip.value&&person){
      previewPerson=person;scene?.setCompanion(person.name,person.avatar||person.standing);
    }
  }
  function setError(e){if(live)error.value=e?.message||'车票暂时没有回应，请重试。';}
  function showFilm(p) {
    clearTimeout(filmTimer);filmShown=p;
    scene?.showFilm(p?.url && prints.value[p.url]?{...p,url:prints.value[p.url]}:p);
    if(p?.url)filmTimer=setTimeout(()=>{if(live && !selectedPhoto.value)showFilm(null);},4200);
  }
  function preparePrints(state) {
    for(const p of state.photos){
      if(p.canShow===false || !p.url || !p.url.includes('/postcard-') || requestedPrints.has(p.url))continue;
      requestedPrints.add(p.url);
      void mount.mount(p.url,p,state,true).then(url=>{
        if(!live || url===p.url)return;
        prints.value={...prints.value,[p.url]:url};
        if(filmShown?.url===p.url)scene?.showFilm({...filmShown,url});
      });
    }
  }
  function presentLatestFilm(state) {
    if(rolling.value || walking.value || selectedPhoto.value)return;
    const latest=state.photos.at(-1);
    const key=latest&&[state.sessionId,latest.id,latest.status,latest.url].join('/');
    if(key!==filmKey){filmKey=key;showFilm(latest||null);}
  }
  function adopt(state) {
    if(!live || !state || state.sessionId!==sessionKey || (trip.value?.sessionId===sessionKey && trip.value.revision>state.revision))return;
    const old=trip.value;
    trip.value=state;view.value='trip';scene?.setCompanion(state.companion,state.avatar||state.standing);
    if(!old || old.sessionId!==state.sessionId){inspecting.value=false;scene?.setInspection(null,true);}
    scene?.setPeriod(state.slot,!old);
    if(!rolling.value && !walking.value)scene?.setPawn(state.position);
    preparePrints(state);presentLatestFilm(state);
    scheduleSync();
    void captureMissing();
  }
  function captureMissing() {
    if(uploading||!scene||!live)return uploading;
    uploading=(async()=>{
      for(;;){
        const state=trip.value;
        const p=state?.photos.find(entry=>!entry.fallback && entry.status!=='ready');
        if(!live || !p || state.phase==='bound')break;
        const shot=await mount.mount(scene.captureAt(p),p,state);
        if(!live || sessionKey!==state.sessionId)break;
        const result=await post('/postcard',{sessionId:state.sessionId,id:p.id,image:shot});
        if(sessionKey!==state.sessionId || !live)break;
        adopt(result);
      }
    })().catch(setError).finally(()=>{uploading=null;});
    return uploading;
  }
  function scheduleSync() {
    clearTimeout(poll);
    const s=trip.value;
    if(!live||!s||s.phase==='bound')return;
    if(s.current?.writing || s.current?.resolving || s.ending?.writing || s.photos.some(p=>p.status==='developing'||!p.url)) {
      poll=setTimeout(()=>void refresh(),2600);
    }
  }
  async function refresh() {
    if(!live||!sessionKey)return;
    if(pulling){again=true;return;}
    pulling=true;const id=sessionKey;
    try{adopt(await sdk.ext.request('/state?sessionId='+encodeURIComponent(id)));}
    catch(e){setError(e);scheduleSync();}
    finally{pulling=false;if(again && live){again=false;void refresh();}}
  }
  async function action(fn) {
    if(!live||pending.value)return;
    pending.value=true;error.value='';
    try{return await fn();}
    catch(e){setError(e);if(sessionKey)await refresh();}
    finally{if(live)pending.value=false;}
  }
  function start(name) {return action(async()=>{
    const op=lastIntent?.start===name?lastIntent.id:requestId();lastIntent={start:name,id:op};
    const state=await post('/start',{operationId:op,characterName:name});
    if(!live)return;lastIntent=null;sessionKey=state.sessionId;adopt(state);
    lobby.value={...lobby.value,latest:sessionKey};
  });}
  function resume(id){if(!id)return;return action(async()=>{
    const state=await sdk.ext.request('/state?sessionId='+encodeURIComponent(id));
    sessionKey=state.sessionId;adopt(state);
  });}
  async function change(path, body={}) {
    const state=trip.value;
    const signature=JSON.stringify([state.sessionId,state.turn,path,body]);
    const id=lastIntent?.signature===signature ? lastIntent.id : requestId();
    lastIntent={signature,id};
    const result=await post(path,{...body,operationId:id,sessionId:state.sessionId,turn:state.turn});
    lastIntent=null;adopt(result);return result;
  }
  const buy=id=>action(async()=>{const result=await change('/buy',{id});audio.play('coin');return result;});
  const use=id=>action(async()=>{const result=await change('/use',{id});audio.play(id==='film'?'shutter':'press');return result;});
  const choose=id=>action(()=>change('/choice',{id})), next=()=>action(()=>change('/next'));
  function roll(options={}) {
    if(trip.value?.phase!=='ready'||rolling.value||walking.value)return;
    return action(async()=>{
      const state=trip.value,item=options.item||null,target=options.target,force=Math.max(0,Math.min(1,options.charge||0));
      if(item && !state.bag[item])throw Error('行囊里没有这件道具');
      if(item==='weighted' && (!Number.isInteger(target)||target<1||target>6))throw Error('请先选定木骰的点数');
      rolling.value=true;
      inspecting.value=false;
      showFilm(null);
      try{
        // The host commits the landed faces, spends any ticket and starts narration
        // before the same rigid-body trajectory plays here.
        const arrived=await change('/roll',{item,target,charge:force});
        await scene.playDice({values:arrived.current.dice,frames:arrived.current.frames});
        if(!live)return;
        rolling.value=false;walking.value=true;
        await scene.walk(state.position,arrived.current.steps);
        if(arrived.stamps.length>state.stamps.length)audio.play('stamp');
        else if(arrived.photos.length>state.photos.length)audio.play('shutter');
      }finally{
        if(live){
          rolling.value=false;walking.value=false;
          if(trip.value){scene.setPawn(trip.value.position);presentLatestFilm(trip.value);}
        }
      }
    });
  }
  function press(event,options={}) {
    if(pressed||pending.value||trip.value?.phase!=='ready'||(event.button!=null && event.button!==0))return;
    pressed={start:performance.now(), options, id:event.pointerId};
    audio.play('press');
    event.currentTarget?.setPointerCapture?.(event.pointerId);
    const tick=()=>{if(!pressed)return;charge.value=Math.min(1,(performance.now()-pressed.start)/700);holdFrame=requestAnimationFrame(tick);};
    tick();
  }
  function cancelPress(){pressed=null;cancelAnimationFrame(holdFrame);charge.value=0;}
  function release(event) {
    if(!pressed||event?.pointerId!==pressed.id)return;
    const options={...pressed.options,charge:charge.value};
    cancelPress();return roll(options);
  }
  const bind=()=>action(async()=>{
    await captureMissing();
    const state=await post('/bind',{sessionId:sessionKey});adopt(state);audio.play('bind');
  });
  async function restart() {
    if(pending.value)return;
    selectedPhoto.value=null;sessionKey=null;trip.value=null;lastIntent=null;filmKey='';
    clearTimeout(poll);showFilm(null);
    mount.dispose();mount=createPostcardMount();requestedPrints.clear();prints.value={};
    scene?.setPawn(0);scene?.setCompanion('旅','');scene?.setPeriod('清晨');view.value='lobby';
    inspecting.value=false;scene?.setInspection(null);
    await reload();
  }
  function showPhoto(p){selectedPhoto.value=p.id;showFilm(p);}
  function closePhoto(){selectedPhoto.value=null;showFilm(null);}
  function reload(){
    if(!sdk){setError(Error('请从邻舍游戏馆打开这张车票。'));return;}
    return action(async()=>{await sdk.ready;
      const roster=await sdk.ext.request('/lobby');if(!live)return;lobby.value=roster;
      unsubscribe??=sdk.on('journal-update',({sessionId})=>{if(sessionId===sessionKey)void refresh();});
    });
  }
  function resetGraphics(){
    scene?.dispose();scene=new PaperMap(stage.value,lobby.value?.tiles||board);
    const state=trip.value,person=state||previewPerson;
    if(person)scene.setCompanion(person.companion||person.name,person.avatar||person.standing);
    if(state){scene.setPawn(state.position);scene.setPeriod(state.slot);}
    scene.setInspection(inspecting.value?(state?.position??2):null);
  }
  function cleanup(){
    if(!live)return;live=false;clearTimeout(poll);clearTimeout(filmTimer);cancelPress();unsubscribe?.();
    stage.value?.removeEventListener('island-context-lost',resetGraphics);
    document.removeEventListener('pointerdown',audio.unlock,true);document.removeEventListener('keydown',audio.unlock,true);
    document.removeEventListener('click',audio.uiClick,true);audio.dispose();mount.dispose();
    window.removeEventListener('pagehide',cleanup);scene?.dispose();
  }
  onMounted(async()=>{
    const canvas=document.createElement('canvas');
    let context;
    try{
      // Negotiate once on the actual display canvas. Devices without WebGL2
      // can open the relief map directly, without allocating another context.
      context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
      if(context)scene=new MiniTourScene(stage.value,board,audio.play,{canvas,context});
    }catch(e){
      if(context && !context.isContextLost())context.getExtension('WEBGL_lose_context')?.loseContext();
      console.warn('[环岛景箱]',e.message);
    }
    scene??=new PaperMap(stage.value,board);
    stage.value.addEventListener('island-context-lost',resetGraphics);window.addEventListener('pagehide',cleanup);
    document.addEventListener('pointerdown',audio.unlock,true);document.addEventListener('keydown',audio.unlock,true);
    document.addEventListener('click',audio.uiClick,true);graphicsReady.value=true;
    await reload();
  });
  onBeforeUnmount(cleanup);
  return {stage,lobby,trip,pending,error,rolling,walking,charge,photo,view,start,resume,roll,buy,use,choose,next,bind,restart,
    exit:()=>sdk?.ui.exit(),reload,showPhoto,closePhoto,press,release,cancelPress,
    inspecting,canInspect,toggleInspection,soundMuted,toggleSound,previewCompanion,prints};
}
