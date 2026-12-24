import { LOCAL_BATCH } from './economyService.js';
import { PROMOTIONS } from './townLifePathRules.js';
import { shiftWage } from './townBusinessService.js';
import { scopeArgs, recordLife } from './townLifeLedger.js';

const HOUR = 3600000;
const RAW = 'town:raw', GOODS = 'town:goods';
export const LOCAL_RETAIL_PRICE = 10;
const PRICE = { raw: 3, wholesale: 6, retail: LOCAL_RETAIL_PRICE };
const LIMIT = 12;
const RETAIL = new Set(['cafe', 'tavern', 'inn', 'clothing_shop', 'salon', 'massage', 'study']);
const owner = (scope, key) => 'venue:' + scope.mapId + ':' + key;
const identity = ({ worldId, worldEpoch }) => ({ worldId, worldEpoch });
const source = (scope, key, reasonCode) => ({ ...identity(scope), idempotencyKey: key, sourceKey: key, reasonCode });

export function industryVenues(venues, anchors) {
  return venues.filter(v => ['supplier', 'workshop'].includes(v.kind) || (RETAIL.has(v.kind) && anchors.has(v.key)))
    .map(v => ({ ...v, role: v.kind === 'supplier' ? '备料' : v.kind === 'workshop' ? '制作' : '售卖' }));
}

// 只认落在本图、已有经营身份且可达的地点。特产是居民日用消耗品，不能替代玩家商品、服务或食物。
export function createIndustryService({ db, rt, business, economyConfig, needs, name, paths, localTime }) {
  const { economy } = business;
  const { material, product } = rt.behavior.industry;
  const suppliers = rt.behavior.venues.filter(v => v.kind === 'supplier');
  const workshops = rt.behavior.venues.filter(v => v.kind === 'workshop');
  const shops = rt.behavior.venues.filter(v => RETAIL.has(v.kind));
  const all = [...suppliers, ...workshops, ...shops];
  const status = v => paths?.trade?.state(v.key);
  const open = v => status(v) !== 'closed';
  const promoted = db.prepare(`SELECT venue_key,kind,text FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND occurred_at BETWEEN ? AND ? AND (kind='publicity' OR (kind='listing' AND occurred_at>?))`);
  // 玩家赴约带来的口碑持续两天，强于一天的供货告示。二者只影响选店，不会制造顾客或存货。
  let notices = new Map(), noticeTime = null;
  function advertised(scope, key) {
    if (!paths?.trade) return 0;
    if (noticeTime !== scope.nowUtcMs) {
      noticeTime = scope.nowUtcMs;
      notices = new Map();
      for (const row of promoted.all(...scopeArgs(scope), noticeTime - 48 * HOUR, noticeTime, noticeTime - 24 * HOUR)) {
        if (row.kind === 'publicity' || !notices.has(row.venue_key)) notices.set(row.venue_key, row);
      }
    }
    const notice = notices.get(key);
    return !notice ? 0 : notice.kind === 'publicity' ? 2 : 1;
  }
  const capacity = v => status(v) === 'expanded' ? 16 : status(v) === 'strained' ? 6 : LIMIT;
  const shelf = v => status(v) === 'expanded' ? 4 : status(v) === 'strained' ? 1 : 2;
  const balance = db.prepare('SELECT balance-reserved AS available FROM economy_accounts WHERE world_id=? AND owner_key=?');
  const stock = db.prepare(`SELECT quantity-reserved AS available FROM town_resource_stocks
    WHERE world_id=? AND owner_key=? AND resource_key=?`);
  const last = db.prepare(`SELECT occurred_at FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND actor_id=? AND kind=? ORDER BY occurred_at DESC LIMIT 1`);
  // 以本图领取记录定位原转账，旧工资与晋级后的工资按实际入账金额合计。
  const wages = db.prepare(`SELECT COALESCE(SUM(e.amount),0) AS total FROM town_life_records l
    JOIN economy_transactions t ON t.world_id=l.world_id AND t.source_key='wage:' || substr(l.source,5)
    JOIN economy_entries e ON e.transaction_id=t.transaction_id AND e.amount>0
    JOIN economy_accounts a ON a.account_id=e.account_id AND a.owner_key='actor:' || l.actor_id
    WHERE l.world_id=? AND l.world_epoch=? AND l.map_id=? AND l.actor_id=? AND l.kind='wage'
    AND l.occurred_at>? AND l.occurred_at<=? AND t.reason_code='SHIFT_WAGE'`);
  const since = (scope, actorId, kind) => scope.nowUtcMs
    - (last.get(...scopeArgs(scope), actorId, kind)?.occurred_at ?? -Infinity);
  const funds = (scope, ownerKey) => balance.get(scope.worldId, ownerKey)?.available;
  const count = (scope, key, resource) => stock.get(scope.worldId, owner(scope, key), resource)?.available || 0;
  const account = (scope, venue) => business.ensureVenueAccount({ ...scope, venueKey: venue.key });
  const inventory = (scope, venue, resourceKey) => economy.ensureStock({ ...identity(scope),
    ownerKey: owner(scope, venue.key), resourceKey });

  // 采购和入库与调用它的班次/消费共用外层写事务，不存在只扣钱没交货的中间状态。
  function order(scope, buyer, vendors, resource, amount, origin) {
    if (amount < 1 || !open(buyer)) return 0;
    const vendor = vendors.filter(open).map(v => ({ ...v, available: count(scope, v.key, resource) }))
      .filter(v => v.available > 0).sort((a,b) => advertised(scope, b.key) - advertised(scope, a.key)
        || b.available - a.available || a.key.localeCompare(b.key))[0];
    if (!vendor) return 0;
    const price = resource === RAW ? PRICE.raw : PRICE.wholesale;
    const to = account(scope, buyer);
    const units = Math.min(amount, vendor.available, Math.floor(funds(scope, to.ownerKey) / price));
    if (!units) return 0;
    const key = 'order:' + origin;
    const cost = units * price;
    if (!recordLife(db, scope, { source: key, kind: 'order', venueKey: buyer.key,
      text: buyer.name + '付了' + cost + '金币，向' + vendor.name + '订了' + units + '份' + (resource === RAW ? material : product) + '。' })) return 0;
    economy.transfer({ ...source(scope, key + ':money', 'LOCAL_ORDER'), fromAccountId: to.accountId,
      toAccountId: account(scope, vendor).accountId, amount: cost });
    economy.transferStock({ ...source(scope, key + ':stock', 'LOCAL_DELIVERY'), amount: units,
      fromStockId: inventory(scope, vendor, resource).stockId, toStockId: inventory(scope, buyer, resource).stockId });
    if (paths) recordLife(db, scope, { source: 'delivery:' + origin, kind: 'delivery', venueKey: vendor.key });
    return units;
  }

  function produce(scope, agent, venue, origin, batch) {
    const workshop = venue.kind === 'workshop';
    const resource = workshop ? GOODS : RAW;
    const room = Math.min(batch, capacity(venue) - count(scope, venue.key, resource));
    if (!open(venue)) return 0;
    if (room < 1) return 0;
    let units = room;
    if (workshop) {
      const local = count(scope, venue.key, RAW);
      units = Math.min(room, local + order(scope, venue, suppliers, RAW, room - local, origin));
      if (!units) {
        recordLife(db, scope, { source: 'lack:' + origin, kind: 'shortage', actorId: agent.actorId, venueKey: venue.key,
          text: venue.name + '没能买到' + material + '，这回只好先停工。' });
        return 0;
      }
    }
    const key = 'make:' + origin;
    const helper = origin.startsWith('outing:') ? '你和' : '';
    if (!recordLife(db, scope, { source: key, kind: 'production', actorId: agent.actorId, venueKey: venue.key,
      text: helper + name(agent) + '在' + venue.name + (workshop ? '做出' : '备好') + units + '份' + (workshop ? product : material) + '。' })) return 0;
    economy.produceLocalStock({ ...source(scope, key, workshop ? 'LOCAL_CRAFT' : 'LOCAL_HARVEST'),
      stockId: inventory(scope, venue, resource).stockId, amount: units,
      ...(workshop ? { materialStockId: inventory(scope, venue, RAW).stockId } : {}) });
    return units;
  }

  // 公告站的收入来自真实商户委托。昨天有销路且有结余，才考虑拿一部分利润登供求告示。
  // 与本班共用事务，店铺最多每天一份，合计不超过本班工钱。没有订单仍要自己承担经营风险。
  function postListings(scope, agent, action, wage) {
    const board = paths?.member(agent)?.job;
    if (!paths?.trade || board?.kind !== 'board' || board.key !== action.target
      || rt.behavior.anchors.get(board.key)?.action !== 'listen') return;
    const day = localTime(scope.nowUtcMs).date;
    const reserve = 2 * shiftWage(economyConfig, PROMOTIONS.length) + PRICE.wholesale;
    let remaining = wage;
    for (const seller of all) {
      if (!remaining) break;
      const t = paths.trade.shop(seller.key);
      if (!t?.owner || t.vacant || t.lastSale !== t.reviewDay - 1 || !(t.net > 1)
        || (t.status !== 'steady' && t.status !== 'expanded') || advertised(scope, seller.key)) continue;
      const available = funds(scope, owner(scope, seller.key));
      if (!(available > reserve)) continue;
      const fee = Math.min(Math.floor(t.net / 2), available - reserve, PRICE.wholesale, remaining);
      const key = 'listing:' + day + ':' + seller.key;
      if (!recordLife(db, scope, { source: key, kind: 'listing', actorId: agent.actorId, venueKey: seller.key,
        text: seller.name + '付了' + fee + '金币，请' + name(agent) + '在' + board.name + '登了一天的供货告示。' })) continue;
      economy.transfer({ ...source(scope, 'listing:' + action.id + ':' + seller.key, 'LOCAL_LISTING'),
        amount: fee, fromAccountId: account(scope, seller).accountId, toAccountId: account(scope, board).accountId });
      remaining -= fee;
    }
    if (remaining < wage) noticeTime = null;
  }

  // 旧作息常把备料、午休和打烊都写在同一家店。职业按实际当班日晋级，工资、生产也合并为同一班。
  // 仍保留跨午夜的三小时间隔。不按离线时长补薪，也不在转岗、换班或重启时重置。
  function alreadyWorked(scope, actorId) {
    const at = last.get(...scopeArgs(scope), actorId, 'shift')?.occurred_at;
    if (at == null) return false;
    return scope.nowUtcMs - at < 3 * HOUR || (paths && localTime(at).date === localTime(scope.nowUtcMs).date);
  }
  function work(scope, agent, action) {
    let progress;
    const result = db.transaction(() => {
      const actorId = agent.actorId, venueKey = action.target;
      const venue = all.find(v => v.key === venueKey);
      if (venue && !open(venue)) return 'closed';
      const origin = 'shift:' + action.id;
      if (alreadyWorked(scope, actorId)
        || !recordLife(db, scope, { source: origin, kind: 'shift', actorId, venueKey })) return 'counted';
      progress = paths?.shift(scope, agent, venueKey);
      const rank = progress?.rank || 0;
      const amount = shiftWage(economyConfig, rank);
      if (progress) postListings(scope, agent, action, amount);
      const paid = business.payWageFromVenue({ ...scope, actorId, venueKey, actionId: action.id, rank });
      if (paid === 'paid') progress?.income?.(amount);
      const title = venue?.name || rt.locations.find(l => l.key === venueKey)?.name || '工作地点';
      recordLife(db, scope, { source: 'pay:' + action.id, kind: paid === 'paid' ? 'wage' : 'unpaid', actorId, venueKey,
        text: paid === 'paid' ? name(agent) + '在' + title + '当班，领到' + amount + '金币。'
          : title + '周转不足，' + name(agent) + '这班没领到工资。' });
      if (venue?.kind === 'supplier' || venue?.kind === 'workshop') {
        // 每份原料与加工各有 3 金币毛利。师傅每班挣 15 金币，卖光四份也付不起工钱。
        // 只提高熟手的产量上限，原料、仓容、现款与下游的实际订单仍然限制产销。
        const batch = paths?.trade && rank === PROMOTIONS.length ? LOCAL_BATCH.master : LOCAL_BATCH.regular;
        const resource = venue.kind === 'supplier' ? RAW : GOODS;
        const slow = status(venue) === 'strained' && count(scope, venue.key, resource) > 0;
        produce(scope, agent, venue, origin, slow ? 2 : batch);
      } else if (venue) order(scope, venue, workshops, GOODS, shelf(venue) - count(scope, venue.key, GOODS), origin);
      return paths ? { status: paid, amount, trained: !!progress } : paid;
    }).immediate();
    progress?.commit?.();
    return result;
  }

  function canBuy(scope, agent) {
    const available = funds(scope, 'actor:' + agent.actorId) ?? economyConfig.actorSeed;
    const budget = paths?.budget(agent);
    return available >= PRICE.retail + (budget?.savings || 0) + (budget?.meals ?? 2) * economyConfig.mealPrice
      && since(scope, agent.actorId, 'sale') >= (budget?.delay ?? 4 * HOUR);
  }
  function visit(scope, agent, place, actionId) {
    const shop = shops.find(s => s.key === place.key);
    if (!shop || !open(shop)) return;
    const commit = db.transaction(() => {
      const actorId = agent.actorId;
      const household = paths?.familyOrder(scope, agent);
      if (!household && !canBuy(scope, agent)) return;
      const origin = 'visit:' + actionId;
      if (!count(scope, shop.key, GOODS) && !order(scope, shop, workshops, GOODS, 1, origin)) return;
      const key = 'sale:' + actionId;
      if (!recordLife(db, scope, { source: key, kind: 'sale', actorId, venueKey: shop.key,
        text: household ? '' : name(agent) + '在' + shop.name + '花' + PRICE.retail + '金币买了一份' + product + '。' })) return;
      const toAccountId = account(scope, shop).accountId;
      const payers = household?.payers || [{ id: actorId, amount: PRICE.retail }];
      for (const [index, payer] of payers.entries()) {
        const buyer = business.ensureActorAccount({ ...scope, actorId: payer.id });
        economy.transfer({ ...source(scope, key + ':money' + (index || ''), 'LOCAL_SALE'), amount: payer.amount,
          fromAccountId: buyer.accountId, toAccountId });
      }
      const hold = economy.reserveStock({ ...source(scope, key + ':hold', 'LOCAL_SALE_HOLD'), amount: 1,
        ownerRef: key, stockId: inventory(scope, shop, GOODS).stockId });
      economy.captureStock({ ...source(scope, key + ':consume', 'LOCAL_CONSUMED'), consume: true,
        reservationId: hold.reservation.reservationId, expectedVersion: hold.reservation.version });
      needs.applyNeedEffects({ ...scope, actorId, effects: { fun: 6, comfort: 3 } });
      return household?.buy(shop);
    }).immediate();
    commit?.();
  }

  function market(scope, agent) {
    const result = new Map();
    for (const v of all) {
      if (!open(v) && !paths.trade.detail(v.key)?.vacant && rt.behavior.anchors.has(v.key)) {
        result.set(v.key, { bonus: 12, priority: true, reason: '打听' + v.name + '何时复业' });
      }
    }
    const household = paths?.familyOrder(scope, agent);
    if (!shops.length || !household && !canBuy(scope, agent)) return result;
    const canOrder = workshops.some(s => open(s) && count(scope, s.key, GOODS) > 0);
    for (const shop of shops.filter(open)) {
      const stocked = count(scope, shop.key, GOODS);
      if (!stocked && !(canOrder && (funds(scope, owner(scope, shop.key)) ?? economyConfig.venueSeed) >= PRICE.wholesale)) continue;
      // 现货和口碑仍更重要。同等条件下，居民更愿意光顾有人打理的店。
      const managed = paths?.trade?.shop(shop.key);
      const bonus = (stocked ? 19 : 9) + (managed?.owner && !managed.vacant ? 6 : 0)
        + (status(shop) === 'expanded' ? 6 : 0) + advertised(scope, shop.key) * 8;
      result.set(shop.key, household ? { bonus: bonus + 24, priority: true, reason: '为家里添置' + product }
        : { bonus, reason: stocked ? '想买' + product : '打听' + product + '到货了没' });
    }
    return result;
  }

  // 相约帮工由原有奇遇发起。只给出真实有缺口的去处，到场后按当时的库存和店款重验。
  function help(scope, place) {
    if (!open(place)) return paths.trade.help(scope, place);
    const shop = [...suppliers, ...workshops].find(v => v.key === place.key);
    if (!shop) return null;
    if (shop.kind === 'supplier' && count(scope, shop.key, RAW) < 4 && workshops.length) {
      return { kind: shop.kind, title: '帮忙备一份' + material, item: material };
    }
    if (shop.kind === 'workshop' && count(scope, shop.key, GOODS) < 4 && (count(scope, shop.key, RAW) > 0
      || (suppliers.some(s => open(s) && count(scope, s.key, RAW)) && (funds(scope, owner(scope, shop.key)) ?? economyConfig.venueSeed) >= PRICE.raw))) {
      return { kind: shop.kind, title: '一起做一份' + product, item: product };
    }
    return null;
  }

  function assist(scope, agent, place, outing) {
    if (!outing.help) return '';
    if (outing.help.kind === 'reopen') return paths?.visit(scope, agent, place, outing) || '';
    const current = help(scope, place);
    if (!current || outing.help.kind !== current.kind || outing.help.item !== current.item) return '店里的情况变了，你们趁机歇了歇。';
    const venue = all.find(v => v.key === place.key);
    return produce(scope, agent, venue, 'outing:' + outing.eventId, 1)
      ? '你们还为' + venue.name + '添了一份' + current.item + '。' : '';
  }

  function view(scope) {
    const total = (places, resource) => places.reduce((sum, v) => sum + count(scope, v.key, resource), 0);
    const supply = total(suppliers.filter(open), RAW), made = total(workshops.filter(open), GOODS);
    const venues = all.map(v => {
      const available = funds(scope, owner(scope, v.key)) ?? null;
      const raw = count(scope, v.key, RAW), goods = count(scope, v.key, GOODS);
      const role = v.role;
      const state = v.kind === 'supplier' ? (raw >= capacity(v) ? '仓满' : raw ? '可供货' : '待备料')
        : v.kind === 'workshop' ? (goods >= capacity(v) ? '仓满' : raw + supply === 0 ? '待原料'
          : !raw && available !== null && available < PRICE.raw ? '缺进货款' : '可开工')
          : goods ? '有现货' : !made ? '待到货' : available !== null && available < PRICE.wholesale ? '缺进货款' : '可订货';
      return { key: v.key, name: v.name, kind: v.kind, role, available, raw, goods, state: open(v) ? state : '暂停供货',
        business: paths?.trade?.detail(v.key), promoted: advertised(scope, v.key) === 2,
        listing: notices.get(v.key)?.text || '', capacity: RETAIL.has(v.kind) ? shelf(v) : capacity(v) };
    });
    return { material, product, supply, made, shelves: total(shops.filter(open), GOODS), prices: PRICE, venues, town: paths?.trade?.view() };
  }
  function pocket(scope, agent) {
    return { available: funds(scope, 'actor:' + agent.actorId) ?? null,
      wages: wages.get(...scopeArgs(scope), agent.actorId, scope.nowUtcMs - 24 * HOUR, scope.nowUtcMs).total };
  }
  return { work, visit, market, help, assist, view, pocket };
}
