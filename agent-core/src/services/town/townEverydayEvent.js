/**
 * 日常邀约沿用 town_interaction_offers 与镇民奇遇。选项只记录约定，不预发活动收益。
 * 下一次空闲由原模拟器决定能否成行，只有抵达并做完才恢复需求。
 */
import { config } from '../../config.js';
import { getDb } from '../../db/index.js';
import { getTownLifeRuntime } from './townEconomyRuntime.js';
import { getOutingOptions, acceptTownOuting } from './townService.js';
import { townError } from './townEventService.js';
import { createTownRelationshipService } from './townRelationshipService.js';
import { townNpcEventDto, townNpcEventRef } from './townNpcEventGenerator.js';
import { broadcastNewEvent, broadcastEventConclusion } from '../eventNotificationBus.js';

export const OUTING_TYPE = 'town.outing';

function outingAction(plan) {
  if (plan.lesson) return '看看' + plan.lesson + '的日常';
  return plan.companion ? '找' + plan.companion.name + plan.companion.aim : plan.help?.title || plan.label;
}

export function outingOffer(npc) {
  if (!config.features.events || !npc?.town_enabled) return null;
  const options = getOutingOptions(npc);
  if (!options?.length) return null;
  const first = options[0];
  return { kind: 'story', key: 'outing:' + npc.id, npcId: npc.id, outing: true, mapId: npc.map_id, options,
    title: '去' + first.name + '走走',
    description: first.help?.kind === 'reopen' ? '「' + first.name + '歇业了。愿不愿意陪我去门口联络一下老客？」'
      : first.help?.kind === 'family' ? '「家里的事越想越乱。陪我去' + first.name + '坐坐，' + first.help.title + '吧？」'
      : first.help?.kind === 'practice' ? '「有些地方还想练得熟一点。你愿意陪我去' + first.name + '，' + first.help.title + '吗？」'
      : first.lesson ? '「我想学做' + first.lesson + '。能陪我去' + first.name + '看看吗？」'
      : first.habit ? '「最近我打算' + first.habit + '。陪我去' + first.name + '走走吧？」'
      : first.companion ? '「刚才看见' + first.companion.name + '在' + first.name + '，要不要一起过去？」'
      : first.help ? '「' + first.name + '这会儿缺人手，要不要来' + first.help.title + '？」'
      : first.reason ? '「我得去' + first.name + first.reason + '，一起走吗？」'
        : first.custom ? '「今天正好赶上' + first.custom + '，要不要一起去' + first.name + '？」'
      : first.revisit ? '「还记得咱们在' + first.name + '碰面那回吗？今天也想和你一起' + first.label + '。」'
      : '「等忙完手上的事，我想去' + first.name + '，' + first.label + '。你也来吗？」' };
}

function matchesPlace(available, plan) {
  return available.some(p => p.target === plan.target && p.action === plan.action && p.label === plan.label
    && (!['reopen','practice','family'].includes(plan.help?.kind) || p.help?.kind === plan.help.kind && p.help.item === plan.help.item)
    && (!plan.lesson || p.lesson === plan.lesson) && (!plan.assetKey || plan.assetKey === p.assetKey) && p.name === plan.name);
}

export function outingStillAvailable(npc, spec) {
  if (!npc || npc.id !== spec.npcId || npc.map_id !== spec.mapId || !spec.options?.length) return false;
  const available = getOutingOptions(npc, { all: true });
  return !!available && spec.options.every(option => matchesPlace(available, option));
}

export function startOuting({ db, input, result, requestId, requests }) {
  const [first, second] = result.options;
  const row = db.transaction(() => {
    const npc = db.prepare('SELECT * FROM town_npcs WHERE id=? AND map_id=? AND town_enabled=1').get(result.npcId, result.mapId);
    if (!npc || !config.features.events) throw townError('REQUEST_UNAVAILABLE');
    const scene = first.lesson ? npc.display_name + '望着' + first.name + '，好奇' + first.lesson + '每天都在忙些什么。'
      : first.companion ? first.companion.name + '刚才在' + first.name + '。' + npc.display_name + '想约你过去碰碰运气。'
      : first.help ? npc.display_name + '朝' + first.name + '指了指。你们若能碰头，就能' + first.help.title + '。'
      : first.custom ? '按这里的习惯，到了这个时候，人们会去' + first.name + '，一起' + first.label + '。'
      : npc.display_name + '停下脚步，朝' + first.name + '的方向望了一眼。';
    const question = second ? '你们还有另一个去处，' + second.name + '。' : '也可以留在原地聊一会儿。';
    const history = [{ branch: 0, choice_label: '事件开始', choice_text: '', summary: scene + question, image: null }];
    const narrative = { lines: [{ displayName: npc.display_name, text: result.description }],
      mapId: result.mapId, options: result.options };
    const id = db.prepare(`INSERT INTO town_npc_events
        (npc_id,event_type_key,title,description,choice_a,choice_b,choice_c_label,choice_history,
        world_id,world_epoch,location_key,expires_at,narrative_json)
      VALUES (?,?,?,?,?,?,'',?,?,?,?,datetime('now','+60 minutes'),?)`).run(npc.id, OUTING_TYPE,
      result.title, scene + question, '约好去' + first.name + '，' + outingAction(first),
      second ? '换个去处，去' + second.name + '，' + outingAction(second) : '就留在这里，听听最近的事',
      JSON.stringify(history), input.worldId, input.worldEpoch, first.target, JSON.stringify(narrative)).lastInsertRowid;
    requests.finish(input, requestId, { kind: 'story', eventId: townNpcEventRef(id), npcEvent: true,
      locationKey: first.target, sourceName: npc.display_name }, id);
    return db.prepare('SELECT * FROM town_npc_events WHERE id=?').get(id);
  }).immediate();
  broadcastNewEvent(townNpcEventDto(row));
  return requests.get(requestId);
}

export function chooseOuting(id, choice) {
  if (!['A', 'B'].includes(choice)) throw townError('INVALID_SELECTION');
  const { registry, scope, player } = getTownLifeRuntime();
  const db = getDb();
  const now = Date.now();
  const result = db.transaction(() => {
    const event = db.prepare(`SELECT * FROM town_npc_events WHERE id=? AND event_type_key=?
      AND status='open' AND expires_at>datetime('now') AND processing=0`).get(id, OUTING_TYPE);
    if (!event || event.world_id !== scope.worldId || event.world_epoch !== scope.worldEpoch) throw townError('REQUEST_EXPIRED');
    const story = JSON.parse(event.narrative_json);
    const npc = db.prepare('SELECT * FROM town_npcs WHERE id=? AND map_id=? AND town_enabled=1').get(event.npc_id, story.mapId);
    const actor = npc && registry.resolveAgentKey('npc:' + npc.id);
    if (!actor?.participating || actor.archived || actor.mergedInto) throw townError('ACTOR_UNAVAILABLE');
    const plan = story.options[choice === 'A' ? 0 : 1];
    const available = getOutingOptions(npc, { all: true });
    if (!available || plan && !matchesPlace(available, plan)) {
      throw townError('REQUEST_UNAVAILABLE');
    }
    const label = choice === 'A' ? event.choice_a : event.choice_b;
    const conclusion = plan
      ? npc.display_name + '记下了约定，会在接下来 12 小时里找个空档去' + plan.name + '。到时' + (plan.companion || plan.help || plan.lesson ? outingAction(plan) : '一起' + plan.label) + '吧。'
      : npc.display_name + '把最近遇到的趣事说给你听。分别时，你们已经熟络了一些。';
    const history = JSON.parse(event.choice_history);
    history.push({ branch: 1, choice_label: label, choice_text: choice, summary: conclusion, image: null });
    createTownRelationshipService({ db, socialConfig: config.town.social }).applyMutualEffects({
      worldId: scope.worldId, actorIds: [player.actorId, actor.actorId], nowUtcMs: now,
      effects: plan ? { familiarity: 2 } : { familiarity: 3, affection: 1 } });
    const outing = plan ? { ...plan, since: now, until: now + 12 * 3600000, eventId: id } : null;
    db.prepare(`INSERT INTO town_npc_event_history
      (id,npc_id,event_type_key,title,description,summary,conclusion,choice_history,total_branches,
        engaged,outcome,world_id,world_epoch,location_key,created_at,narrative_json)
      VALUES (?,?,?,?,?,?,?,?,1,1,'completed',?,?,?,?,?)`).run(event.id, npc.id, OUTING_TYPE, event.title,
      event.description, conclusion, conclusion, JSON.stringify(history), scope.worldId, scope.worldEpoch,
      plan?.target || null, event.created_at, JSON.stringify({ lines: story.lines, mapId: story.mapId, outing }));
    db.prepare('DELETE FROM town_npc_events WHERE id=?').run(id);
    return { npc, outing, title: event.title, conclusion };
  }).immediate();
  if (result.outing) acceptTownOuting(result.npc, result.outing);
  broadcastEventConclusion({ event_id: townNpcEventRef(id), npc_event: true, npc_id: result.npc.id,
    character_name: result.npc.display_name, event_title: result.title, conclusion: result.conclusion,
    summary: result.conclusion, outcome: 'completed', engaged: 1 });
  return { concluded: true, summary: result.conclusion };
}
