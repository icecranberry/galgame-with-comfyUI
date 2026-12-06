import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Database from 'better-sqlite3';
import express from 'express';
import { migrateGameSchema } from '../src/db/gameSchema.js';
import { createGameManager } from '../src/games/gameManager.js';
import { createGameRoutes } from '../src/games/gameRoutes.js';
import { OFFICIAL_DIR } from '../src/games/gamePaths.js';
import {
  addCard, buildCatalog, cardView, finalStat, initialState, rollPack, RARITIES, syncRoster,
} from '../../games/official/holo-card-arena/server/collection.mjs';

const game = 'holo-card-arena';
const session = 'holo-card-arena-collection';
const roster = [{ id: 11, name: '桑多涅', standingUrl: '/sand.png' }];
const owned = (breaks, isFoil) => ({ breaks, isFoil, wins: 8, kills: 13 });

test('各档卡攻血在 0 到 5 破均采用独立闪卡乘区', () => {
  const state = initialState();
  syncRoster(state, roster);
  const catalog = buildCatalog(state);
  for (const rarity of RARITIES) {
    const base = [...catalog.values()].find(card => card.seriesId === 1 && card.rarity === rarity);
    for (let breaks = 0; breaks <= 5; breaks++) {
      const card = cardView(base, owned(breaks, true));
      const expected = stat => Math.round(stat * (1 + 0.05 * breaks) * 1.1);
      assert.equal(card.atk, expected(base.atk), `${rarity} ${breaks} 破 ATK`);
      assert.equal(card.hp, expected(base.hp), `${rarity} ${breaks} 破 HP`);
      assert.equal(cardView(base, owned(breaks)).foilAtk, card.atk);
      assert.equal(cardView(base, owned(breaks)).foilHp, card.hp);
    }
  }
  assert.equal(finalStat(100, -1, true), 110);
  assert.equal(finalStat(100, 6, true), 138);
  assert.equal(finalStat(130, 3, false), 150);
  assert.equal(finalStat(130, 3, true), 164);
  assert.ok(finalStat(10000, 0, true) < 11500);
  assert.ok(finalStat(10000, 5, true) > 13225);
});

test('抽包按稀有度独立判定闪卡且判定结果随卡包保存', () => {
  const cases = [[0.8, 'N', 0.1], [0.15, 'R', 0.1], [0.03, 'SR', 0.08], [0.01, 'SSR', 0.06], [0.001, 'UR', 0.05]];
  for (const [tierRoll, rarity, rate] of cases) {
    const state = initialState();
    syncRoster(state, roster);
    const catalog = buildCatalog(state);
    const makePack = foilRoll => {
      const rolls = [tierRoll, 0.5, foilRoll];
      return rollPack(state, catalog, 1, 'standard', () => rolls.shift());
    };
    const pack = makePack(rate - 0.001);
    assert.equal(pack.cardIds.length, 1);
    assert.equal(catalog.get(pack.cardIds[0]).rarity, rarity);
    assert.deepEqual(pack.foilSlots, [true]);
    assert.deepEqual(makePack(rate).foilSlots, [false]);
  }
});

test('同卡突破保留闪卡身份，升格和满破按矩阵返还闪粉', () => {
  const card = { id: 'test-sr', rarity: 'SR', atk: 133, hp: 517 };
  const cases = [
    [null, false, 0, false, 'new', 0, false],
    [null, true, 0, true, 'new', 0, false],
    ...Array.from({ length: 5 }, (_, level) => [
      [owned(level), false, level + 1, false, 'break', 0, false],
      [owned(level), true, level + 1, true, 'break', 0, true],
      [owned(level, true), false, level + 1, true, 'break', 0, false],
      [owned(level, true), true, level + 1, true, 'break', 24, false],
    ]).flat(),
    [owned(5), false, 5, false, 'dust', 24, false],
    [owned(5), true, 5, true, 'dust', 48, true],
    [owned(5, true), false, 5, true, 'dust', 24, false],
    [owned(5, true), true, 5, true, 'dust', 72, false],
  ];
  for (const [previous, isFoil, breaks, ownsFoil, gain, dustGain, upgraded] of cases) {
    const state = initialState();
    if (previous) state.cards[card.id] = { ...previous };
    const receipt = addCard(state, card, { isFoil, random: () => 0.5 });
    const stats = (level, foil) => [133, 517].map(base => Math.round(base * (1 + level * .05) * (foil ? 1.1 : 1)));
    const [beforeAtk, beforeHp] = stats(previous?.breaks ?? 0, previous?.isFoil);
    const [afterBreakAtk, afterBreakHp] = stats(breaks, previous?.isFoil);
    const [finalAtk, finalHp] = stats(breaks, ownsFoil);
    assert.deepEqual(receipt, { id: card.id, breaks, isFoil: ownsFoil, drawnIsFoil: isFoil, gain, dustGain,
      isNew: !previous, didLimitBreak: gain === 'break', prevBreakLevel: previous?.breaks ?? 0, newBreakLevel: breaks,
      isMaxBreakNow: gain === 'break' && breaks === 5, didFoilUpgrade: upgraded, overflowDust: dustGain, dustMultiplier: dustGain / 24,
      statStages: { beforeAtk, beforeHp, afterBreakAtk, afterBreakHp, finalAtk, finalHp },
      foilUpgradeFromNormal: upgraded, foilRevealMode: !isFoil ? 'none' : upgraded ? 'reversal' : 'direct' });
    assert.deepEqual(state.cards[card.id], { breaks, isFoil: ownsFoil,
      wins: previous?.wins || 0, kills: previous?.kills || 0 });
    assert.equal(state.wallet.dust, dustGain);
  }
});

test('官方游戏路由兼容旧收藏与待拆包，手动升格按请求去重并复用原画', async t => {
  const db = new Database(':memory:');
  const mediaDir = await mkdtemp(path.join(tmpdir(), 'holo-arena-test-'));
  migrateGameSchema(db);
  let artRequests = 0;
  const manager = createGameManager(db, { mediaDir, bridge: {}, services: () => ({ holoCards: {
    roster: () => roster,
    cached: () => { artRequests++; return '/cached-card.png'; },
  } }) });
  t.after(async () => {
    await manager.close();
    db.close();
    await rmdir(path.join(mediaDir, game)).catch(error => { if (error.code !== 'ENOENT') throw error; });
    await rmdir(mediaDir);
  });
  const dir = path.join(OFFICIAL_DIR, game);
  manager.repo.register(manager.readManifest(dir), 'official', dir);
  const saved = initialState();
  syncRoster(saved, roster);
  saved.starterGranted = true;
  saved.wallet.dust = 125;
  const manual = 's1-11-2', foil = 's2-11-0', toUpgrade = 's3-11-0', tooCostly = 's1-11-3';
  const { isFoil: _legacyField, ...legacyCard } = owned(5);
  saved.cards[manual] = { ...legacyCard, breaks: 4 };
  saved.cards[foil] = owned(2, true);
  saved.cards[toUpgrade] = { ...legacyCard };
  saved.cards[tooCostly] = { ...legacyCard };
  saved.team = [manual];
  saved.forge[manual] = { card: { id: manual }, status: 'ready', layout: 'cutout', url: '/cached-card.png' };
  saved.lastOpen = { packId: 'older-open', rows: [{ id: manual, breaks: 3, gain: 'break', dustGain: 0 }] };
  saved.packs = [
    { id: 'legacy-pack', seriesId: 2, kind: 'starter', cardIds: [foil, ...Array(4).fill('s2-11-1')] },
    { id: 'foil-pack', seriesId: 3, kind: 'starter', cardIds: [toUpgrade], foilSlots: [true] },
  ];
  manager.repo.write(game, session, '闪卡测试', saved, 0);
  const app = express();
  app.use(express.json());
  app.use('/games', createGameRoutes({ getManager: () => manager }));
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())));
  const api = `http://127.0.0.1:${server.address().port}/games/${game}/ext`;
  const call = async (route, body) => {
    const options = body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
    const response = await fetch(api + route, options);
    return { status: response.status, data: await response.json() };
  };
  const before = (await call('/state')).data;
  const original = before.cards.find(card => card.id === manual);
  assert.equal(original.isFoil, false);
  assert.equal(original.artUrl, '/cached-card.png');
  assert.equal(original.foilCost, 120);
  assert.equal(before.totalFoilCount, 1);
  assert.equal(before.lastOpen.cards[0].breaks, 3);
  assert.equal(before.lastOpen.cards[0].isFoil, false);
  assert.deepEqual(before.packs.map(pack => pack.id), ['legacy-pack', 'legacy-pack-2', 'legacy-pack-3', 'legacy-pack-4', 'legacy-pack-5', 'foil-pack']);
  assert.ok(before.packs.every(pack => !('foilSlots' in pack)));

  const request = { cardId: manual, requestId: before.actionToken, cardsVersion: before.cardsVersion };
  assert.equal((await call('/foil-upgrade', { ...request, cardId: 's1-11-0' })).status, 404);
  assert.equal((await call('/foil-upgrade', { ...request, cardId: tooCostly })).status, 409);
  const upgraded = await call('/foil-upgrade', request);
  assert.equal(upgraded.status, 200);
  assert.equal(upgraded.data.dust, 5);
  const { card, state } = upgraded.data;
  assert.equal(upgraded.data.reveal.didFoilUpgrade, true);
  assert.deepEqual(upgraded.data.reveal.statStages, {
    beforeAtk: original.atk, beforeHp: original.hp, afterBreakAtk: original.atk, afterBreakHp: original.hp,
    finalAtk: card.atk, finalHp: card.hp,
  });
  assert.deepEqual([card.breaks, card.wins, card.kills, card.isFoil], [4, 8, 13, true]);
  assert.deepEqual([card.atk, card.hp], [original.foilAtk, original.foilHp]);
  assert.equal(card.artUrl, original.artUrl);
  assert.equal(artRequests, 0);
  assert.equal(state.totalFoilCount, 2);
  assert.equal(state.packFoilCount[1], 1);
  assert.equal(state.lastOpen.cards[0].isFoil, false);
  assert.equal(state.lastOpen.cards[0].breaks, 3);
  assert.equal((await call('/foil-upgrade', request)).data.dust, 5);
  assert.equal((await call('/foil-upgrade', { ...request, requestId: state.actionToken })).status, 409);
  const catalog = (await call('/catalog?seriesId=1')).data;
  assert.deepEqual([catalog.total, catalog.cards.length, catalog.packFoilCount], [100, 100, 1]);
  assert.equal(catalog.cards.find(card => card.id === manual).isFoil, true);

  const oldOpen = (await call('/packs/open', { packId: 'legacy-pack' })).data;
  assert.equal(oldOpen.cards.length, 5);
  assert.deepEqual(oldOpen.state.packs.map(pack => pack.id), ['foil-pack']);
  assert.deepEqual([oldOpen.cards[0].drawnIsFoil, oldOpen.cards[0].isFoil, oldOpen.cards[0].foilRevealMode], [false, true, 'none']);
  assert.equal(oldOpen.state.cards.find(card => card.id === foil).breaks, 3);
  const newOpen = (await call('/packs/open', { packId: 'foil-pack' })).data;
  assert.equal(newOpen.cards.length, 1);
  assert.equal(newOpen.state.packs.length, 0);
  assert.deepEqual([newOpen.cards[0].breaks, newOpen.cards[0].isFoil, newOpen.cards[0].foilUpgradeFromNormal, newOpen.cards[0].dustGain], [5, true, true, 8]);
  assert.equal(newOpen.state.wallet.dust, 13);
  assert.deepEqual((await call('/packs/open', { packId: 'foil-pack' })).data.cards, newOpen.cards);
  assert.deepEqual((await call('/packs/open', { packId: 'legacy-pack-4' })).data.cards, oldOpen.cards);
  const battle = (await call('/battle/start', { mode: 'duel', seriesId: 1, cardIds: [manual],
    requestId: newOpen.state.actionToken, cardsVersion: newOpen.state.cardsVersion })).data.battle;
  assert.deepEqual([battle.fighters[0].isFoil, battle.fighters[0].atk, battle.fighters[0].hp], [true, card.atk, card.hp]);
  assert.ok(battle.events.some(event => event.text.includes(`✦ ${card.name}`)));
});
