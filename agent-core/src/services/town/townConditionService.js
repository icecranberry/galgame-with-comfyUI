import { createHash } from 'node:crypto';
import { scopeArgs, recordLife } from './townLifeLedger.js';
import { activePeriods } from './townBehaviorRules.js';
import { isTime, restores, PRESSURE, RECOVERY_TIMES } from './townWorldRules.js';

const HOUR = 3600000;
const DRAIN = { gentle: 3, steady: 5, quick: 8 };
const initial = (actor, rule) => 42 + (createHash('sha256').update(actor + '|' + rule.group).digest()[0] % 39);

// 按镇内时钟分段，跨过晨昏时只对真正重叠的时长加速。未知天气不会激活天气规则。
function decay(rule, weather, elapsed, now) {
  let hours = 0;
  while (elapsed > 0) {
    const cursor = now - elapsed;
    const sample = Math.floor(weather.minuteOfDay / 60) * HOUR + (weather.minuteOfDay % 60) * 60000
      + now % 60000 - elapsed;
    const within = ((sample % HOUR) + HOUR) % HOUR;
    const length = Math.min(HOUR - within, elapsed);
    const hour = ((Math.floor(sample / HOUR) % 24) + 24) % 24;
    // 不把眼前一阵雨当成整个离线期间的天气。
    const observed = weather.status === 'known' && cursor >= (weather.forecastAt ?? now - HOUR);
    const periods = activePeriods({ ...weather, status: observed ? 'known' : 'unknown', hour });
    hours += length / HOUR * (rule.strain !== 'steady' && periods.has(rule.strain) ? 2 : 1);
    elapsed -= length;
  }
  return hours * DRAIN[rule.pace];
}

export function createConditionService({ db, needs }) {
  const read = db.prepare(`SELECT value,settled_at AS at FROM town_world_needs
    WHERE world_id=? AND world_epoch=? AND map_id=? AND actor_id=? AND group_key=?`);
  const save = db.prepare(`INSERT INTO town_world_needs(world_id,world_epoch,map_id,actor_id,group_key,value,settled_at)
    VALUES(?,?,?,?,?,?,?) ON CONFLICT(world_id,world_epoch,map_id,actor_id,group_key)
    DO UPDATE SET value=excluded.value, settled_at=excluded.settled_at`);
  // 地图重绑后暂停已失联的需求。空游标保留原数值，地点恢复可达时不追扣这段时间。
  function pauseMissing(scope, roster) {
    const rows = db.prepare(`SELECT actor_id,group_key FROM town_world_needs
      WHERE world_id=? AND world_epoch=? AND map_id=? AND settled_at IS NOT NULL`).all(...scopeArgs(scope));
    const pause = db.prepare(`UPDATE town_world_needs SET settled_at=NULL
      WHERE world_id=? AND world_epoch=? AND map_id=? AND actor_id=? AND group_key=?`);
    for (const row of rows) {
      if (!roster.get(row.actor_id)?.some(rule => rule.group === row.group_key)) {
        pause.run(...scopeArgs(scope), row.actor_id, row.group_key);
      }
    }
  }
  function settle(scope, actorId, rules, weather) {
    const now = scope.nowUtcMs;
    const effects = {};
    const result = rules.map(rule => {
      const args = [...scopeArgs(scope), actorId, rule.group];
      const row = read.get(...args);
      const elapsed = row?.at != null ? Math.min(12 * HOUR, Math.max(0, now - row.at)) : 0;
      const before = row?.value ?? initial(actorId, rule);
      const loss = elapsed ? decay(rule, weather, elapsed, now) : 0;
      const value = Math.max(0, before - loss);
      if (row?.at == null || elapsed) save.run(...args, value, now);
      // 低于 25 时每小时最多给关联需求带来 2 点额外压力。只扣低位停留的那段时间。
      if (value < 25 && elapsed) {
        const fraction = before <= 25 ? 1 : Math.min(1, (25 - value) / loss);
        effects[rule.affects] = (effects[rule.affects] || 0) - 2 * fraction * elapsed / HOUR;
      }
      return { ...rule, value };
    });
    if (Object.keys(effects).length) needs.applyNeedEffects({ worldId: scope.worldId, actorId, effects, nowUtcMs: now });
    return result;
  }

  // 完成动作才恢复。观察、预览、移动、取消、重复收尾都不改变数值。
  function recover(scope, actorId, rules, weather, actionId, place, actorName) {
    const periods = activePeriods(weather);
    if (!rules.some(r => restores(r, place, periods))) return null;
    return db.transaction(() => {
      if (!recordLife(db, scope, { source: 'recovery:' + actionId, kind: 'restore', actorId, venueKey: place.key })) return null;
      const next = settle(scope, actorId, rules, weather);
      for (const rule of next) {
        if (!restores(rule, place, periods)) continue;
        const gain = Math.min(36, 100 - rule.value);
        rule.value += gain;
        save.run(...scopeArgs(scope), actorId, rule.group, rule.value, scope.nowUtcMs);
        // 细小的日常补充仍然入账。只有明显恢复或脱离低位时才写入街头见闻。
        if (gain >= 8 || (rule.value >= 25 && rule.value - gain < 25)) recordLife(db, scope, { source: 'need:' + actionId + ':' + rule.group, kind: 'need',
          actorId, venueKey: place.key,
          text: actorName + '在' + place.name + (rule.restoreLabel || place.label) + '，' + rule.name + '恢复了' + Math.round(gain) + '点。' });
      }
      return next;
    }).immediate();
  }
  return { settle, recover, pauseMissing };
}

export function conditionView(conditions, behavior) {
  if (!conditions?.length) return [];
  const periods = activePeriods(behavior.weather);
  return conditions.map(rule => {
    const site = behavior.places.find(p => restores(rule, p));
    return { name: rule.name, group: rule.group, value: Math.round(rule.value), low: rule.value < 25,
      stress: rule.strain !== 'steady' && periods.has(rule.strain), affects: PRESSURE[rule.affects],
      place: site?.name, label: rule.restoreLabel || site?.label,
      wait: site && !restores(rule, site, periods) ? RECOVERY_TIMES[rule.restoreWhen] : '',
      taboo: isTime(rule.taboo.when, periods) ? rule.taboo.name : '' };
  });
}
