import { recordLife } from './townLifeLedger.js';

const reserveMeals = { frugal: 4, balanced: 3, festive: 2 };
const HOUR = 3600000;

// 反复开面板、同一天上多班、离线跨日都不能多算一天。只在下个本地日整理已结束的当班日。
export function reviewTrading({ db, scope, calendar, actorId, job, state, available, cash, shop, rule, config, name }) {
  if (!job) return;
  for (const [day, records] of calendar) {
    if (day < state.reviewDay || day < state.sinceDay) continue;
    const trading = records.filter(r => r.venue_key === job.key);
    const wages = trading.filter(r => r.actor_id === actorId && (r.kind === 'unpaid' || r.kind === 'wage'));
    if (!wages.length) continue;
    const missed = wages.some(r => r.kind === 'unpaid');
    const shortage = trading.some(r => r.kind === 'shortage');
    const sale = trading.some(r => ['sale', 'delivery', 'meal'].includes(r.kind));
    const budget = config.mealPrice * reserveMeals[rule.reserve];
    const losing = (shop?.loss || 0) >= 2;
    const poor = losing || cash < budget || available < config.wagePerShift * 2;
    const signal = missed || shortage || poor ? 'lean' : sale && cash >= budget + 10 ? 'prosper' : 'steady';
    const reason = missed ? '没能按时领薪' : shortage ? '店里缺了原料' : losing ? '店款一直在减少' : poor ? '手头余钱不多'
      : signal === 'prosper' ? '店里有进账，手头也宽裕' : '收入回到平常';
    state.streak = state.trend === signal ? state.streak + 1 : 1;
    state.trend = signal;
    state.reason = reason;
    if (state.streak < 2 || state.mode === signal) continue;
    state.mode = signal;
    const change = signal === 'lean' ? rule.leanName : signal === 'prosper' ? rule.prosperName : '照平日的习惯过日子';
    recordLife(db, scope, { source: 'lifestyle:' + actorId + ':' + day, kind: 'lifestyle', actorId, venueKey: job.key,
      text: name + '在' + job.name + '当班。近来' + reason + '，决定' + change + '。' });
  }
}

// 保留基本餐费。生活宽裕只缩短非必需品的购买间隔，最终仍要有钱、有货且本人到店。
export function spending(rule, mode) {
  const floor = reserveMeals[rule.reserve];
  const lean = mode === 'lean', prosper = mode === 'prosper';
  const hours = rule.reserve === 'frugal' ? 6 : rule.reserve === 'festive' ? 3 : 4;
  return {
    atHome: lean, meals: lean ? floor + 2 : prosper ? Math.max(2, floor - 1) : floor,
    delay: HOUR * (lean ? 12 : prosper ? Math.max(2, hours - 2) : hours),
    action: lean ? rule.leanAction : prosper ? rule.prosperAction : '',
    label: lean ? rule.leanName : prosper ? rule.prosperName : '平常日子',
  };
}
