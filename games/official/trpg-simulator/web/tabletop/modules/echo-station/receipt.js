import { percentileResult, skillRating } from '../../check-rules.js';

const moduleId = 'echo-station';
const crew = ['stationReporter1', 'stationOperator1'];
const snapshotKey = site => moduleId + '.comparison.' + site.key;
const grades = { critical: '大成功', extreme: '极难成功', hard: '困难成功', regular: '成功', failure: '失败', fumble: '大失败' };

// This is private to the local guide. A public chat message must never carry
// another actor's stats. Save both records in the same world transaction.
export function rememberPartner(site, token, check, messageId) {
  if (!game.linshe.finishGuide || !game.user.isGM || token.actor.system.ruleset !== 'coc7' ||
      !crew.includes(token.actor.id) || check.dice !== 'd100' || check.difficulty !== 'regular' || check.mode !== 'normal') return;
  const partnerId = crew.find(actorId => actorId !== token.actor.id);
  const other = canvas.tokens.placeables.find(piece => piece.visible && !piece.document.hidden &&
    piece.actor?.id === partnerId && piece.actor.visible && piece.actor.system.ruleset === 'coc7');
  const rating = other && skillRating(other.actor, site.skill);
  if (!Number.isInteger(rating) || rating < 1) return;
  game.preferences[snapshotKey(site)] = { messageId, actor: other.actor.name, rating };
}

function annotation(site, actorId) {
  if (!crew.includes(actorId)) return '';
  const ning = actorId === crew[0];
  if (site.key === 'radio') return ning ? '她等的是爸爸应一声，还是等他回家？' : '一晚还能算误点。每晚都等，该记在哪一栏？';
  return ning ? '爸爸写我的名字时，最后一笔总要拖得长一点。' : '车票上有日期，合照背后呢？';
}

// Use the sealed roll and the speaker at the time. A different actor may be
// selected now, and their sheet may have been edited since the investigation.
export function stationReceipt(site) {
  const saved = game.linshe.finishGuide && game.user.isGM && game.preferences[snapshotKey(site)];
  const valid = row => {
    if (!row?.visible || row.getFlag(moduleId, 'site') !== site.key) return false;
    const result = row.getFlag('linshe', 'check');
    return Number.isFinite(result?.total) && Number.isFinite(result?.target);
  };
  const source = saved && game.messages.get(saved.messageId);
  const message = valid(source) ? source : game.messages.contents.findLast(valid);
  if (!message) return null;
  const check = message.getFlag('linshe', 'check');
  const actor = message.speaker?.alias || '调查员';
  const skill = check.displaySkill || site.skill;
  const comparison = check.dice === 'd20' ? '难度' : (check.total <= check.target ? '≤' : '>');
  const grade = grades[check.rank] ?? (check.success ? '成功' : '失败');
  const test = `${actor} · ${skill} ${check.total} ${comparison} ${check.target}`;
  const cost = check.success ? '未加时' : '多用 1 分钟';
  const note = annotation(site, message.speaker?.actor);
  let partner;
  if (saved && saved.messageId === message.id && Number.isInteger(saved.rating) && saved.rating > 0 &&
      check.skill === site.skill && check.dice === 'd100' && check.difficulty === 'regular' && check.mode === 'normal') {
    const result = percentileResult(check.total, saved.rating, 'regular', 'd100');
    partner = { actor: saved.actor, ...result, grade: grades[result.rank], cost: result.success ? '未加时' : '多用 1 分钟' };
  }
  return { message, check, actor, skill, grade, test, cost, note, partner };
}
