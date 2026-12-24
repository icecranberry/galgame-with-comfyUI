import { routineAtMinute } from './routineSchedule.js';
import { inferTownBusinessKind } from './townResponsibilityDefinitions.js';
import { industryVenues } from './townIndustryService.js';
import { MEMORY_VALUES, MEMORY_SHARING, MEMORY_VOICES } from './townPlayerMemoryRules.js';
import { importPastMeetings } from './townMemoryFacts.js';
import { INVITATIONS } from './townInvitationRules.js';
import { WISHES, SHARING, DUTIES, GROWTH, SUCCESSION } from './townChapterRules.js';
import { ACCESS, AT_HOME, BONDS, HOME_TIMES, PATH_SKILLS, RESERVES } from './townLifePathRules.js';
import { LIFE_SCHEMA, RITES, PRESSURE, STRAINS, PACE, RECOVERY_TIMES, restores } from './townWorldRules.js';
import { createHash } from 'node:crypto';
import { getDb } from '../../db/index.js';
import { getActiveWorldSetting, isWorldSettingHidden } from '../../db/worldRepository.js';
import { getMapRow, getLayersAssets, buildWalkGridFromLayers } from './townMapService.js';
import { createTownActorRegistry } from './townActorRegistry.js';
import { resolveBuildingFeatureSource } from './townBuildingFeatureSource.js';
import { compiledConfig, effectiveStatus } from './townBuildingFeatureService.js';
import { EVERYDAY_ACTIONS, everydayKeys, placeActions, PERIODS, PERIOD_HOURS, MOTIVES, RHYTHMS, normalizeBehavior, normalizeSite, localRoutine } from './townBehaviorRules.js';

const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const keyOrder = (a, b) => a.key.localeCompare(b.key);
const badInput = message => Object.assign(new Error(message), { status: 409 });
const byKey = rows => new Map((Array.isArray(rows) ? rows : []).filter(row => typeof row?.key === 'string').map(row => [row.key, row]));
function parse(text) {
  try { return JSON.parse(text); } catch { return null; }
}

/** 以真实图层对象绑定素材。渲染坐标、图片版本、生成词不参与规则指纹。 */
export function readBehaviorContext(mapId, { map = getMapRow(mapId), assets, grid, running = false } = {}) {
  if (!map || map.id !== mapId) throw badInput('这座小镇已不存在，请刷新地图。');
  const db = getDb();
  const registry = createTownActorRegistry(db);
  const worldState = registry.getWorldState();
  // 旧版没有地图级绑定，沿用主站当时的世界观。绑定过但已删除时不借用其他世界。
  const setting = map.world_setting_id == null ? getActiveWorldSetting()
    : db.prepare('SELECT id,name,content FROM world_settings WHERE id=?').get(map.world_setting_id);
  const visible = setting && !isWorldSettingHidden() ? setting : null;
  const assetMap = assets || new Map(getLayersAssets(map.layers).map(a => [a.id, a]));
  const walkGrid = grid || buildWalkGridFromLayers(map.grid_cols, map.grid_rows, map.layers, assetMap);
  const objects = map.layers.objects || [];
  const byId = new Map(objects.map(obj => [obj.id, obj]));
  const features = new Map(db.prepare(`SELECT * FROM town_building_feature_profiles
    WHERE world_id=? AND world_epoch=? AND map_id=? AND status IN ('ready','partial')`)
    .all(worldState.worldId, worldState.epoch, mapId).map(p => [p.building_instance_id, p]));
  const sites = db.prepare('SELECT * FROM town_locations WHERE map_id=? ORDER BY id').all(mapId).map(loc => {
    const obj = byId.get(loc.object_id);
    const asset = assetMap.get(obj?.assetId);
    const profile = features.get(mapId + ':' + loc.key);
    let feature = null;
    if (profile) {
      const source = resolveBuildingFeatureSource({ db, registry }, { mapId, locationKey: loc.key });
      if (['ready','partial'].includes(effectiveStatus(source, profile))) {
        const first = compiledConfig(profile)?.features?.[0];
        if (first) feature = { title: first.title, templateId: first.templateId };
      }
    }
    return { key: loc.key, assetKey: asset?.key || loc.key, name: loc.name, type: 'building',
      kind: loc.kind, businessKind: loc.business_kind || 'none', feature,
      description: String(loc.feature_desc || asset?.meta?.featureDescription || '').slice(0, 500),
      id: loc.id, x: loc.grid_x, y: loc.grid_y, radius: loc.radius ?? 2 };
  });
  const props = new Map();
  for (const obj of objects) {
    const asset = assetMap.get(obj.assetId);
    if (asset?.kind !== 'prop' || !Number.isSafeInteger(obj.id)) continue;
    const key = 'prop:' + asset.key;
    if (!props.has(key)) props.set(key, { key, type: 'prop', assetKey: asset.key, name: asset.name, objects: [] });
    props.get(key).objects.push(obj);
  }
  sites.push(...props.values());
  // 与地图的角色归属一致。明确退住覆盖原居民开关，旧档缺少 map_id 时沿用默认图。
  const first = db.prepare('SELECT MIN(id) AS id FROM town_maps').get().id;
  const people = db.prepare(`SELECT n.id, COALESCE(NULLIF(c.display_name,''), n.display_name) AS name,
      COALESCE(NULLIF(n.brief,''), c.short_prompt, '') AS brief, n.job, n.character_managed AS managed,
      CASE WHEN COALESCE(n.map_id,@first)=@mapId THEN n.workplace_key END AS workplace,
      COALESCE(t.home_location_id,n.home_location_id) AS homeId, c.id AS characterId, n.routine_json AS routine, n.traits_json AS traits
    FROM town_npcs n LEFT JOIN characters c ON c.id=n.character_id
    LEFT JOIN town_characters t ON t.character_id=c.id LEFT JOIN town_locations h ON h.id=t.home_location_id
    WHERE COALESCE(t.town_enabled,n.town_enabled)=1 AND
      COALESCE(CASE WHEN t.character_id IS NULL THEN n.map_id ELSE COALESCE(t.map_id,h.map_id) END,@first)=@mapId
    ORDER BY n.id`).all({ first, mapId })
    .map(p => ({ ...p, key: p.managed && p.characterId ? 'char:' + p.characterId : 'npc:' + p.id }));
  for (const p of db.prepare(`SELECT c.id AS characterId, COALESCE(NULLIF(c.display_name,''), c.name) AS name,
    c.short_prompt AS brief, t.home_location_id AS homeId FROM town_characters t JOIN characters c ON c.id=t.character_id
    LEFT JOIN town_locations h ON h.id=t.home_location_id
    WHERE t.town_enabled=1 AND COALESCE(t.map_id,h.map_id,?)=? ORDER BY c.id`).all(first, mapId)) {
    if (!people.some(n => n.characterId === p.characterId)) people.push({ ...p, key: 'char:' + p.characterId });
  }
  const saved = db.prepare('SELECT * FROM town_behavior_plans WHERE map_id=?').get(mapId);
  const data = parse(saved?.plan_json);
  const upgrading = !running && (data?.schema || 0) < LIFE_SCHEMA;
  if (!running || data?.schema >= 4) {
    // 有的向导保留了未落图的工坊 key。仅当镇上已有职责系统的同类公共摊且无人任职时，在生活作息中接回。
    for (const p of people) {
      if (!p.workplace || sites.some(s => s.key === p.workplace)) continue;
      const kind = inferTownBusinessKind(p.workplace);
      if (!['supplier','workshop'].includes(kind) || inferTownBusinessKind(p.job) !== kind) continue;
      const stall = sites.find(s => s.kind === 'outdoor' && s.businessKind === kind && s.key.startsWith('town_' + kind + '_stall')
        && !people.some(other => other.workplace === s.key));
      if (stall) {
        p.formerWorkplace = p.workplace;
        p.workplace = stall.key;
      }
    }
  }
  const sourceHash = hash([1, mapId, map.world_setting_id, visible?.id, visible?.content,
    sites.map(({ key, type, name, assetKey, kind, businessKind, description, feature }) =>
      ({ key, type, name, assetKey, kind, businessKind, description, feature })).sort(keyOrder),
    people.map(({ key, name, brief, job, workplace, formerWorkplace, homeId }) => ({ key, name, brief, job, workplace: formerWorkplace || workplace, homeId })).sort(keyOrder)]);
  return { mapId, mapName: map.name, setting: visible, world: visible?.content || '', sites, people, walkGrid,
    sourceHash, revision: saved?.revision || 0, stale: !!saved && saved.source_hash !== sourceHash,
    saved: data, upgrading };
}

// 找到地图上最大的四向连通区域。锚点收在该区域内，不向玩家地图补画物件或写入地点。
function walkableArea(grid) {
  const visited = new Set();
  let largest = [];
  for (let y = 0; y < grid.length; y++) for (let x = 0; x < grid[y].length; x++) {
    if (!grid[y][x] || visited.has(x + ',' + y)) continue;
    const cells = [{ x, y }];
    visited.add(x + ',' + y);
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        const nx = cell.x + dx, ny = cell.y + dy, key = nx + ',' + ny;
        if (grid[ny]?.[nx] && !visited.has(key)) {
          visited.add(key);
          cells.push({ x: nx, y: ny });
        }
      }
    }
    if (cells.length > largest.length) largest = cells;
  }
  return new Set(largest.map(p => p.x + ',' + p.y));
}

function standingCells(area, obj, radius) {
  const cells = [];
  for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
    const x = obj.x + dx, y = obj.y + dy;
    if (area.has(x + ',' + y)) cells.push({ x, y, dist: Math.abs(dx) + Math.abs(dy) });
  }
  return cells.sort((a, b) => a.dist - b.dist);
}

// 对有固定作息的居民，整段时间都在工作/睡眠就不扣这项需求。跨午夜使用同一作息解析。
export function canFit(person, schedule, rule, places) {
  const hours = PERIOD_HOURS[rule.restoreWhen];
  if (!hours || person.characterId) return true;
  const minutes = Math.min(...places.filter(p => restores(rule, p)).map(p => p.minutes));
  const offset = parse(person.traits)?.nightOwl ? 90 : 0;
  let free = 0;
  for (let t = hours[0] * 60; t < hours[1] * 60; t++) {
    const slot = routineAtMinute(schedule, t, offset);
    const required = slot && (slot.actionType === 'rest' || slot.sleeping || slot.actionType === 'work_shift'
      || (person.workplace && slot.locationKey === person.workplace)
      || (!slot.actionType && /睡觉|熟睡|入睡|睡眠|安睡|就寝|入梦|安寝/.test(slot.activity || '')));
    free = required ? 0 : free + 1;
    if (free > minutes) return true;
  }
  return false;
}

// 老日程有时用业态名代替地点 key。只在生活作息里归位，不改原档或明确的异店排班。
function localSchedule(ctx, person, workplace, saved, fallback) {
  if (!workplace || !saved?.length || (!ctx.upgrading && !(ctx.saved?.schema >= 4))) return saved;
  const key = person.formerWorkplace || workplace.businessKind;
  const alias = key && key !== 'none' && !ctx.sites.some(s => s.key === key);
  const asleep = /睡觉|熟睡|入睡|睡眠|安睡|就寝|入梦|入眠|安寝/;
  const awake = s => s?.locationKey === key && !s.sleeping && !asleep.test(s.activity || '');
  // 旧向导也可能同时落了通用店和专属店。只有整份作息用通用名反复指代岗位时才纠正。
  // 一次路过、明确指定的班次、另有本店或分店安排，都保留原地。
  const generic = !alias && !person.formerWorkplace && key && key !== 'none' && workplace.key !== key
    && ctx.sites.some(s => s.key === key && s.businessKind === key)
    && saved.filter(s => awake(s) && !s.actionType).length >= 2
    && !saved.some(s => s?.actionType === 'work_shift' || (s?.locationKey !== key &&
      ctx.sites.some(p => p.key === s?.locationKey && p.businessKind === key)));
  if ((alias || generic) && saved.some(awake)) {
    return saved.map(s => awake(s) && (!s.actionType || s.actionType === 'work_shift') ? { ...s, locationKey: workplace.key } : s);
  }
  // 未落图的工坊有时整天只写 home。匹配到公共摊后，仅用一段完整的居家空档。
  if (!person.formerWorkplace || saved.some(s => s?.actionType === 'work_shift')) return saved;
  for (const shift of fallback.filter(s => s.actionType === 'work_shift')) {
    const gap = saved.find(s => s?.locationKey === 'home' && !s.actionType && !s.sleeping && s.start <= shift.start && s.end >= shift.end
      && !/约会|赴约|睡觉|熟睡|入睡|睡眠|安睡|就寝|入梦|入眠|安寝/.test(s.activity || ''));
    if (!gap) continue;
    return saved.flatMap(s => s !== gap ? [s] : [
      ...(gap.start < shift.start ? [{ ...s, end: shift.start }] : []), shift,
      ...(gap.end > shift.end ? [{ ...s, start: shift.end }] : []),
    ]);
  }
  return [...saved, ...fallback.filter(s => s.actionType === 'work_shift')];
}

/** 同一素材的每个实物独立占位。地点与道具共用原模拟器的寻路和到达判定。 */
export function bindBehavior(ctx, plan) {
  const area = walkableArea(ctx.walkGrid);
  const rules = byKey(plan.places);
  const places = [], homes = [], warnings = [], residents = new Map();
  const anchors = new Map(), reachable = new Map(), capacity = new Map();
  for (const site of ctx.sites) {
    const rule = rules.get(site.key);
    reachable.set(site.key, 0);
    if (!rule) continue;
    const prop = site.type === 'prop';
    for (const obj of site.objects || [site]) {
      const radius = prop ? 1 : Math.min(4, Math.max(0, obj.radius));
      const cells = standingCells(area, obj, radius);
      if (cells.length) reachable.set(site.key, reachable.get(site.key) + 1);
      if (!prop) capacity.set(site.key, Math.min(cells.length, rule.seats));
      if (rule.action === 'none') continue;
      if (!cells.length) {
        warnings.push(site.name + '附近没有可达的落脚点');
        continue;
      }
      if (rule.action === 'home') {
        homes.push({ ...site, radius, cells, seats: Math.min(cells.length, rule.seats) });
        continue;
      }
      const anchor = { ...rule, name: site.name, id: prop ? -(obj.id + 1) : site.id,
        key: prop ? '@prop:' + obj.id + ':' + site.assetKey : site.key,
        siteKey: site.key, assetKey: site.assetKey, x: obj.x, y: obj.y, radius, prop, cells,
        seats: Math.min(cells.length, rule.seats) };
      places.push(anchor);
      anchors.set(anchor.key, anchor);
    }
  }
  const needs = plan.worldNeeds.filter(rule => {
    if (rule.disabled) return false;
    const valid = places.some(place => restores(rule, place));
    if (!valid) warnings.push('「' + rule.name + '」暂无可到达的去处，暂停消耗');
    return valid;
  });
  const profiles = byKey(plan.residents), wishes = byKey(plan.chapters.wishes);
  const groups = new Map(plan.groups.map(g => [g.name, g]));
  const occupancy = new Map();
  const assigned = new Map();
  for (const p of ctx.people) {
    const home = ctx.sites.find(s => s.id != null && s.id === p.homeId);
    // 旧向导把出生点写入了 home_location_id。明确住宅或手动指定的其他非岗位地址优先。
    if (home && (homes.some(h => h.id === home.id) || home.key !== p.workplace && home.kind !== 'outdoor'
      && (!p.formerWorkplace || home.businessKind === 'none'))) {
      assigned.set(p.key, home);
      occupancy.set(home.id, (occupancy.get(home.id) || 0) + 1);
    }
  }
  for (const p of ctx.people) {
    let home = assigned.get(p.key);
    if (!home && homes.length) {
      home = homes.reduce((a, b) => (occupancy.get(a.id) || 0) <= (occupancy.get(b.id) || 0) ? a : b);
      occupancy.set(home.id, (occupancy.get(home.id) || 0) + 1);
    }
    const profile = profiles.get(p.key);
    const group = groups.get(profile?.group);
    const workplace = ctx.sites.find(s => s.type === 'building' && s.key === p.workplace);
    if (p.workplace && !workplace) warnings.push(p.name + '的工作地点已移除');
    const routine = localRoutine(profile, workplace?.key);
    const existing = parse(p.routine);
    const schedule = Array.isArray(existing) && existing.length ? localSchedule(ctx, p, workplace, existing, routine) : routine;
    const record = { ...profile, adjustedSchedule: schedule !== existing && schedule !== routine,
      assignedHome: assigned.has(p.key), wish: wishes.get(p.key), workplaceKey: workplace?.key || '', job: p.job || '', homeId: home?.id || null, homeName: home?.name || '', groupInfo: group,
      needs: needs.filter(n => {
        if (n.group && profile?.group !== n.group) return false;
        if (canFit(p, schedule, n, places)) return true;
        warnings.push(p.name + '在' + RECOVERY_TIMES[n.restoreWhen] + '没有空档，暂停「' + n.name + '」消耗');
        return false;
      }), routine: schedule !== existing ? schedule : routine };
    residents.set(p.key, record);
    if (p.characterId) residents.set('char:' + p.characterId, record);
  }
  if (!homes.length && ctx.people.some(p => !residents.get(p.key).homeId)) warnings.push('没有可分配的住宅，居民会就地休息');
  if (!places.length) warnings.push('暂无可用的公共活动地点，保留原有作息和基础生活');
  for (const rule of Object.values(plan.invitations)) {
    if (rule.enabled && rule.siteFixed && !places.some(p => p.siteKey === rule.placeKey && p.cells.length >= 2)) {
      warnings.push('「' + rule.name + '」约定的去处暂时无法让两人落脚，居民会等到可以见面再邀约');
    }
  }
  const venues = ctx.sites.filter(s => s.type === 'building' && reachable.get(s.key) && s.businessKind !== 'none'
    && s.kind !== 'home').map(s => ({ key: s.key, kind: s.businessKind, name: s.name, id: s.id }));
  const paths = plan.lifePaths;
  const careers = paths.careers.flatMap(c => {
    const v = venues.find(v => v.key === c.key);
    return v ? [{ ...c, name: v.name, id: v.id, kind: v.kind, seats: Math.min(2, capacity.get(v.key)) }] : [];
  });
  const residences = homes.filter(h => h.seats >= 2 && (!paths.household.homeKey || h.key === paths.household.homeKey));
  if (paths.household.bond !== 'private' && !residences.length) warnings.push('暂无可供两人同住的住宅，保留原住处');
  // 走不通的店铺暂停使用，保留原职业进度，直至恢复通路或真实用途改变。
  const declaredKinds = new Map(paths.careers.map(c => [c.key, c.kind]));
  return { playerMemory: plan.playerMemory, invitations: plan.invitations, chapters: plan.chapters, lifePaths: { ...paths, careers, declaredKinds, residences }, places, anchors, homes, residents, reachable, customs: plan.customs, worldNeeds: needs,
    industry: plan.industry, venues: industryVenues(venues, anchors), warnings: [...new Set(warnings)], revision: ctx.revision, schema: LIFE_SCHEMA };
}

/** 手动调整的条目优先；其他条目在用途确实改变时重新推导，重绘或移动不影响。 */
function sourceSignatures(ctx) {
  return new Map(ctx.sites.map(s => [s.key, hash([s.assetKey, s.kind, s.businessKind, s.description, s.feature])]));
}
export function currentBehavior(ctx) {
  const saved = ctx.saved;
  if (!saved) return normalizeBehavior(null, ctx);
  const signatures = sourceSignatures(ctx);
  const places = saved.places?.filter(row => {
    if (row.manual) return true;
    // 仅在升级预览中重新识别旧版误判为空用途的住宅，用户明确停用的地点不变。
    if (ctx.upgrading && row.action === 'none' && ctx.sites.some(s => s.key === row.key && normalizeSite(s).action === 'home')) return false;
    return !row.source || row.source === signatures.get(row.key);
  });
  return normalizeBehavior({ ...saved, places }, ctx);
}
export function getMapBehavior(mapId, options) {
  if (!getDb().prepare('SELECT 1 FROM town_behavior_plans WHERE map_id=?').get(mapId)) return null;
  const ctx = readBehaviorContext(mapId, { ...options, running: true });
  // 旧版运行时连群体推断也要沿用旧口径。预览可以看到新规则，确认前不影响活动。
  const legacy = (ctx.saved?.schema || 1) < 2;
  const bound = bindBehavior(ctx, currentBehavior({ ...ctx, legacy }));
  bound.schema = ctx.saved?.schema || 1;
  if (bound.schema < 6) {
    delete bound.playerMemory;
    delete bound.invitations.reunion;
  }
  return bound;
}

function withManualRules(ctx, base, suggestion) {
  // 模型偶尔会漏掉一两个条目，沿用当前已验证的值，避免采纳时把建镇细节重置为通用模板。
  const places = byKey(base.places);
  const residents = byKey(base.residents);
  for (const [key, row] of byKey(suggestion.places)) {
    if (places.has(key) && typeof row.action === 'string' && Object.hasOwn(placeActions, row.action)) places.set(key, row);
  }
  for (const [key, row] of byKey(suggestion.residents)) {
    if (residents.has(key)) residents.set(key, { ...residents.get(key), ...row });
  }
  for (const row of ctx.saved?.places || []) if (row.manual) places.set(row.key, row);
  for (const row of ctx.saved?.residents || []) if (row.manual) residents.set(row.key, row);
  // 已绑定到手动居民的群体必须有定义，不能被一个缺项建议清空。
  const pinned = new Set(ctx.saved?.residents?.filter(p => p.manual).map(p => p.group) || []);
  if (base.lifePaths.manual) for (const c of base.lifePaths.careers) if (c.group) pinned.add(c.group);
  const pinnedNeeds = base.worldNeeds.filter(n => n.manual);
  for (const rule of pinnedNeeds) if (rule.group) pinned.add(rule.group);
  const groups = [...base.groups.filter(g => pinned.has(g.name)), ...(Array.isArray(suggestion.groups) ? suggestion.groups : base.groups)];
  const proposed = Array.isArray(suggestion.worldNeeds) ? suggestion.worldNeeds : [];
  const rules = new Map(base.worldNeeds.map(n => [n.group, n]));
  for (const item of proposed) {
    if (item?.group === '' || groups.some(g => g?.name === item?.group)) rules.set(item.group, { ...item, manual: false });
  }
  for (const item of pinnedNeeds) {
    rules.set(item.group, item);
    // 细化地点时不能挪走某个已手动指定的恢复方式。
    const destination = base.places.find(p => p.action === item.restore && (!item.placeKey || p.key === item.placeKey));
    if (destination && (item.placeKey || ![...places.values()].some(p => p.action === item.restore))) {
      places.set(destination.key, destination);
    }
  }
  const proposedPaths = suggestion.lifePaths;
  const suggestedJobs = byKey(proposedPaths?.careers);
  const lifePaths = base.lifePaths.manual || !proposedPaths ? base.lifePaths : {
    careers: base.lifePaths.careers.map(c => ({ ...c, ...suggestedJobs.get(c.key) })),
    household: { ...base.lifePaths.household, ...proposedPaths.household },
    livelihood: { ...base.lifePaths.livelihood, ...proposedPaths.livelihood },
  };
  const updates = suggestion.chapters;
  const offered = byKey(updates?.wishes);
  const chapters = base.chapters.manual || !updates ? base.chapters : {
    family: { ...base.chapters.family, ...updates.family },
    town: { ...base.chapters.town, ...updates.town },
    wishes: base.chapters.wishes.map(w => offered.get(w.key) || w),
  };
  const invitations = Object.fromEntries(Object.entries(base.invitations).map(([key, entry]) =>
    [key, entry.manual ? entry : { ...entry, ...suggestion.invitations?.[key], manual: false }]));
  const playerMemory = base.playerMemory.manual ? base.playerMemory
    : { ...base.playerMemory, ...suggestion.playerMemory, manual: false };
  return { ...base, ...suggestion, playerMemory, invitations, chapters, lifePaths, groups, worldNeeds: [...rules.values()], places: [...places.values()], residents: [...residents.values()] };
}

export function behaviorView(ctx, generated = null) {
  const base = currentBehavior(ctx);
  const plan = generated ? normalizeBehavior(withManualRules(ctx, base, generated), ctx) : base;
  const bound = bindBehavior(ctx, plan);
  const rules = byKey(plan.places), profiles = byKey(plan.residents);
  const previous = byKey(base.places), previousPeople = byKey(base.residents);
  const pinned = byKey(ctx.saved?.places), pinnedPeople = byKey(ctx.saved?.residents);
  const sites = ctx.sites.map(site => ({ key: site.key, name: site.name, type: site.type, assetKey: site.assetKey,
    canLive: site.type !== 'prop' && site.kind !== 'outdoor' && site.businessKind === 'none', isHome: site.kind === 'home',
    feature: site.feature?.title || '', reachable: bound.reachable.get(site.key), count: site.objects?.length ?? 1,
    rule: rules.get(site.key), manual: !!pinned.get(site.key)?.manual,
    changed: !!generated && hash(previous.get(site.key)) !== hash(rules.get(site.key)) }));
  const people = ctx.people.map(p => ({ key: p.key, agentKey: p.characterId ? 'char:' + p.characterId : p.key, name: p.name, job: p.job || '',
    workplaceKey: p.workplace || '', workplace: ctx.sites.find(s => s.key === p.workplace)?.name || '',
    home: bound.residents.get(p.key)?.homeName || '', profile: profiles.get(p.key), manual: !!pinnedPeople.get(p.key)?.manual,
    changed: !!generated && hash(previousPeople.get(p.key)) !== hash(profiles.get(p.key)) }));
  return { mapId: ctx.mapId, mapName: ctx.mapName, worldName: ctx.setting?.name || '', hasWorld: !!ctx.world.trim(),
    sourceHash: ctx.sourceHash, revision: ctx.revision, stale: ctx.stale, preview: !!generated,
    schema: ctx.saved?.schema || (ctx.revision ? 1 : 0), upgrade: (ctx.saved?.schema || 0) < LIFE_SCHEMA,
    sites, people, customs: plan.customs, groups: plan.groups, warnings: bound.warnings,
    playerMemory: plan.playerMemory, invitations: plan.invitations, chapters: plan.chapters, lifePaths: plan.lifePaths, worldNeeds: plan.worldNeeds, industry: plan.industry, venues: bound.venues,
    activeCount: bound.places.length,
    choices: { memoryValues: MEMORY_VALUES, memorySharing: MEMORY_SHARING, memoryVoices: MEMORY_VOICES,
      invitations: INVITATIONS, wishes: WISHES, sharing: SHARING, duties: DUTIES, growth: GROWTH, succession: SUCCESSION,
      skills: PATH_SKILLS, access: ACCESS, bonds: BONDS, reserves: RESERVES, atHome: AT_HOME, homeTimes: HOME_TIMES,
      recoveryTimes: RECOVERY_TIMES, strains: STRAINS, pressure: PRESSURE, rites: RITES, pace: PACE, actions: placeActions, actionMotives: Object.fromEntries(everydayKeys.map(k => [k, EVERYDAY_ACTIONS[k].motive])), periods: PERIODS, motives: MOTIVES, rhythms: RHYTHMS, favorites: everydayKeys } };
}

export function assertBehaviorVersion(ctx, request) {
  if (ctx.sourceHash !== request?.sourceHash || ctx.revision !== request?.revision) {
    throw badInput('世界观、建筑或居民有变化，请重新打开生活规则。');
  }
}

function persistBehavior(ctx, plan, manual = {}) {
  const db = getDb();
  const signatures = sourceSignatures(ctx);
  const data = { ...plan, schema: LIFE_SCHEMA,
    places: plan.places.map(p => ({ ...p, source: signatures.get(p.key), manual: manual.places?.has(p.key) || false })),
    residents: plan.residents.map(p => ({ ...p, manual: manual.residents?.has(p.key) || false })) };
  const changed = db.prepare(`INSERT INTO town_behavior_plans(map_id,revision,source_hash,plan_json)
    VALUES (?,1,?,?) ON CONFLICT(map_id) DO UPDATE SET revision=revision+1,
    source_hash=excluded.source_hash,plan_json=excluded.plan_json,updated_at=CURRENT_TIMESTAMP
    WHERE revision=? AND (plan_json<>excluded.plan_json OR source_hash<>excluded.source_hash)`)
    .run(ctx.mapId, ctx.sourceHash, JSON.stringify(data), ctx.revision);
  return !!changed.changes;
}

// 直接升级保存地图配置，并从已归档的会面补记往来。不写建筑、图片、居民档案、日程、余额或进度。
export function applyBehavior(mapId, request) {
  return getDb().transaction(() => {
    const ctx = readBehaviorContext(mapId);
    assertBehaviorVersion(ctx, request);
    const rows = request.plan;
    if (!Array.isArray(rows?.places) || !Array.isArray(rows?.residents)) throw badInput('生活规则不完整，请重新打开。');
    const base = currentBehavior(ctx);
    const industryChanged = rows.industry && ['material', 'product'].some(k => rows.industry[k] !== base.industry[k]);
    const lifePaths = rows.lifePaths ?? (industryChanged && !base.lifePaths.manual ? undefined : base.lifePaths);
    const plan = normalizeBehavior({ ...base, ...rows, lifePaths, schema: ctx.saved?.schema }, ctx);
    // 住宅项目和职称可在预览里改名。同步引用它们的愿望，不覆盖本次另写的愿望或历史记录。
    const prior = byKey(base.chapters.wishes), people = byKey(ctx.people);
    const before = byKey(base.lifePaths.careers), after = byKey(plan.lifePaths.careers);
    for (const w of plan.chapters.wishes) {
      if (!['home', 'mastery'].includes(w.kind) || prior.get(w.key)?.name !== w.name) continue;
      const job = people.get(w.key)?.workplace;
      const old = w.kind === 'home' ? base.chapters.family.project : before.get(job)?.master;
      const next = w.kind === 'home' ? plan.chapters.family.project : after.get(job)?.master;
      if (old && next && old !== next) w.name = w.name.replace(old, () => next).slice(0, 24);
    }
    const pins = list => new Set(list.filter(r => r?.manual === true).map(r => r.key));
    const changed = persistBehavior(ctx, plan, { places: pins(rows.places), residents: pins(rows.residents) });
    if (changed && (ctx.saved?.schema || 0) < 6) importPastMeetings(getDb(), mapId);
    return { ...behaviorView(readBehaviorContext(mapId)), changed };
  }).immediate();
}

/** 新镇落图时将素材 key / 名册 key 翻译成真实地点与居民 id。此后重命名不丢失个人偏好。 */
export function installBlueprintBehavior(mapId, blueprint, npcIds) {
  const db = getDb();
  const ctx = readBehaviorContext(mapId);
  const draft = blueprint.behavior || {};
  const places = byKey(draft.places);
  const residents = byKey(draft.residents), wishes = byKey(draft.chapters?.wishes);
  const plan = normalizeBehavior({ ...draft,
    chapters: { ...draft.chapters, wishes: ctx.people.map(p => ({ ...wishes.get(npcIds.get(p.id)), key: p.key })) },
    places: ctx.sites.map(s => ({ ...places.get(s.assetKey), key: s.key })),
    residents: ctx.people.map(p => ({ ...residents.get(npcIds.get(p.id)), key: p.key })) }, ctx);
  const bound = bindBehavior(ctx, plan);
  const update = db.prepare('UPDATE town_npcs SET home_location_id=COALESCE(home_location_id,?), routine_json=? WHERE id=? AND map_id=?');
  for (const p of ctx.people) {
    if (!npcIds.has(p.id)) continue;
    const resident = bound.residents.get(p.key);
    const routine = parse(p.routine);
    update.run(resident.homeId, Array.isArray(routine) && routine.length ? p.routine : JSON.stringify(resident.routine), p.id, mapId);
  }
  persistBehavior(readBehaviorContext(mapId), plan);
  return bound;
}
