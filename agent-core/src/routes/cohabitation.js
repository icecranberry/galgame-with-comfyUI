import { Router } from 'express';
import { getDb } from '../db/index.js';
import { appliedRoomSnapshot, listResidences, residenceState as scheduleState } from '../db/cohabitationRepository.js';
import { getCurrentActivity, isTempWoken } from '../services/scheduleManager.js';
import { config } from '../config.js';
import { getWeatherSourceKey } from '../services/weatherSource.js';
import { openPersonaEventStream as openEventStream } from './personaEventStream.js';
import { takeResidencePhoto } from '../services/residencePhoto.js';

const router = Router();
const failure = message => Object.assign(new Error(message), { status: 400 });
function roomName(value) {
  const name = String(value ?? '').trim();
  if (!name || name.length > 60) throw failure('房间名称需为 1～60 个字');
  return name;
}
// Decorate only the HTTP view. Keep the schedule snapshot strictly character-only.
function residenceState(db) {
  const state = scheduleState(db);
  // A room with no scheduled characters has nothing to wait for, even if the
  // user created it or changed its name. Never hide a real move or removal.
  if (state.pendingChanges) {
    const occupied = rooms => JSON.stringify(rooms.filter(room => room.memberIds.length));
    state.pendingChanges = occupied(state.rooms) !== occupied(JSON.parse(appliedRoomSnapshot(db)));
  }
  const me = db.prepare('SELECT room_id, at_home FROM user_residence').get();
  const home = state.rooms.find(room => room.id === me?.room_id);
  if (home) {
    home.memberIds.unshift('user');
    home.userHome = !!me.at_home;
  }
  return state;
}

function moveUser(db, roomId) {
  if (roomId == null) return db.prepare('DELETE FROM user_residence').run();
  if (!db.prepare('SELECT 1 FROM cohabitation_rooms WHERE id=?').get(roomId)) throw failure('房间不存在');
  db.prepare(`INSERT INTO user_residence(singleton,room_id) VALUES(1,?)
    ON CONFLICT(singleton) DO UPDATE SET room_id=excluded.room_id, at_home=0
    WHERE room_id<>excluded.room_id`).run(roomId);
}

function characterExists(db, value) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || !db.prepare("SELECT id FROM characters WHERE id=?").get(id)) throw failure('角色不存在');
  return id;
}
const run = fn => (req, res) => { try { res.json(fn(req, getDb())); } catch (error) { res.status(error.status || 500).json({ error: error.message }); } };
router.get('/', run((_req, db) => ({
  ...residenceState(db),
  characters: db.prepare("SELECT id,display_name,avatar_path FROM characters ORDER BY id").all(),
})));
// Use only the matching forecast hour and current city. Reading the room
// never requests a location, refreshes the provider or changes the weather.
function windowForecast(db, now) {
  if (config.features.weather === false) return null;
  const time = now.getTime();
  const rows = db.prepare(`SELECT weather_text AS text, temperature, wind_speed AS wind
    FROM weather_hourly WHERE source_key=? AND forecast_at<=? AND forecast_at>?
    AND fetched_at<=? AND fetched_at>?`).all(getWeatherSourceKey(config.weather.city),
    time, time - 3600000, time, time - 26 * 3600000);
  return rows.length === 1 ? rows[0] : null;
}

// 按同一时刻批量读取已入住角色。宿舍正在调整时，日程地点仍以已发布的房间为准。
router.get('/activity', run((_req, db) => {
  const now = new Date();
  const disabled = config.features.schedule === false;
  const result = {
    disabled, clock: now.toTimeString().slice(0, 5), weather: windowForecast(db, now),
    nextMinuteMs: 60000 - now.getTime() % 60000, residents: [],
  };
  if (disabled) return result;
  result.residents = readResidents(db, listResidences(db), now);
  return result;
}));

// 钥匙板和快门共用发布快照。拍照只读取目标房间，不能沿用客户端上一分钟的名单。
function readResidents(db, rooms, now) {
  const residents = [];
  const homes = new Map();
  for (const room of JSON.parse(appliedRoomSnapshot(db))) {
    for (const id of room.memberIds) homes.set(id, room);
  }
  for (const room of rooms) {
    for (const id of room.memberIds) {
      const act = getCurrentActivity(id, now);
      const home = homes.get(id) ?? act?.residence;
      const scheduledSleep = act?.replyDelay === -1;
      residents.push({
        id, roomId: room.id, homeId: home?.id ?? null, homeName: home?.name ?? '',
        activity: act?.activity ?? '', location: act?.location ?? '',
        start: act?.startTime ?? '', end: act?.endTime ?? '',
        description: act?.description ?? '',
        sleepAtHome: act?.sleepAtHome, scheduledSleep,
        woken: scheduledSleep && isTempWoken(id, now),
      });
    }
  }
  return residents;
}

const shooting = new Set();
router.post('/rooms/:id/photo', async (req, res) => {
  const id = Number(req.params.id);
  const scheduleOff = config.features.schedule === false;
  if (shooting.has(id)) return res.status(409).json({ error: '这个房间正在拍照，请稍候' });
  shooting.add(id);
  let send;
  try {
    const db = getDb();
    const now = new Date();
    const room = listResidences(db).find(item => item.id === id);
    if (!room) return res.status(404).json({ error: '房间不存在' });
    const residents = scheduleOff ? [] : readResidents(db, [room], now);
    if (req.body?.includeUser === true) {
      const home = db.prepare('SELECT 1 FROM user_residence WHERE room_id=? AND at_home=1').get(id);
      if (!home) return res.status(409).json({ error: '请先回到自己的房间再入镜' });
      residents.push({ id: 'user', roomId: id });
    } else if (scheduleOff || !residents.length) {
      const me = db.prepare('SELECT at_home FROM user_residence WHERE room_id=?').get(id);
      if (me) return res.status(409).json({ error: me.at_home ? '打开「我也入镜」即可给自己拍照' : '请先回家，再打开「我也入镜」' });
      if (scheduleOff) return res.status(409).json({ error: '日程已关闭，无法确认室友是否在家' });
    }
    send = openEventStream(res);
    const photo = await takeResidencePhoto(db, room, residents, now, stage => send('stage', stage));
    send('result', photo);
  } catch (error) {
    if (send) send('error', { error: error.message });
    else res.status(500).json({ error: error.message });
  } finally {
    shooting.delete(id);
    if (send && !res.destroyed) res.end();
  }
});
router.post('/rooms', run((req, db) => db.transaction(() => {
  const name = roomName(req.body.name || '宿舍');
  const me = req.body.characterId === 'user';
  const member = me || req.body.characterId == null ? null : characterExists(db, req.body.characterId);
  const id = Number(db.prepare('INSERT INTO cohabitation_rooms(name) VALUES(?)').run(name).lastInsertRowid);
  if (me) moveUser(db, id);
  if (member) db.prepare(`INSERT INTO cohabitation_members(character_id,room_id) VALUES(?,?)
    ON CONFLICT(character_id) DO UPDATE SET room_id=excluded.room_id`).run(member, id);
  return { id, ...residenceState(db) };
})()));
router.put('/rooms/:id', run((req, db) => {
  const changed = db.prepare('UPDATE cohabitation_rooms SET name=? WHERE id=?').run(roomName(req.body.name), Number(req.params.id));
  if (!changed.changes) throw failure('房间不存在');
  return residenceState(db);
}));
router.delete('/rooms/:id', run((req, db) => {
  db.prepare('DELETE FROM cohabitation_rooms WHERE id=?').run(Number(req.params.id));
  return residenceState(db);
}));
router.put('/presence', run((req, db) => {
  const { roomId, atHome } = req.body;
  if (typeof atHome !== 'boolean' || !Number.isSafeInteger(roomId)) throw failure('无效的房间状态');
  const update = db.prepare('UPDATE user_residence SET at_home=? WHERE room_id=?').run(Number(atHome), roomId);
  if (!update.changes) throw failure('请在自己的房间切换状态');
  return residenceState(db);
}));
router.put('/members/:id', run((req, db) => db.transaction(() => {
  if (req.params.id === 'user') {
    moveUser(db, req.body.roomId == null ? null : Number(req.body.roomId));
    return residenceState(db);
  }
  const id = characterExists(db, req.params.id);
  if (req.body.roomId == null) db.prepare('DELETE FROM cohabitation_members WHERE character_id=?').run(id);
  else {
    const roomId = Number(req.body.roomId);
    if (!db.prepare('SELECT id FROM cohabitation_rooms WHERE id=?').get(roomId)) throw failure('房间不存在');
    db.prepare(`INSERT INTO cohabitation_members(character_id,room_id) VALUES(?,?)
      ON CONFLICT(character_id) DO UPDATE SET room_id=excluded.room_id`).run(id, roomId);
  }
  return residenceState(db);
})()));
export default router;
