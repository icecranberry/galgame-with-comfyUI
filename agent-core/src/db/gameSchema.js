export function migrateGameSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS installed_games (
      id TEXT PRIMARY KEY, source TEXT NOT NULL CHECK(source IN ('official','github','zip')),
      name TEXT NOT NULL, version TEXT NOT NULL, author TEXT NOT NULL DEFAULT '', repo_url TEXT, zip_fingerprint TEXT,
      install_path TEXT NOT NULL, manifest_json TEXT NOT NULL,
      installed_at INTEGER NOT NULL, updated_at INTEGER NOT NULL,
      installed INTEGER NOT NULL DEFAULT 1, enabled INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS game_sessions (
      session_id TEXT PRIMARY KEY, game_id TEXT NOT NULL REFERENCES installed_games(id) ON DELETE CASCADE,
      title TEXT NOT NULL, state_json TEXT NOT NULL,
      created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, revision INTEGER NOT NULL DEFAULT 1
    );
    CREATE INDEX IF NOT EXISTS idx_game_sessions_game ON game_sessions(game_id, updated_at DESC);
    CREATE TABLE IF NOT EXISTS hca_forge_entries (
      session_id TEXT NOT NULL REFERENCES game_sessions(session_id) ON DELETE CASCADE,
      card_id TEXT NOT NULL, status TEXT NOT NULL, entry_json TEXT NOT NULL,
      PRIMARY KEY(session_id, card_id)
    );
    CREATE INDEX IF NOT EXISTS idx_hca_forge_pending ON hca_forge_entries(session_id, status);
    CREATE TABLE IF NOT EXISTS hca_forge_tray (
      session_id TEXT NOT NULL REFERENCES game_sessions(session_id) ON DELETE CASCADE,
      card_id TEXT NOT NULL, PRIMARY KEY(session_id,card_id)
    );
    CREATE TABLE IF NOT EXISTS parallel_life_talents (
      character_id INTEGER PRIMARY KEY, talents_json TEXT NOT NULL, forged INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS parallel_life_endings (
      session_id TEXT PRIMARY KEY, character_id INTEGER NOT NULL, character_name TEXT NOT NULL, route TEXT NOT NULL,
      rank TEXT NOT NULL, score INTEGER NOT NULL, age INTEGER NOT NULL,
      verdict TEXT NOT NULL, coins INTEGER NOT NULL, finished_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_parallel_life_rank ON parallel_life_endings(character_id, rank);
  `);
  if (!db.prepare('PRAGMA table_info(installed_games)').all().some(column => column.name === 'zip_fingerprint')) {
    db.exec('ALTER TABLE installed_games ADD COLUMN zip_fingerprint TEXT');
  }
}
