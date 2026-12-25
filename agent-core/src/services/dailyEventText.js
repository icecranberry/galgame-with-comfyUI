// 按实际发生时间截取奇遇。日记读全天，生活轨迹只读到该活动结束前。
function diaryEventTime(value) {
  if (typeof value !== 'string' || !value) return NaN;
  return Date.parse(value.includes('T') ? value : `${value.replace(' ', 'T')}Z`);
}

export function dailyEventText(db, characterId, dateKey, until = Infinity) {
  const dayStart = new Date(`${dateKey}T00:00:00`);
  if (!Number.isFinite(dayStart.getTime())) return '';
  const dayEnd = new Date(dayStart);
  dayEnd.setDate(dayEnd.getDate() + 1);
  if (until < dayEnd.getTime()) dayEnd.setTime(until);
  const inDay = time => time >= dayStart.getTime() && time < dayEnd.getTime();
  const records = db.prepare(`
    SELECT title, description, choice_history, created_at, current_branch AS branch_count,
      last_interaction_at, NULL AS ended_at, NULL AS outcome, NULL AS summary, NULL AS conclusion
    FROM character_events
    WHERE character_id = @characterId AND status IN ('open', 'engaged') AND created_at < datetime(@end)
    UNION ALL
    SELECT title, description, choice_history, created_at, total_branches AS branch_count,
      NULL AS last_interaction_at, ended_at, outcome, summary, conclusion
    FROM event_history
    WHERE character_id = @characterId AND created_at < datetime(@end) AND ended_at >= datetime(@start)
    ORDER BY created_at
  `).all({ characterId, start: dayStart.toISOString(), end: dayEnd.toISOString() });

  return records.flatMap(event => {
    let history = [];
    try {
      const parsed = JSON.parse(event.choice_history || '[]');
      if (Array.isArray(parsed)) history = parsed;
    } catch { /* 仍可使用有日期的开场或结案字段 */ }

    const opening = history.find(step => step?.branch === 0);
    // 旧归档的 created_at 用的是归档时间，等于 ended_at 时不能据此判断开场或未标时的分支日期。
    const openingTime = diaryEventTime(opening?.occurredAt || (event.created_at !== event.ended_at ? event.created_at : null));
    const closingTime = diaryEventTime(event.ended_at);
    const lastKnownTime = diaryEventTime(event.ended_at || event.last_interaction_at) || Date.now();
    const allStepsOnDate = inDay(openingTime) && inDay(lastKnownTime);
    const scenes = [];

    const openingText = opening?.summary || (!event.branch_count ? event.description : '');
    if (inDay(openingTime) && openingText) scenes.push(`开场：${openingText}`);
    for (const step of history) {
      if (!(step?.branch > 0) || !step.summary) continue;
      if (step.occurredAt ? !inDay(diaryEventTime(step.occurredAt)) : !allStepsOnDate) continue;
      const choice = step.choice_label ? `「${step.choice_label}」` : '';
      scenes.push(`玩家作出选择${choice}后的情节：${step.summary}`);
    }

    const closedThatDay = inDay(closingTime);
    if (closedThatDay) {
      if (event.outcome === 'cancelled') scenes.push('奇遇在此中止。');
      else if (event.conclusion) scenes.push(`已记录的结局：${event.conclusion}`);
      else if (event.summary) scenes.push(`结案摘要（可能包含此前的经过）：${event.summary}`);
    }
    if (!scenes.length) return [];
    return [`「${event.title}」（${closedThatDay ? '当天结束' : '截至当天未结案'}）\n${scenes.join('\n')}`];
  }).join('\n\n');
}
