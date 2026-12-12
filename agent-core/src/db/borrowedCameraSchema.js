export function migrateBorrowedCameraSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS borrowed_camera_films (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      character_name TEXT NOT NULL,
      theme TEXT NOT NULL,
      borrowed_at INTEGER NOT NULL,
      due_at INTEGER NOT NULL,
      returned_at INTEGER,
      sealed_at INTEGER,
      character_pick INTEGER,
      user_pick INTEGER,
      revealed_at INTEGER,
      discussed_at INTEGER
    );
    CREATE UNIQUE INDEX IF NOT EXISTS borrowed_camera_one_open
      ON borrowed_camera_films((1)) WHERE sealed_at IS NULL;
    CREATE INDEX IF NOT EXISTS borrowed_camera_revealed
      ON borrowed_camera_films(character_id, revealed_at DESC);

    CREATE TABLE IF NOT EXISTS borrowed_camera_shots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      film_id INTEGER NOT NULL REFERENCES borrowed_camera_films(id) ON DELETE CASCADE,
      frame INTEGER NOT NULL CHECK(frame BETWEEN 1 AND 3),
      starts_at INTEGER NOT NULL,
      ends_at INTEGER NOT NULL,
      taken_at INTEGER NOT NULL,
      activity TEXT NOT NULL,
      location TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('queued','rendering','done','failed','blank')),
      caption TEXT,
      image_url TEXT,
      task_id INTEGER,
      preferred INTEGER,
      reason TEXT,
      error TEXT,
      UNIQUE(film_id, frame),
      UNIQUE(film_id, starts_at)
    );
  `);
}
