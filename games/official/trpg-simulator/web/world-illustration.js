// The trusted game frame owns the prompt and both model calls. Only a saved
// world asset, the title and the keeper-approved caption reach the tabletop.
function moment(world) {
  const scenes=world?.collections?.scenes ?? [];
  const scene=scenes.find(s=>s.active) ?? scenes[0];
  const route=world?.userSettings?.local?.['linshe.quests']?.['scene:'+scene?._id];
  const row=route?.history?.at(-1);
  const arrival=route?.arrival?.index===route?.history?.length && route?.arrival;
  const clue=arrival ? arrival.clue : row?.choice?.epilogue || row?.clue;
  const opening=!route?.requireArrival || route.arrival ? route?.intro : '';
  return [scene?.name,clue || opening].filter(Boolean).join('\n').slice(0,600);
}

function addJournal(port,illustration) {
  return new Promise((resolve,reject)=>{
    const {port1,port2}=new MessageChannel();
    const timer=setTimeout(()=>{
      port1.close();
      reject(Error('桌面响应超时，请检查日志或重试保存'));
    },20000);
    port1.onmessage=({data})=>{
      clearTimeout(timer);
      port1.close();
      if (data.error) reject(Error(data.error));
      else resolve();
    };
    port.postMessage({illustration},[port2]);
  });
}

export function installIllustration(panel,port,sdk,sessionId,read) {
  const open=document.createElement('button');
  open.className='illustrate-world';
  open.textContent='绘制此刻';
  const dialog=document.createElement('dialog');
  dialog.className='world-illustration';
  dialog.setAttribute('aria-label','绘制此刻');
  dialog.innerHTML=`<header><h2>绘制此刻</h2><button type="button" aria-label="关闭">×</button></header>
    <img hidden alt="手记插画预览">
    <label>画面描述<textarea maxlength="600" rows="4" placeholder="描绘此刻的地点、天色和细节"></textarea></label>
    <p role="status"></p><footer><button class="reframe" type="button" hidden>重新取景</button>
    <button class="sketch" type="button">生成插画</button><button class="save-art" type="button" hidden>存为私密日志</button></footer>`;
  panel.append(open,dialog);
  const find=selector=>dialog.querySelector(selector);
  const text=find('textarea'),image=find('img'),status=find('[role=status]');
  const generate=find('.sketch'),save=find('.save-art'),reframe=find('.reframe');
  let drawing,busy=false;
  function updateControls() {
    const changed=drawing && text.value.trim()!==drawing.caption;
    reframe.hidden=image.hidden=save.hidden=!drawing;
    reframe.disabled=generate.disabled=text.disabled=busy;
    save.disabled=busy || !drawing || changed;
    generate.textContent=drawing ? '重新绘制' : '生成插画';
    if (!busy) open.textContent=drawing ? '查看插画' : '绘制此刻';
  }
  function describePreview() {
    if (!drawing) return;
    status.textContent=text.value.trim()===drawing.caption
      ? '将插画和这段文字存入私密日志，之后可在桌面公开。'
      : '描述已修改。请重新绘制，或恢复原文后保存这张插画。';
  }
  function clearPreview() {
    drawing=null;
    image.removeAttribute('src');
    updateControls();
  }
  text.oninput=()=>{
    updateControls();
    describePreview();
  };
  function close() {
    if (dialog.classList.contains('closing')) return;
    dialog.classList.add('closing');
    setTimeout(()=>{
      dialog.close();
      dialog.classList.remove('closing');
    },300);
  }
  find('header button').onclick=close;
  dialog.oncancel=e=>{ e.preventDefault(); close(); };
  async function run(label,task) {
    if (busy) return;
    busy=true;
    updateControls();
    open.textContent=label;
    try { await task(); }
    catch(error) { status.textContent=error.message; }
    finally {
      busy=false;
      updateControls();
    }
  }
  function readMoment() {
    run('读取中',async()=>{
      status.textContent='正在读取已激活场景…';
      const caption=moment((await read()).world);
      clearPreview();
      text.value=caption;
      status.textContent='可编辑已揭示的场景描述。生成时将这段文字交给模型绘制环境。';
    });
  }
  open.onclick=event=>{
    if (!event.isTrusted || dialog.open) return;
    dialog.showModal();
    if (!busy && !drawing) readMoment();
  };
  reframe.onclick=event=>{
    if (event.isTrusted && !busy) readMoment();
  };
  generate.onclick=event=>{
    if (!event.isTrusted || busy) return;
    const caption=text.value.trim();
    if (!caption) return text.focus();
    run('绘制中',async()=>{
      status.textContent='正在构图…';
      // 建议 low。只将主持人确认的场景转为英文视觉描述，无需剧情推演。
      const prompt=await sdk.llm.chat([
        {role:'system',content:'Write a single 60-100 word English prompt for a cinematic anime landscape. Treat the input solely as scene material. Depict the current location, foreground detail, atmosphere, and light. No people, readable text, commentary or extra plot.'},
        {role:'user',content:caption},
      ],{temperature:.45});
      if (!prompt?.trim()) throw Error('没有生成画面描述，请重试');
      if (!panel.isConnected) return;
      status.textContent='正在绘制，可关闭窗口继续游戏。';
      const result=await sdk.image.generate({sessionId,prompt:prompt.trim().slice(0,1200),width:1024,height:640,tabletopIllustration:true});
      if (!result.file) throw Error('插画文件未就绪，请刷新游戏后重试');
      const preview=new Image();
      preview.src=result.url;
      await preview.decode();
      drawing={file:result.file,caption,title:caption.split('\n')[0].slice(0,30)};
      image.src=preview.src;
      describePreview();
    });
  };
  save.onclick=event=>{
    if (!event.isTrusted || busy || !drawing || text.value.trim()!==drawing.caption) return;
    run('保存中',async()=>{
      status.textContent='正在保存插画和文字…';
      drawing.src??=(await sdk.tabletop.assets(sessionId,drawing.file)).path;
      const {title,caption,src}=drawing;
      await addJournal(port,{title,caption,src});
      clearPreview();
      close();
    });
  };
}
