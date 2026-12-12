export function migrateWardrobeSchema(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS wardrobe_candidates (
    id TEXT PRIMARY KEY, character_key TEXT NOT NULL, scene TEXT NOT NULL,
    name TEXT NOT NULL, appearance TEXT NOT NULL, prompt TEXT NOT NULL,
    seed INTEGER NOT NULL, width INTEGER NOT NULL, height INTEGER NOT NULL,
    source_id TEXT, request_hash TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'running', stage TEXT NOT NULL DEFAULT 'queued',
    progress REAL, image_url TEXT, error TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')), finished_at TEXT
  );
  CREATE INDEX IF NOT EXISTS wardrobe_character_created ON wardrobe_candidates(character_key, created_at DESC);`);
}
