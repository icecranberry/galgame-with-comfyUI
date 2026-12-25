import { getLocalDateKey } from '../utils/localDate.js';

// 日程快照会过期，轨迹事实和步骤不能依赖快照外键。
export function migrateLifeTrajectorySchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS life_actors (
      character_id INTEGER PRIMARY KEY REFERENCES characters(id) ON DELETE CASCADE,
      enabled INTEGER NOT NULL DEFAULT 1,
      since_ms INTEGER NOT NULL,
      generation TEXT NOT NULL,
      world_key TEXT NOT NULL DEFAULT '',
      budget_day TEXT,
      calls INTEGER NOT NULL DEFAULT 0,
      planned_day TEXT,
      skip_day TEXT,
      check_ms INTEGER NOT NULL DEFAULT 0,
      lease TEXT,
      lease_until INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS life_due ON life_actors(enabled,check_ms);
    CREATE TABLE IF NOT EXISTS life_tracks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES life_actors(character_id) ON DELETE CASCADE,
      world_key TEXT NOT NULL,
      kind TEXT NOT NULL CHECK(kind IN ('main','minor')),
      topic TEXT NOT NULL,
      state TEXT NOT NULL,
      fact TEXT NOT NULL DEFAULT '',
      intention TEXT NOT NULL DEFAULT '',
      visuals TEXT NOT NULL DEFAULT '[]',
      access TEXT NOT NULL,
      review_day TEXT NOT NULL,
      version INTEGER NOT NULL DEFAULT 1,
      changed_ms INTEGER NOT NULL,
      ended_ms INTEGER
    );
    -- 旧存档可能同时有多条同类轨迹。保留全部记录，由新建时的原子写入检查空位。
    DROP INDEX IF EXISTS life_active_kind;
    CREATE INDEX IF NOT EXISTS life_active_character_kind
      ON life_tracks(character_id,kind) WHERE ended_ms IS NULL;
    CREATE TABLE IF NOT EXISTS life_steps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      track_id INTEGER NOT NULL REFERENCES life_tracks(id) ON DELETE CASCADE,
      character_id INTEGER NOT NULL REFERENCES life_actors(character_id) ON DELETE CASCADE,
      day TEXT NOT NULL,
      start_ms INTEGER NOT NULL,
      end_ms INTEGER NOT NULL,
      original TEXT NOT NULL,
      activity TEXT NOT NULL,
      visuals TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('scheduled','confirmed','settled','invalid')),
      rebound INTEGER NOT NULL DEFAULT 0,
      reason TEXT,
      fact TEXT NOT NULL DEFAULT '',
      effect TEXT,
      share TEXT NOT NULL DEFAULT 'internal',
      settled_ms INTEGER,
      resolution TEXT,
      photo_appearance TEXT,
      photo_pending INTEGER NOT NULL DEFAULT 0,
      UNIQUE(character_id,day)
    );
    CREATE INDEX IF NOT EXISTS life_pending ON life_steps(character_id,status,end_ms);
    CREATE INDEX IF NOT EXISTS life_timeline ON life_steps(start_ms DESC,id DESC);
    CREATE INDEX IF NOT EXISTS life_daily_usage ON life_steps(day,status);
    CREATE INDEX IF NOT EXISTS life_history ON life_steps(track_id,day);
    CREATE TABLE IF NOT EXISTS life_links (
      step_id INTEGER NOT NULL REFERENCES life_steps(id) ON DELETE CASCADE,
      source TEXT NOT NULL,
      source_id INTEGER NOT NULL,
      created_ms INTEGER NOT NULL,
      PRIMARY KEY(step_id,source,source_id)
    );
    CREATE TABLE IF NOT EXISTS life_cycles (
      character_id INTEGER PRIMARY KEY REFERENCES life_actors(character_id) ON DELETE CASCADE,
      cycle_id TEXT NOT NULL,
      first_day TEXT NOT NULL,
      last_day TEXT NOT NULL,
      track_id INTEGER REFERENCES life_tracks(id) ON DELETE CASCADE,
      completed_stage INTEGER NOT NULL DEFAULT 0,
      last_effect TEXT,
      plan_json TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS life_pool (
      id INTEGER PRIMARY KEY CHECK(id=1),
      daily_limit INTEGER NOT NULL DEFAULT 4,
      enabled INTEGER NOT NULL DEFAULT 1,
      photo_limit INTEGER NOT NULL DEFAULT 1,
      day TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      plans INTEGER NOT NULL DEFAULT 0,
      next_plan_ms INTEGER NOT NULL DEFAULT 0
    );
    -- 领取任务和记录尝试在同一个事务内完成，重启不会重拍。
    CREATE TABLE IF NOT EXISTS life_photo_attempts (
      step_id INTEGER PRIMARY KEY,
      day TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS life_photo_day ON life_photo_attempts(day);
  `);
  if (!db.pragma('table_info(life_pool)').some(c => c.name === 'photo_limit')) {
    db.exec('ALTER TABLE life_pool ADD COLUMN photo_limit INTEGER NOT NULL DEFAULT 1');
  }
  // 只为升级后新结算的经历排队，避免首次启动就生成整本旧手账。
  if (!db.pragma('table_info(life_steps)').some(c => c.name === 'photo_pending')) {
    db.exec('ALTER TABLE life_steps ADD COLUMN photo_pending INTEGER NOT NULL DEFAULT 0');
  }
  if (!db.pragma('table_info(life_steps)').some(c => c.name === 'photo_appearance')) {
    db.exec('ALTER TABLE life_steps ADD COLUMN photo_appearance TEXT');
  }
  db.exec('CREATE INDEX IF NOT EXISTS life_photo_pending ON life_steps(end_ms,id) WHERE photo_pending=1');
  if (!db.pragma('table_info(life_steps)').some(c => c.name === 'resolution')) {
    db.exec('ALTER TABLE life_steps ADD COLUMN resolution TEXT');
  }
  // 旧 daily_limit 是转折调用额度，不能沿用为记录条数。一次性保留暂停状态，启用新默认值。
  if (!db.pragma('table_info(life_pool)').some(c => c.name === 'enabled')) {
    db.transaction(() => {
      db.exec('ALTER TABLE life_pool ADD COLUMN enabled INTEGER NOT NULL DEFAULT 1');
      db.prepare('UPDATE life_pool SET enabled=(daily_limit>0),daily_limit=4,photo_limit=1').run();
    })();
  }
  if (!db.prepare('SELECT 1 FROM life_pool WHERE id=1').get()) {
    // 旧版只被指定重排占位的角色没有设置过开关。玩家手动关闭过的角色有 world_key。
    db.prepare("UPDATE life_actors SET enabled=1 WHERE world_key='' AND skip_day IS NOT NULL").run();
    db.prepare('INSERT INTO life_pool(id,day,daily_limit) VALUES(1,?,4)').run(getLocalDateKey());
  }
}
