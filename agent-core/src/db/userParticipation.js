// Singleton user. Membership, current look and photographs are independent of character schedules.
export function migrateUserParticipation(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_residence (
      singleton INTEGER PRIMARY KEY CHECK(singleton=1),
      room_id INTEGER NOT NULL REFERENCES cohabitation_rooms(id) ON DELETE CASCADE,
      at_home INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS user_stickers (
      id INTEGER PRIMARY KEY AUTOINCREMENT, label TEXT NOT NULL, url TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS user_looks (
      slot TEXT PRIMARY KEY, description TEXT NOT NULL, expires_at TEXT
    );
    CREATE TABLE IF NOT EXISTS photo_subjects (
      url TEXT NOT NULL, subject TEXT NOT NULL,
      PRIMARY KEY(url,subject)
    );
    CREATE INDEX IF NOT EXISTS photo_subject_by_person ON photo_subjects(subject);
  `);
  // The choice belongs to the post even when rendering failed and no URL exists yet.
  if (!db.pragma('table_info(moment_posts)').some(column => column.name === 'user_in_picture')) {
    db.transaction(() => {
      db.exec(`ALTER TABLE moment_posts ADD COLUMN user_in_picture INTEGER NOT NULL DEFAULT 0;
        UPDATE moment_posts SET user_in_picture=1 WHERE EXISTS (
          SELECT 1 FROM json_each(CASE WHEN json_valid(moment_posts.images) THEN moment_posts.images ELSE '[]' END) i
          JOIN photo_subjects p ON p.url=i.value AND p.subject='user'
        )`);
    })();
  }
}

// Only call with actual subjects. Neither the uploader nor the camera operator counts.
export function saveSubjects(db, urls, subjects) {
  const insert = db.prepare('INSERT OR IGNORE INTO photo_subjects(url,subject) VALUES (?,?)');
  for (const url of urls) for (const id of subjects) {
    if (url && (id === 'user' || (Number.isSafeInteger(id) && id > 0))) insert.run(url, String(id));
  }
}

export function setUserLook(db, slot, description, expiresAt = null) {
  db.prepare('INSERT OR REPLACE INTO user_looks(slot, description, expires_at) VALUES (?,?,?)')
    .run(slot, description, expiresAt);
}

export function userLooks(db) {
  return db.prepare("SELECT * FROM user_looks WHERE expires_at IS NULL OR expires_at > datetime('now') ORDER BY rowid").all();
}

// Preserve the descriptive text in raw chat history. Public messages use our own stored URL.
export function resolveUserSticker(db, id, content) {
  if (!Number.isSafeInteger(id) || id < 1) return null;
  const sticker = db.prepare('SELECT label, url FROM user_stickers WHERE id=?').get(id);
  return sticker && content === `[表情包：${sticker.label}]` ? sticker.url : null;
}
