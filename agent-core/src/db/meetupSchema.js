// 只有新聊天约定入表。旧快照中的 editedSource 不能证明双方见过面。
export function migrateMeetupSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS chat_meetups (
      id TEXT PRIMARY KEY,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      target_date TEXT NOT NULL,
      start_at INTEGER NOT NULL,
      end_at INTEGER NOT NULL CHECK(end_at > start_at),
      activity_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'planned' CHECK(status IN
        ('planned','traveling','met','cancelled','rescheduled','missed')),
      arrived_at INTEGER,
      replacement_id TEXT,
      wait_note TEXT,
      travel_note TEXT,
      share_status TEXT NOT NULL DEFAULT 'undecided' CHECK(share_status IN
        ('undecided','private','generating','posted','failed')),
      post_id INTEGER UNIQUE,
      CHECK((status='met') = (arrived_at IS NOT NULL))
    );
    CREATE INDEX IF NOT EXISTS idx_meetup_char_time ON chat_meetups(character_id, end_at);
    CREATE INDEX IF NOT EXISTS idx_meetup_status_time ON chat_meetups(status, end_at);
  `);
}
