// A repository is a hint for future manual checks, never a trust grant.
// Match the exact bytes so that undo can recover a known version and a local
// edit with the same id never inherits a repository's update channel.
export function createGithubOrigins(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS mod_github_sources (
    kind TEXT NOT NULL, id TEXT NOT NULL, sha256 TEXT NOT NULL, repo TEXT NOT NULL,
    repo_id INTEGER NOT NULL, commit_sha TEXT NOT NULL, PRIMARY KEY(kind,id,sha256)
  )`);
  const find = db.prepare(`SELECT repo, repo_id AS repoId, commit_sha AS "commit"
    FROM mod_github_sources WHERE kind=? AND id=? AND sha256=?`);
  const save = db.prepare(`INSERT OR REPLACE INTO mod_github_sources
    (kind,id,sha256,repo,repo_id,commit_sha) VALUES(?,?,?,?,?,?)`);

  function get(type, row) {
    if (!row || row.localSource || (type === 'code' && !row.library)) return;
    return find.get(type, row.id, row.sha256);
  }
  function view(mods, extensions) {
    const origins = {};
    for (const [type, rows] of [['content', mods], ['code', extensions]]) {
      for (const row of rows) {
        const source = get(type, row);
        if (source) origins[type + ':' + row.id] = source;
      }
    }
    return origins;
  }
  function record(rows, source) {
    for (const { type, id, sha256, change } of rows) {
      if (change !== 'same') save.run(type, id, sha256, source.repo, source.repoId, source.commit);
    }
  }
  return { get, view, record };
}
