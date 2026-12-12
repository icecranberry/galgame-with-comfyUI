import { getLocalDateKey } from '../utils/localDate.js';

const HOUR = 3600000;
const pending = shot => shot.status === 'queued' || shot.status === 'rendering';
const successful = shot => shot.status === 'done';

function reject(message, status = 409) {
  throw Object.assign(new Error(message), { status });
}

function localTime(day, time) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$|^24:00$/.test(time)) return NaN;
  return Date.parse(`${day}T${time}:00`);
}

// 只认每日实例。不从模板倒推过去的经历，也不触发日程生成。
function findScene(db, film, shots, now, manual) {
  const rows = db.prepare(`SELECT schedule_date, schedule_json FROM daily_schedules
    WHERE character_id=? AND schedule_date BETWEEN ? AND ? ORDER BY schedule_date`)
    .all(film.character_id, getLocalDateKey(new Date(film.borrowed_at - 24 * HOUR)), getLocalDateKey(new Date(now)));
  const scenes = [];
  let scheduled = false;
  for (const row of rows) {
    let activities;
    try { activities = JSON.parse(row.schedule_json); } catch { continue; }
    if (!Array.isArray(activities)) continue;
    for (const item of activities) {
      if (!item?.activity || item.startTime === '24:00') continue;
      const start = localTime(row.schedule_date, item.startTime);
      let end = localTime(row.schedule_date, item.endTime);
      if (!Number.isFinite(start) || !Number.isFinite(end) || start === end) continue;
      if (end < start) {
        const next = new Date(end);
        end = next.setDate(next.getDate() + 1);
      }
      if (end <= film.borrowed_at) continue;
      scheduled = true;
      if (item.replyDelay === -1 || item.tags?.includes?.('睡眠') || start > now) continue;
      if (end > now && !manual) continue;
      if (shots.length && Math.min(end, now) <= shots.at(-1).taken_at) continue;
      if (shots.some(s => s.starts_at === start || (s.taken_at > start && s.taken_at < end))) continue;
      // 聊天约定只是计划。没确认见面的时段不拿来拍照，避免把等候误记成共同经历。
      if (item.meetupId && !db.prepare(`SELECT 1 FROM chat_meetups
        WHERE id=? AND character_id=? AND status='met' AND arrived_at IS NOT NULL`)
        .get(item.meetupId, film.character_id)) continue;
      scenes.push({ start, end, activity: String(item.activity), location: String(item.location || '') });
    }
  }
  // 立即拍摄优先当前活动，后台恢复时选最近一段已结束的活动。
  const scene = scenes.sort((a, b) => b.start - a.start)[0];
  return { scene, hint: scene ? '' : scheduled ? '等下一段清醒日程，每段只拍一次。' : '还没有可用日程。生成日程后会自动取景。' };
}

function privateChoice(shots) {
  return shots.findLast(shot => successful(shot) && shot.preferred) || shots.find(successful);
}

export function createBorrowedCamera({ db, plan, render, scheduleEnabled = () => true, clock = Date.now }) {
  const byId = id => db.prepare('SELECT * FROM borrowed_camera_films WHERE id=?').get(id)
    || reject('找不到这卷胶片', 404);
  const open = () => db.prepare('SELECT * FROM borrowed_camera_films WHERE sealed_at IS NULL').get();
  const frames = id => db.prepare('SELECT * FROM borrowed_camera_shots WHERE film_id=? ORDER BY frame').all(id);
  const character = id => db.prepare('SELECT * FROM characters WHERE id=?').get(id)
    || reject('找不到这位角色', 404);

  // 归还立即停止取景。已按下的快门允许完成冲印，再一次性封存私选。
  function settle(now, early = false) {
    const film = open();
    if (!film || (!early && !film.returned_at && now < film.due_at)) return;
    const returned = film.returned_at ?? Math.min(now, film.due_at);
    const shots = frames(film.id);
    const sealed = shots.some(pending) ? null : now;
    db.prepare(`UPDATE borrowed_camera_films SET returned_at=?, sealed_at=?, character_pick=? WHERE id=?`)
      .run(returned, sealed, sealed ? privateChoice(shots)?.id ?? null : null, film.id);
  }

  function opportunity(film, shots, now, manual) {
    if (film.returned_at || now >= film.due_at) return { hint: '相机已归还' };
    if (shots.some(pending)) return { hint: '正在冲印，已按下的快门会继续完成。' };
    if (shots.length >= 3) return { hint: '底片已用完，可以提前归还。' };
    if (!scheduleEnabled()) return { hint: '日程已关闭，开启后才能取景。' };
    if (character(film.character_id).schedule_enabled === 0) return { hint: '该角色的日程已关闭，开启后才能取景。' };
    return findScene(db, film, shots, now, manual);
  }

  function view(film, now) {
    const shots = frames(film.id);
    const status = film.revealed_at ? 'revealed'
      : film.sealed_at ? (film.character_pick ? 'blind' : 'empty')
      : film.returned_at ? 'returning' : 'active';
    const choice = status === 'revealed' ? shots.find(s => s.id === film.character_pick) : null;
    const next = status === 'active' ? opportunity(film, shots, now, true) : {};
    // 按白名单构造响应。未揭晓时不发送私选、理由、模型原文或可能暗示偏好的说明。
    return {
      id: film.id, characterId: film.character_id, characterName: film.character_name,
      theme: film.theme, borrowedAt: film.borrowed_at, dueAt: film.due_at,
      returnedAt: film.returned_at, status, canShoot: !!next.scene, hint: next.hint,
      shots: shots.map(s => ({
        id: s.id, frame: s.frame, status: s.status, takenAt: s.taken_at,
        imageUrl: s.image_url, error: s.error,
        ...(choice || status === 'empty' ? { caption: s.caption } : {}),
      })),
      ...(choice ? { characterPick: choice.id, userPick: film.user_pick, reason: choice.reason } : {}),
    };
  }

  function list(before) {
    const now = clock();
    settle(now);
    const page = db.prepare('SELECT * FROM borrowed_camera_films WHERE id < ? ORDER BY id DESC LIMIT 21')
      .all(before ?? Number.MAX_SAFE_INTEGER);
    return { films: page.slice(0, 20).map(f => view(f, now)), more: page.length > 20 };
  }

  function borrow(characterId, theme) {
    const now = clock();
    settle(now);
    if (open()) reject('相机还没归还，请先查看当前胶卷');
    if (!Number.isSafeInteger(characterId) || characterId < 1) reject('请选择角色', 400);
    if (typeof theme !== 'string' || !theme.trim() || theme.length > 80 || /[\r\n]/.test(theme)) {
      reject('请用一句话写下主题，最多 80 字', 400);
    }
    const who = character(characterId);
    const result = db.prepare(`INSERT INTO borrowed_camera_films
      (character_id, character_name, theme, borrowed_at, due_at) VALUES (?,?,?,?,?)`)
      .run(who.id, who.display_name || who.name, theme.trim(), now, now + 24 * HOUR);
    return view(byId(result.lastInsertRowid), now);
  }

  function reserve(film, now, manual) {
    const shots = frames(film.id);
    const { scene, hint } = opportunity(film, shots, now, manual);
    if (!scene) {
      if (manual) reject(hint);
      return;
    }
    // 自动快门分散到一天里，重启后也不连续追拍，更不会倒序补拍旧活动。
    const last = shots.at(-1);
    const taken = Math.min(scene.end, now);
    if (last && !manual && taken - last.taken_at < 4 * HOUR) return;
    db.prepare(`INSERT INTO borrowed_camera_shots
      (film_id,frame,starts_at,ends_at,taken_at,activity,location,status)
      VALUES (?,?,?,?,?,?,?,'queued')`)
      .run(film.id, shots.length + 1, scene.start, scene.end, taken, scene.activity, scene.location);
  }

  function act(id, action, shotId) {
    const now = clock();
    settle(now);
    const film = byId(id);
    if (action === 'shoot') reserve(film, now, true);
    else if (action === 'return') {
      if (!film.returned_at) settle(now, true);
    } else if (action === 'pick') {
      if (!film.sealed_at || !film.character_pick || film.revealed_at) reject('当前胶卷不能选片');
      if (!frames(id).some(s => s.id === shotId && successful(s))) reject('请选择本卷已冲印的照片', 400);
      db.prepare(`UPDATE borrowed_camera_films SET user_pick=?, revealed_at=? WHERE id=? AND revealed_at IS NULL`)
        .run(shotId, now, id);
    } else if (action === 'discuss') {
      if (!film.revealed_at) reject('请先完成盲选');
      db.prepare('UPDATE borrowed_camera_films SET discussed_at=? WHERE id=?').run(now, id);
    } else reject('未知操作', 400);
    return view(byId(id), now);
  }

  // 每格最多提交一次。重启保留排队中的工作；无法确定已提交任务是否扣费时不再重发。
  function recover() {
    db.prepare(`UPDATE borrowed_camera_shots SET status='failed', error='服务重启，拍摄中断'
      WHERE status='rendering'`).run();
    settle(clock());
  }

  const claim = db.transaction(() => {
    const now = clock();
    settle(now);
    const film = open();
    if (!film) return;
    if (!film.returned_at) reserve(film, now, false);
    const shots = frames(film.id);
    const shot = shots.find(s => s.status === 'queued');
    if (!shot) return;
    db.prepare("UPDATE borrowed_camera_shots SET status='rendering' WHERE id=?").run(shot.id);
    const best = privateChoice(shots);
    return {
      film, shot, character: character(film.character_id),
      previous: shots.filter(successful).map(s => ({ ...s, preferred: s.id === best.id })),
    };
  });

  const finish = db.transaction((shot, decision, save, error) => {
    if (!db.prepare("SELECT 1 FROM borrowed_camera_shots WHERE id=? AND status='rendering'").get(shot.id)) return;
    const output = save?.(db);
    db.prepare(`UPDATE borrowed_camera_shots SET status=?, caption=?, preferred=?, reason=?,
      image_url=?, task_id=?, error=? WHERE id=?`).run(
      error ? 'failed' : output ? 'done' : 'blank', decision?.caption ?? null,
      decision?.preferNew ? 1 : 0, decision?.reason ?? null,
      output?.url ?? null, output?.taskId ?? null, error ?? null, shot.id,
    );
    settle(clock());
  });

  let running = false;
  async function tick() {
    if (running) return;
    running = true;
    try {
      const input = claim.immediate();
      if (!input) return;
      const signal = AbortSignal.timeout(15 * 60000);
      const timeout = new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(signal.reason), { once: true });
      });
      let decision;
      try {
        decision = await Promise.race([plan(input, signal), timeout]);
        const save = decision.capture ? await Promise.race([render(decision, signal), timeout]) : null;
        finish(input.shot, decision, save);
      } catch {
        finish(input.shot, null, null, signal.aborted ? '拍摄超时' : decision ? '冲印失败' : '取景失败');
      }
    } finally {
      running = false;
    }
  }

  return { list, borrow, act, recover, tick };
}
