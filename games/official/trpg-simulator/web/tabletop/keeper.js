import { Hooks } from './core.js';
import { showChapter } from './percentile.js';
import { showKeeperDice } from './dice-tray.js';
import { sceneData } from './world.js';
import { traversal } from './navigation.js';
import { ruleName } from './rules-zh.js';

const names = { str: '力量', con: '体质', siz: '体型', dex: '敏捷', app: '外貌', int: '智力', pow: '意志', edu: '教育' };
const own = message => message._source.author === game.userId && !message.whisper?.length && !message.blind;
const receipt = message => message.getFlag('linshe','keeperTurn');
const published = id => game.messages.some(m => own(m) && m.getFlag('linshe','keeperResult') === id);
const recordKey = 'linshe.keeperNotebook';
function notebook() {
  const data = game.preferences[recordKey];
  const fields = {};
  for (const key of ['facts','people','questions']) {
    fields[key] = typeof data?.[key] === 'string' ? data[key].slice(0,800) : '';
  }
  return { fields, version:data?.version ?? null, enabled:data?.enabled === true };
}
function recent(count=3,length=600) {
  return game.messages.filter(m => own(m) && m.getFlag('linshe','keeperResult') && typeof m.getFlag('linshe','story') === 'string')
    .slice(-count).map(m => m.getFlag('linshe','story').slice(0,length));
}

// The public story and its progress snapshot share one chat document. A roll
// alone never advances a clock and a resumed roll keeps its original lead.
function episodeState() {
  const m = game.messages.contents.findLast(m => own(m) && m.getFlag('linshe','episode'));
  if (!m) return null;
  return { ...m.getFlag('linshe','episode'), version:m.id, latest:m.getFlag('linshe','story') };
}
function locationScene(caseId,index) {
  return game.scenes.find(scene => {
    const place = scene.getFlag('linshe','caseLocation');
    return place?.caseId===caseId && place.index===index;
  });
}
function atlas(episode) {
  if (!episode?.caseId) return [];
  return episode.leads.map((lead,index)=>{
    const scene = locationScene(episode.caseId,index);
    return { lead, id:scene?.id, viewed:!!scene && scene===canvas.scene,
      url:scene?.getFlag('linshe','keeperSet')?.url };
  });
}
function locationStory(scene) {
  const place = scene.getFlag('linshe','caseLocation');
  const message = game.messages.contents.findLast(m => {
    if (!own(m) || !m.getFlag('linshe','keeperResult') || typeof m.getFlag('linshe','story')!=='string') return false;
    if (!place) return true;
    const ref = m.getFlag('linshe','location');
    if (ref) return ref.caseId===place.caseId && ref.index===place.index;
    const e = m.getFlag('linshe','episode');
    return e?.caseId===place.caseId && (e.locationIndex===place.index || !e.found.length && !e.danger);
  });
  const episode = message?.getFlag('linshe','episode');
  return { message, focus:place && episode?.leads[place.index], opening:place && episode?.opening };
}
function opening(plan) {
  const clean = (value,max) => {
    if (typeof value!=='string' || !value.trim() || value.length>max) throw new Error('开场内容无效，请重新生成');
    return value.trim();
  };
  const leads = Array.isArray(plan?.leads) ? plan.leads.map(v=>clean(v,64)) : [];
  if (new Set(leads).size!==3 || leads.length!==3) throw new Error('需要三个不同的调查方向');
  return { title:clean(plan.title,40), goal:clean(plan.goal,120), threat:clean(plan.threat,120),
    opening:clean(plan.opening,600), leads, found:[], danger:0, state:'调查中' };
}
// Only the GM preference stream holds the solution. Never spread a plan
// into a public document or return unrevealed clues to the narration model.
function seal(plan) {
  const text = (v,max) => {
    if (typeof v!=='string' || !v.trim() || v.length>max) throw new Error('底稿内容不完整或过长，请重新生成');
    return v.trim();
  };
  const list = (v,n,max) => {
    if (!Array.isArray(v) || v.length!==n) throw new Error('底稿条目数不符，请重新生成');
    const items = v.map(s=>text(s,max));
    if (new Set(items).size!==n) throw new Error('底稿有重复条目，请重新生成');
    return items;
  };
  return { truth:text(plan.truth,350), motive:text(plan.motive,140), evidence:list(plan.evidence,3,180),
    timeline:list(plan.timeline,3,140), warnings:list(plan.warnings,2,120) };
}
function caseKey(id) { return 'linshe.sealedCase.'+id; }
function disclosure(episode,index,success) {
  if (!episode.caseId) return {};
  const file = game.preferences[caseKey(episode.caseId)];
  if (!file) throw new Error('找不到案件底稿，请检查世界存档');
  const evidence = success ? file.evidence[index] : undefined;
  const warning = !success && episode.danger<3 ? file.warnings[episode.danger-1] : undefined;
  const solution = episode.state==='破案' ? { truth:file.truth,motive:file.motive,timeline:file.timeline } : undefined;
  return { evidence,warning,solution };
}
function advance(turn,success) {
  if (!turn.mission) return;
  const episode = episodeState();
  const { version,index } = turn.mission;
  if (episode?.version!==version) return;
  const { latest,version:previous,...next } = episode;
  next.locationIndex = index;
  if (success) next.found = [...next.found,index];
  else next.danger++;
  if (next.found.length===3) next.state = '破案';
  if (next.danger===3) next.state = '危机爆发';
  return { next,lead:next.leads[index],previous,history:episodeHistory(episode),...disclosure(next,index,success) };
}
function episodeHistory(episode) {
  const history = [];
  for (const m of game.messages.contents.slice().reverse()) {
    if (!own(m)) continue;
    const snapshot = m.getFlag('linshe','episode');
    if (!snapshot || snapshot.caseId!==episode.caseId || snapshot.opening!==episode.opening) continue;
    if (!snapshot.danger && !snapshot.found.length) break;
    history.unshift(m.getFlag('linshe','story')?.slice(0,1200));
    if (history.length>=5) break;
  }
  return history;
}
function progress(e) {
  return e.title+' · '+e.state+' · 线索 '+e.found.length+'/3 · 危机 '+e.danger+'/3';
}
function checks(actor) {
  const list = [];
  for (const [key, label] of Object.entries(names)) {
    if (actor.system.characteristics?.[key]?.value > 0) list.push({ key, label });
  }
  for (const skill of actor.items.filter(item => item.type === 'skill')) {
    if (skill.system.value > 0 && actor.items.filter(i => i.type === 'skill' && i.name === skill.name).length === 1) {
      list.push({ key: skill.uuid, label: ruleName('CoC7', skill.name) });
    }
  }
  return list;
}

async function outcome(message) {
  if (!message || !own(message) || !receipt(message)) throw new Error('找不到公开检定');
  const [result] = await game.CoC7.messageResults(message);
  const turn = receipt(message);
  if (!result?.isRolled || result.actorUuid !== turn.actorUuid || result.key !== turn.key) throw new Error('检定尚未完成');
  const grade = result.isFumble ? '大失败' : result.isCritical ? '大成功' : result.isExtremeSuccess ? '极难成功' :
    result.isHardSuccess ? '困难成功' : result.isSuccess ? '成功' : '失败';
  const episode = advance(turn,result.isSuccess);
  const scene = turn.location && game.scenes.get(turn.location.sceneId);
  const local = scene && locationStory(scene);
  return { ...turn, episode, id: message.id, total: result.total, threshold: result.threshold, grade, success: result.isSuccess,
    recent:episode ? [] : local ? [...new Set([local.opening,local.focus,local.message?.getFlag('linshe','story')].filter(Boolean))] : recent() };
}

// Native CoC7 triggers checks without returning the chat message. Attach the
// receipt before the same document is saved, then wait for its committed hook.
function check(actor, option, action, site, mission) {
  const place = canvas.scene?.getFlag('linshe','caseLocation');
  const location = place && { sceneId:canvas.scene.id,caseId:place.caseId,index:place.index };
  const matches = m => {
    const data = m.flags.CoC7?.load;
    return own(m) && data?.as === 'CoC7Check' && data.actorUuid === actor.uuid && data.key === option.key;
  };
  return new Promise((resolve,reject) => {
    let captured;
    const pre = Hooks.on('preCreateChatMessage', m => {
      if (captured || !matches(m)) return;
      captured = m;
      m.updateSource({ 'flags.linshe.keeperTurn': {
        action, actor: actor.name, actorUuid: actor.uuid, key: option.key, label: option.label, site, mission, location,
      } });
    });
    const post = Hooks.on('createChatMessage', m => {
      if (m !== captured) return;
      cleanup();
      ui.chat.render();
      resolve(outcome(m).then(async result => { await showKeeperDice(result); return result; }));
    });
    const timer = setTimeout(() => fail(new Error('未收到公开骰点，请检查掷骰模式和消息记录')), 18000);
    function cleanup() {
      clearTimeout(timer);
      Hooks.off('preCreateChatMessage', pre);
      Hooks.off('createChatMessage', post);
    }
    function fail(error) { cleanup(); reject(error); }
    Promise.resolve().then(() => {
      if (Object.hasOwn(names, option.key)) return actor.characteristicCheck(option.key, true);
      const skill = actor.items.find(item => item.uuid === option.key);
      if (!skill) throw new Error('技能已变更，请重新选择');
      return actor.skillCheck(skill.name, true);
    }).catch(fail);
  });
}

let busy = false;
export async function keeperCommand({ method, actorId, key, action, id, narration, result, manualEntry, sceneId, plate, site, book, plan, mission }) {
  if (!game.ready || !game.user.isGM || game.system.id !== 'CoC7' || game.linshe.campaign || game.linshe.safeMode ||
      !game.CoC7?.messageResults) throw new Error('请等待克苏鲁世界就绪');
  if (busy) throw new Error('请等待上次检定完成');
  busy = true;
  try {
    if (method === 'notebook') return notebook();
    if (method === 'archive') {
      const entries = [];
      for (const m of game.messages) {
        const story = m.getFlag('linshe','story');
        if (!own(m) || !m.getFlag('linshe','keeperResult') || typeof story !== 'string') continue;
        entries.push({ text:story.slice(0,1200), ruling:String(m.getFlag('linshe','ruling') || '').slice(0,160) });
      }
      return entries;
    }
    if (method === 'sources') return { stories:recent(8,1200), version:notebook().version };
    if (method === 'saveNotebook') {
      await game.commit(() => {
        if (book.version !== notebook().version) throw new Error('档案已更新，请重新载入后核对');
        const data = { version:crypto.randomUUID(), enabled:book.enabled === true };
        for (const field of ['facts','people','questions']) {
          const value = book.fields[field];
          if (typeof value !== 'string' || value.length>800) throw new Error('每栏最多 800 字');
          data[field] = value.trim();
        }
        game.preferences[recordKey] = data;
      });
      return notebook();
    }
    if (['stageInfo','applySet','resetSet','readSet'].includes(method)) {
      const scene = canvas.scene;
      if (!scene) throw new Error('请先打开一个场景');
      const saved = scene.getFlag('linshe','keeperSet');
      if (method === 'readSet') {
        if (!saved) throw new Error('当前场景未应用布景');
        return { sceneId:scene.id, saved };
      }
      const { message:story,focus,opening } = locationStory(scene);
      if (method === 'stageInfo') {
        if (!story) throw new Error('请先发布一段守秘人叙事');
        const roll = game.messages.get(story.getFlag('linshe','keeperResult'));
        return { sceneId:scene.id, id:story.id, focus, opening, story:story.getFlag('linshe','story').slice(0,1200),
          action:roll && own(roll) ? receipt(roll)?.action?.slice(0,600) : undefined };
      }
      if (method === 'resetSet') {
        if (!scene.getFlag('linshe','keeperSet')) throw new Error('当前场景未应用布景');
        await scene.unsetFlag('linshe','keeperSet');
        return true;
      }
      const adjusting = saved && saved.id === id && saved.url === plate?.url;
      if (scene.id !== sceneId || (!adjusting && (!story || story.id !== id))) throw new Error('场景或最新叙事已改变，请重新生成');
      if (!/^\/images\/game\/[\w-]+\.(png|avif)$/.test(plate?.url) ||
          !['clear','rain','mist','snow','embers'].includes(plate.weather) ||
          !['neutral','moon','amber','alarm'].includes(plate.light)) throw new Error('布景参数无效');
      const { x,y } = plate;
      if (![x,y].every(n => Number.isFinite(n) && n >= 0 && n <= 1)) throw new Error('光心坐标无效');
      const sites = [];
      for (const p of plate.sites) {
        if (sites.length >= 6 || typeof p.name !== 'string' || !p.name.trim() || p.name.length > 18 ||
            ![p.x,p.y].every(n => Number.isFinite(n) && n >= 0 && n <= 1) ||
            sites.some(s => s.name === p.name || Math.hypot((p.x-s.x)*scene.width,(p.y-s.y)*scene.height) < 65)) {
          throw new Error('请分开重叠的调查点，并检查名称');
        }
        sites.push({ name:p.name, x:p.x, y:p.y });
      }
      await scene.update({ 'flags.linshe.keeperSet':{ id, x, y, sites, url:plate.url, weather:plate.weather, light:plate.light } });
      return true;
    }
    const pending = game.messages.contents.findLast(m => own(m) && receipt(m) && !published(m.id));
    if (method === 'episode') return episodeState();
    if (method === 'atlas') return atlas(episodeState());
    if (method === 'placeActor') {
      const scene = canvas.scene, actor = game.actors.get(actorId);
      if (pending || game.combat?.started || scene?.id!==sceneId || !actor || !scene.getFlag('linshe','caseLocation')) {
        throw new Error('请核对当前调查地图、角色和遭遇状态');
      }
      let token = scene.tokens.find(t=>t.actorId===actor.id && t.isLinked);
      if (!token) {
        const proto = await actor.getTokenDocument({ actorLink:true });
        const { sizeX:w,sizeY:h } = canvas.grid;
        const body = { w:w*(proto.width || 1),h:h*(proto.height || 1) };
        const clear = traversal(body);
        let dest;
        for (let n=0;n<120 && !dest;n++) {
          const x = scene.width*(.5+(n%11-5)*.075), y = scene.height*(.79-Math.floor(n/11)*.065);
          const corner = canvas.grid.getSnappedPoint({x:x-body.w/2,y:y-body.h/2});
          const p = {x:corner.x+body.w/2,y:corner.y+body.h/2};
          if (clear(p,p) && !canvas.investigation.sites.some(s=>Math.hypot(s.x-p.x,s.y-p.y)<w)) dest = corner;
        }
        if (!dest || canvas.scene!==scene) throw new Error('找不到落脚点，请手动放置');
        [token] = await scene.createEmbeddedDocuments('Token',[{...proto.toObject(),...dest,actorLink:true}]);
      }
      if (!token) throw new Error('未能放置角色');
      if (token.object?.visible) {
        token.object.control();
        void canvas.focusPoint(token.object.center);
      }
      return token.name;
    }
    if (method === 'travel') {
      const episode = episodeState();
      const index = mission?.index;
      if (pending || !episode?.caseId || episode.version!==mission?.version || !Number.isInteger(index) || !episode.leads[index]) {
        throw new Error('请先完成检定或刷新案件');
      }
      if (game.combat?.started) throw new Error('请先结束当前遭遇再切换调查地图');
      let scene = locationScene(episode.caseId,index);
      if (!scene) {
        const data = sceneData(episode.leads[index]);
        data.flags.linshe = { caseLocation:{caseId:episode.caseId,index},transition:1,caption:episode.title+'　/　0'+(index+1) };
        scene = await Scene.create(data);
        if (scene) await scene.view();
      } else if (scene.active) await scene.view();
      else await scene.activate();
      if (!scene?.active || canvas.scene!==scene) throw new Error('场景切换未完成');
      return { places:atlas(episode), curtain:canvas.environment.cycle && scene.getFlag('linshe','transition')===1 };
    }
    if (method === 'caseFile' || method === 'reviewCase') {
      const episode = episodeState();
      if (!episode?.caseId || id!==episode.version) throw new Error('案件已变化，请重新打开面板');
      const file = game.preferences[caseKey(episode.caseId)];
      if (!file) throw new Error('未找到此案的底稿');
      if (method === 'reviewCase') {
        if (episode.state!=='破案' || !episode.closed || ![0,1,2].every(i=>episode.found.includes(i))) throw new Error('破案后方可复盘');
        return { truth:file.truth,motive:file.motive,timeline:file.timeline,
          cards:episode.found.map(index=>({lead:episode.leads[index],evidence:file.evidence[index]})) };
      }
      return episode.found.map(index=>({ lead:episode.leads[index], evidence:file.evidence[index] }));
    }
    if (method === 'ending') {
      const episode = episodeState();
      if (pending || !episode || episode.state==='调查中' || episode.version!==id || episode.closed) throw new Error('案件已变化，请重新打开面板');
      if (!narration) return { next:episode,history:episodeHistory(episode) };
      const { latest,version,...snapshot } = episode;
      const message = await ChatMessage.create({ speaker:{alias:'AI 守秘人'},content:'',
        flags:{linshe:{ episode:{ ...snapshot,closed:true },keeperResult:'ending-'+crypto.randomUUID(),story:narration.slice(0,1200),ruling:progress(episode) }} });
      if (!message || !own(message)) throw new Error('尾声未公开发布');
      ui.chat.render();
      return true;
    }
    if (method === 'replayChapter') {
      const episode = episodeState();
      if (episode) showChapter(episode);
      return true;
    }
    if (method === 'beginEpisode') {
      const prior = episodeState();
      if (pending || prior?.state==='调查中' || (prior?.version ?? null)!==id) throw new Error('请先完成当前检定或案件');
      const episode = opening(plan);
      const file = seal(plan);
      episode.caseId = crypto.randomUUID();
      // The pre-create hook runs inside the same world commit as the opening.
      // A cancelled creation or failed save restores both snapshots.
      const hook = Hooks.on('preCreateChatMessage', m => {
        if (m.getFlag('linshe','episode')?.caseId!==episode.caseId) return;
        game.preferences[caseKey(episode.caseId)] = file;
      });
      let message;
      try {
        message = await ChatMessage.create({ speaker:{alias:'AI 守秘人'},content:'',
          flags:{linshe:{ episode,keeperResult:'opening-'+episode.caseId,story:episode.opening,ruling:progress(episode) }} });
      } finally { Hooks.off('preCreateChatMessage',hook); }
      if (!message || !own(message)) throw new Error('开场未公开发布，请检查消息设置');
      showChapter(episode);
      ui.chat.render();
      return true;
    }
    if (method === 'status') {
      if (pending) return { pending: await outcome(pending) };
      return { actors: game.actors.filter(a => ['character','npc'].includes(a.type)).map(a => ({ id:a.id, name:a.name })) };
    }
    if (method === 'result' && pending?.id === id) return await outcome(pending);
    if (method === 'publish' && pending?.id === id) {
      const current = await outcome(pending);
      if (current.total !== result.total || current.grade !== result.grade || current.threshold !== result.threshold) {
        throw new Error('骰点已修改，请重新续写');
      }
      // Pass narration as plain text only. No macros, inline rolls or HTML.
      const episode = current.episode?.next;
      if (episode && episode.state!=='调查中') episode.closed = true;
      if (episode?.caseId) {
        const { evidence,warning,solution } = current.episode;
        const suffix = [
          evidence && '证据 · '+evidence, warning && '危机征兆 · '+warning,
          solution && '真相 · '+solution.truth, solution && '动机 · '+solution.motive,
        ].filter(Boolean).join('\n');
        if (suffix) narration = narration.slice(0,1198-suffix.length)+'\n\n'+suffix;
      }
      const message = await ChatMessage.create({ speaker: { alias: manualEntry ? '守秘人' : 'AI 守秘人' }, content: '',
        flags: { linshe: { keeperResult:id, story: narration, episode, location:current.location, investigation:current.site && { ...current.site, success:current.success, grade:current.grade, total:current.total, threshold:current.threshold },
          ruling: current.label + '  ·  ' + current.total + ' / ' + current.threshold + '  ·  ' + current.grade + (episode ? ' · '+progress(episode) : '') } } });
      if (!message || !own(message)) throw new Error('叙事未公开发布，保留当前骰点');
      if (episode) showChapter(episode);
      ui.chat.render();
      return true;
    }
    if (pending) throw new Error('还有一项检定尚未发布');
    const actor = game.actors.get(actorId);
    if (!actor) throw new Error('请先创建或导入一位调查员或非玩家角色');
    const list = checks(actor);
    if (method === 'choices') {
      const local = canvas.scene?.getFlag('linshe','caseLocation') && locationStory(canvas.scene);
      return { list,recent:local ? [...new Set([local.opening,local.focus,local.message?.getFlag('linshe','story')].filter(Boolean))] : recent() };
    }
    const option = list.find(item => item.key === key);
    if (method !== 'roll' || !option || !action?.trim()) throw new Error('当前角色没有此项检定');
    if (game.settings.get('core','rollMode') !== 'publicroll') throw new Error('请先切换到公开掷骰');
    if (site && (site.sceneId !== canvas.scene.id || site.url !== canvas.weather.keeperSet?.url ||
        !canvas.investigation.sites.some(p => p.name === site.name && canvas.investigation.visible(p)))) {
      throw new Error('调查点已失效，请清空行动或重新选择');
    }
    if (mission) {
      const episode = episodeState();
      const place = canvas.scene?.getFlag('linshe','caseLocation');
      if (place && (place.caseId!==episode?.caseId || place.index!==mission.index)) throw new Error('请先前往对应调查地图，或选择自由行动');
      if (episode?.state!=='调查中' || episode.version!==mission.version || !Number.isInteger(mission.index) ||
          !episode.leads[mission.index] || episode.found.includes(mission.index)) throw new Error('调查方向已失效，请重新打开面板');
    }
    return await check(actor, option, action, site, mission);
  } finally { busy = false; }
}
