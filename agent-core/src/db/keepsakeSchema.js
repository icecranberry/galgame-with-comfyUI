export function migrateKeepsakeSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS keepsakes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      character_id INTEGER NOT NULL REFERENCES characters(id) ON DELETE CASCADE,
      kind TEXT NOT NULL CHECK(kind IN ('drawing','letter','meetup','photo')),
      source_id TEXT NOT NULL,
      title TEXT NOT NULL,
      source_day TEXT NOT NULL,
      detail TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      stroke TEXT,
      inscription TEXT NOT NULL,
      motif TEXT NOT NULL,
      reaction TEXT NOT NULL,
      handwriting TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      due_day TEXT NOT NULL,
      opened_at INTEGER,
      recalled_at INTEGER,
      UNIQUE(character_id, kind, source_id)
    );
    CREATE INDEX IF NOT EXISTS keepsakes_due ON keepsakes(character_id, due_day, id) WHERE opened_at IS NULL;
    CREATE INDEX IF NOT EXISTS keepsakes_latest ON keepsakes(character_id, id DESC);
  `);
}
