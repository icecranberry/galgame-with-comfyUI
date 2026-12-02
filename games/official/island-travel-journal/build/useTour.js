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
  const arrivals=[],displayedPrintId=ref(null);
  let mount=createPostcardMount();
  const canInspect=computed(()=>graphicsReady.value && !rolling.value && !walking.value);
  let scene,live=true,unsubscribe,pressed,holdFrame,poll,filmTimer,filmKey='',pulling=false,again=false,uploading;
  let lastIntent=null,sessionKey=null,arrivalTimer,arrivalId=null,shelvedId=null,previewPerson=null,lobbyTimer;
  const now=ref(Date.now());
  let clock,lobbyRead=0,lobbyDirty=false;
  const post=(path,body)=>sdk.ext.request(path,{method:'POST',body});
  const canCapture=()=>Boolean(scene && !document.hidden);
  const readTrip=id=>sdk.ext.request('/state?sessionId='+encodeURIComponent(id)+(canCapture()?'&captureScene=1':''));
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
    clearTimeout(filmTimer);
    scene?.showFilm(p);
    if(p?.url)filmTimer=setTimeout(()=>{if(live && !selectedPhoto.value)showFilm(null);},4200);
  }
  function presentLatestFilm(state) {
    if(!state || rolling.value || walking.value || selectedPhoto.value)return;
    if(!arrivalTimer && arrivals.length){
      arrivalId=arrivals.shift();
      audio.play('shutter');
      // The final station and the sunset photograph can arrive in one save.
      if(arrivals.length)arrivalTimer=setTimeout(()=>{
        arrivalTimer=null;presentLatestFilm(trip.value);
      },1450);
    }
    const latest=state.photos.find(p=>p.id===arrivalId) || state.photos.at(-1);
    const key=latest&&[state.sessionId,latest.id,latest.status,latest.url].join('/');
    if(key!==filmKey){
      filmKey=key;
      if(latest?.id!==shelvedId){displayedPrintId.value=latest?.id;showFilm(latest||null);}
    }
  }
  function adopt(state) {
    if(!live || !state || state.sessionId!==sessionKey || (trip.value?.sessionId===sessionKey && trip.value.revision>state.revision))return;
    const old=trip.value;
    if(old?.sessionId===state.sessionId || rolling.value){
      const known=new Set(old?.photos.map(p=>p.id));
      for(const p of state.photos)if(!known.has(p.id))arrivals.push(p.id);
    }
    trip.value=state;view.value='trip';scene?.setCompanion(state.companion,state.avatar||state.standing);
    if(!old || old.sessionId!==state.sessionId){inspecting.value=false;scene?.setInspection(null,true);}
    scene?.setPeriod(state.slot,!old);
    if(!rolling.value && !walking.value)scene?.setPawn(state.position);
    presentLatestFilm(state);
    scheduleSync();
    void captureMissing();
  }
  function captureMissing() {
    if(uploading||!canCapture()||!live)return uploading;
    uploading=(async()=>{
      for(;;){
        const state=trip.value;
        const p=state?.photos.find(entry=>{
          if(entry.fallback || entry.status!=='developing')return false;
          const page=entry.kind==='final'?state.ending:state.entries.find(row=>row.turn===entry.turn);
          return !page?.writing;
        });
        if(!live || !canCapture() || !p)break;
        const shot=await mount.mount(scene.captureAt(p),p,state);
        if(!live || sessionKey!==state.sessionId)break;
        const result=await post('/postcard',{sessionId:state.sessionId,id:p.id,...shot});
        if(sessionKey!==state.sessionId || !live)break;
        adopt(result);
      }
    })().catch(setError).finally(()=>{uploading=null;});
    return uploading;
  }
  function scheduleSync() {
    clearTimeout(poll);
    const s=trip.value;
    if(!live || !s)return;
    // The host advances time. A scheduled read also recovers a missed event.
    const developing = s.current?.writing || s.ending?.writing ||
      s.photos.some(p=>p.status==='developing'||!p.url) || (s.phase==='returned'&&!s.bookUrl);
    const nextStop = s.phase==='traveling' && s.nextAt ? Math.max(1000,s.nextAt-Date.now()+250) : Infinity;
    const delay = Math.min(nextStop,developing ? 3500 : Infinity);
    if(Number.isFinite(delay))poll=setTimeout(()=>void refresh(),delay);
  }
  async function refresh() {
    if(!live||!sessionKey)return;
    if(pulling){again=true;return;}
    pulling=true;const id=sessionKey;
    try{adopt(await readTrip(id));}
    catch(e){if(id===sessionKey){setError(e);clearTimeout(poll);poll=setTimeout(()=>void refresh(),4000);}}
    finally{pulling=false;if(again && live){again=false;void refresh();}}
  }
  async function action(fn) {
    if(!live||pending.value)return;
    pending.value=true;error.value='';
    try{return await fn();}
    catch(e){setError(e);if(sessionKey)await refresh();}
    finally{
      if(live){
        pending.value=false;
        if(lobbyDirty && !sessionKey && !document.hidden)scheduleLobbyRead();
      }
    }
  }
  async function send(path, body) {
    const signature = JSON.stringify([path, body]);
    const operationId = lastIntent?.signature === signature ? lastIntent.id : requestId();
    lastIntent = {signature, id: operationId};
    const capture = (path==='/depart' || path==='/advance') && canCapture();
    const result = await post(path, {...body, operationId, ...(capture && {captureScene:true})});
    lastIntent = null;
    return result;
  }
  function depart(characterName, packed) {
    return action(async () => {
      rolling.value = true;
      try {
        const state = await send('/depart', {characterName, packed});
        if (!live) return;
        sessionKey = state.sessionId;
        adopt(state);
        await animateMove(state);
        return state;
      } finally { finishMove(); }
    });
  }
  function resume(id) {
    if (!id) return;
    return action(async () => {
      const state = await readTrip(id);
      sessionKey = state.sessionId;
      adopt(state);
    });
  }
  function deskAction(path, body) {
    return action(async () => {
      const desk = await send(path, body);
      if (live) {
        lobbyRead++;
        lobby.value = {...lobby.value, desk};
        now.value = Date.now();
        audio.play('coin');
      }
    });
  }
  const buy = id => deskAction('/buy', {id});
  const harvest = () => deskAction('/harvest', {});
  async function change(path, body={}) {
    const result = await send(path, {...body, sessionId: sessionKey, turn: trip.value.turn});
    adopt(result);
    return result;
  }
  const note = id => action(() => change('/note', {id}));
  const returnHome = () => action(() => change('/advance', {toEnd: true}));
  async function animateMove(arrived) {
    const move = arrived.current;
    if (!move?.frames?.length || !scene || !live) return;
    scene.setPawn(move.from);
    await scene.playDice({values: move.dice, frames: move.frames});
    if (!live) return;
    rolling.value = false;
    walking.value = true;
    await scene.walk(move.from, move.steps);
  }
  function finishMove() {
    if (!live) return;
    rolling.value = false;
    walking.value = false;
    if (trip.value) {
      scene?.setPawn(trip.value.position);
      presentLatestFilm(trip.value);
    }
  }
  function roll(force=0) {
    if(trip.value?.phase!=='traveling'||rolling.value||walking.value)return;
    return action(async()=>{
      const state=trip.value;
      rolling.value=true;
      inspecting.value=false;
      scene?.setInspection(null);
      showFilm(null);
      try{
        const arrived=await change('/advance',{charge:Math.max(0,Math.min(1,force))});
        await animateMove(arrived);
        if(arrived.stamps.length>state.stamps.length)audio.play('stamp');
      }finally{finishMove();}
    });
  }
  function press(event) {
    if(pressed||pending.value||trip.value?.phase!=='traveling'||(event.button!=null && event.button!==0))return;
    pressed={start:performance.now(), id:event.pointerId};
    audio.play('press');
    event.currentTarget?.setPointerCapture?.(event.pointerId);
    const tick=()=>{if(!pressed)return;charge.value=Math.min(1,(performance.now()-pressed.start)/700);holdFrame=requestAnimationFrame(tick);};
    tick();
  }
  function cancelPress(){pressed=null;cancelAnimationFrame(holdFrame);charge.value=0;}
  function release(event) {
    if(!pressed||event?.pointerId!==pressed.id)return;
    const force=charge.value;
    cancelPress();return roll(force);
  }
  async function restart() {
    if(pending.value)return;
    selectedPhoto.value=null;sessionKey=null;trip.value=null;lastIntent=null;filmKey='';
    clearTimeout(poll);showFilm(null);
    clearTimeout(arrivalTimer);arrivalTimer=null;arrivalId=null;shelvedId=null;displayedPrintId.value=null;arrivals.length=0;
    mount.dispose();mount=createPostcardMount();
    scene?.setPawn(0);scene?.setCompanion('旅','');scene?.setPeriod('清晨');view.value='lobby';
    inspecting.value=false;scene?.setInspection(null);
    await reload();
  }
  function showPhoto(p){selectedPhoto.value=p.id;showFilm(p);}
  function closePhoto(){
    selectedPhoto.value=null;shelvedId=displayedPrintId.value;displayedPrintId.value=null;showFilm(null);
    if(arrivals.length)presentLatestFilm(trip.value);
  }
  async function readLobby() {
    lobbyDirty=false;
    const read=++lobbyRead;
    const roster=await sdk.ext.request('/lobby');
    if(live && !sessionKey && read===lobbyRead) {
      lobby.value=roster;
      now.value=Date.now();
    }
  }
  function foreground() {
    if(document.hidden || !live || !sdk)return;
    if(sessionKey)void refresh();
    else if(!pending.value)void readLobby().catch(setError);
  }
  function scheduleLobbyRead() {
    clearTimeout(lobbyTimer);
    lobbyTimer=setTimeout(()=>{
      if(!sessionKey && !pending.value && !document.hidden)void readLobby().catch(setError);
    },300);
  }
  function reload(){
    if(!sdk){setError(Error('请从邻舍游戏馆打开这张车票。'));return;}
    return action(async()=>{await sdk.ready;
      await readLobby();
      unsubscribe??=sdk.on('journal-update',({sessionId})=>{
        if(sessionId===sessionKey)void refresh();
        else if(!sessionKey){
          lobbyDirty=true;
          if(!pending.value && !document.hidden)scheduleLobbyRead();
        }
      });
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
    if(!live)return;live=false;clearInterval(clock);clearTimeout(lobbyTimer);clearTimeout(poll);clearTimeout(filmTimer);clearTimeout(arrivalTimer);cancelPress();unsubscribe?.();
    stage.value?.removeEventListener('island-context-lost',resetGraphics);
    document.removeEventListener('pointerdown',audio.unlock,true);document.removeEventListener('keydown',audio.unlock,true);
    document.removeEventListener('click',audio.uiClick,true);audio.dispose();mount.dispose();
    document.removeEventListener('visibilitychange',foreground);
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
    clock=setInterval(()=>{now.value=Date.now();},1000);
    document.addEventListener('visibilitychange',foreground);
    await reload();
  });
  onBeforeUnmount(cleanup);
  return {stage,lobby,trip,pending,error,rolling,walking,charge,photo,view,now,depart,resume,roll,buy,harvest,note,returnHome,restart,
    exit:()=>sdk?.ui.exit(),reload,showPhoto,closePhoto,press,release,cancelPress,
    inspecting,canInspect,toggleInspection,soundMuted,toggleSound,previewCompanion,displayedPrintId};
}
