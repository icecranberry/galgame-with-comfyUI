import {Hooks} from './core.js';
import {leaveWindow} from './transitions.js';
import {pending,last,selectBranch,validateBranches} from './quest-graph.mjs';

export function editBranches(q,stage,route,promptFor) {
  const scene=canvas.scene;
  const options=[
    {label:'按顺序继续'},
    {label:'结束本图任务',end:true},
    ...q.stages.slice(q.stages.indexOf(stage)+1).map(s=>({label:'跳到 · '+s.name,target:s.id})),
    ...game.scenes.filter(s=>s!==scene).map(s=>({label:'前往 · '+s.name,scene:s.id}))
  ];
  const fields=[['question','选择时的情境（清空所有选项可取消分支）',stage.question,'textarea']];
  for (let i=0;i<3;i++) {
    const c=stage.choices?.[i];
    const value=c ? options.findIndex(o=>o.scene===c.scene && o.target===c.target && o.end===c.end) : 0;
    if (value<0) options.push({...c,label:'目标已移除，请重新选择'});
    fields.push(['label'+i,'选项 '+(i+1),c?.label],['next'+i,'结果',value<0?options.length-1:value,options.map(o=>o.label)]);
  }
  return promptFor('分支 · '+stage.name,fields,data=>game.commit(()=>{
    if (route()!==q || !q.stages.includes(stage) || q.history.some(r=>r.id===stage.id)) throw Error('任务已变化');
    const choices=[];
    for (let i=0;i<3;i++) {
      const label=data['label'+i];
      if (!label) continue;
      const to=options[data['next'+i]];
      if (!to || to.scene && !game.scenes.has(to.scene) || to.target && !q.stages.some(s=>s.id===to.target)) throw Error('请选择可用的目标');
      if (label.length>60 || choices.some(c=>c.label===label)) throw Error('每项限 60 字，且不能重复');
      const original=stage.choices?.[i];
      const epilogue=to.end && original?.end ? original : {};
      choices.push({...epilogue,...to,label});
    }
    if (choices.length===1 || data.question.length>240) throw Error('请填写两到三个选项，情境最多 240 字');
    stage.question=choices.length ? data.question : '';
    stage.choices=choices;
    validateBranches(q.stages);
  }));
}

async function closeDialog(dialog) {
  if (dialog.classList.contains('leaving')) return;
  await leaveWindow(dialog);
  dialog.close();
}

export function showEnding(choice) {
  if (!choice?.ending || document.querySelector('.quest-choice')) return;
  const dialog=document.createElement('dialog');
  dialog.className='quest-choice quest-ending';
  dialog.setAttribute('aria-label','终幕 · '+choice.ending);
  if (/^modules\/night-watch\/[a-z]+\.webp$/.test(choice.art)) {
    const art=document.createElement('figure');
    const image=new Image();
    image.onerror=()=>art.remove();
    image.src=choice.art;
    image.alt='';
    art.append(image);
    dialog.append(art);
  }
  const body=document.createElement('article');
  for (const [tag,value] of [['small','终 幕'],['h2',choice.ending],['p',choice.epilogue],['button','回到桌面']]) {
    const node=document.createElement(tag);
    node.textContent=value;
    body.append(node);
  }
  body.lastChild.onclick=()=>closeDialog(dialog);
  dialog.append(body);
  dialog.oncancel=e=>{e.preventDefault();closeDialog(dialog);};
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  Hooks.callAll('linsheQuestEnding',dialog,choice.ending);
}

const presented=new WeakSet();
export function showChoices(route,automatic=false) {
  const q=route(),row=last(q);
  if (!pending(q) || document.querySelector('.quest-choice') || canvas.visibility.active) return;
  if (automatic && presented.has(row)) return;
  presented.add(row);
  const scene=canvas.scene;
  const dialog=document.createElement('dialog');
  dialog.className='quest-choice';
  dialog.setAttribute('aria-label','队伍抉择 · '+row.name);
  const add=(tag,text)=>{
    const node=document.createElement(tag);
    node.textContent=text;
    dialog.append(node);
    return node;
  };
  add('small',scene.name+'　 ✦ 　队伍抉择');
  add('h2',row.name);
  add('div',[row.actor,row.check].filter(Boolean).join(' · ')).className='choice-result';
  if (row.speech) add('p','「'+row.speech+'」').className='choice-speech';
  if (row.clue) add('p',row.clue);
  if (row.question) add('strong',row.question);
  let busy=false;
  const dismiss=()=>{
    busy=true;
    closeDialog(dialog);
  };
  dialog.oncancel=event=>{
    event.preventDefault();
    if (!busy) dismiss();
  };
  row.choices.forEach((choice,i)=>{
    const button=add('button',choice.label);
    button.dataset.number='0'+(i+1);
    button.onclick=async()=>{
      if (busy) return;
      busy=true;
      button.classList.add('chosen');
      try {
        await game.commit(()=>{
          if (route()!==q || scene!==canvas.scene || canvas.visibility.active) throw Error('场景已变化');
          if (choice.scene && !game.scenes.has(choice.scene)) throw Error('目的地已移除，可返回重新选择');
          selectBranch(q,row,i);
        },{questAction:true});
        Hooks.callAll('linsheQuestChoice',scene,row.id,{...choice});
        if (choice.ending) dialog.addEventListener('close',()=>{
          if (route()===q && last(q)===row) showEnding(choice);
        });
        else if (!choice.scene) ui.notifications.info('队伍选择 · '+choice.label,{scene:scene.id});
      } catch(e) {
        ui.notifications.warn(e.message);
      } finally {dismiss();}
    };
  });
  const back=add('button','稍后决定');
  back.className='defer';
  back.onclick=()=>{ if (!busy) dismiss(); };
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  back.focus();
}
