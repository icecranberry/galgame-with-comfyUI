// This view is read-only. Opening a star must never reinforce a memory, trigger
// embedding search, mark mail as read or make unshared material visible.
const directory = `
  SELECT 'char_' || id AS cid, display_name AS name, avatar_path AS avatar FROM characters
  UNION ALL
  SELECT 'group_' || id, name, avatar_path FROM group_chats`;
const readableMail = "l.status='completed' AND (l.is_read=1 OR l.direction='user_to_char')";
const iso = field => "strftime('%Y-%m-%dT%H:%M:%fZ'," + field + ")";
const array = value => {
  try { const a = JSON.parse(value); return Array.isArray(a) ? a : []; } catch { return []; }
};

export function memorySky(db) {
  const visible = db.pragma('table_info(messages)').some(col => col.name === 'is_deleted') ? 'AND coalesce(m.is_deleted,0)=0' : '';
  const rawVisible = db.pragma('table_info(raw_messages)').some(col => col.name === 'is_deleted')
    ? 'AND NOT EXISTS (SELECT 1 FROM raw_messages r WHERE r.id=m.raw_id AND r.is_deleted=1)' : '';
  // Keep both raw_id range and message ID lookups indexable for long conversations.
  const userSource = `SELECT 1 FROM messages m WHERE m.conversation_id=f.conversation_id
    AND m.role='user' ${visible} ${rawVisible}`;
  const memories = db.prepare(`WITH directory AS (${directory})
    , recalls AS (
      SELECT j.value AS mid, COUNT(*) AS n, MAX(a.created_at) AS last
      FROM memory_retrieval_audits a,
        json_each(CASE WHEN json_valid(a.memory_ids) THEN a.memory_ids ELSE '[]' END) j
      WHERE a.created_at >= datetime('now','-90 days') GROUP BY j.value
    )
    SELECT 'm'||f.id AS id, f.conversation_id AS cid, f.memory_type AS kind,
      ${iso('f.created_at')} AS at, f.importance, coalesce(r.n,0) AS hits,
      ${iso('r.last')} AS recalled, f.tags,
      CASE WHEN f.source_event_id IS NOT NULL THEN EXISTS(
          SELECT 1 FROM event_history e WHERE e.id=f.source_event_id AND 'char_'||e.character_id=f.conversation_id
            AND json_extract(CASE WHEN json_valid(e.choice_history) THEN e.choice_history ELSE '[]' END,'$[0].withUser')=1)
        WHEN f.source_raw_start_id>0 AND f.source_raw_end_id>=f.source_raw_start_id
        THEN EXISTS(${userSource} AND m.raw_id BETWEEN f.source_raw_start_id AND f.source_raw_end_id)
        ELSE EXISTS(${userSource} AND m.id=f.source_msg_id) END AS withUser,
      substr(coalesce(nullif(f.judgment,''),f.content),1,160) AS title
    FROM memory_fragments f JOIN directory d ON d.cid=f.conversation_id
    LEFT JOIN recalls r ON r.mid=f.memory_id
    WHERE f.status='active' ORDER BY f.id`).all();
  for (const item of memories) item.tags = array(item.tags).filter(t => typeof t === 'string').slice(0,10);
  const letters = db.prepare(`SELECT 'l'||l.id AS id,'char_'||l.character_id AS cid,
      'letter' AS kind, 1 AS withUser, ${iso('l.created_at')} AS at, 3 AS importance,
      coalesce(nullif(l.title,''),'一封信') AS title
    FROM mailbox_letters l JOIN characters c ON c.id=l.character_id WHERE ${readableMail}`).all();
  const items = [...memories, ...letters].filter(row => row.at);
  const known = new Set(items.map(row => row.cid));
  const contacts = new Map(db.prepare(directory).all().map(row => {
    const avatar = typeof row.avatar === 'string' && row.avatar.startsWith('/avatars/') && !row.avatar.includes('..')
      ? row.avatar : picture(row.avatar);
    return [row.cid, { ...row, avatar }];
  }));
  const owners = [...contacts.values()].filter(row => known.has(row.cid));
  const links = db.prepare(`
    SELECT 'char_'||from_character_id AS a,'char_'||to_character_id AS b, 'relation' AS kind,
      ${iso('created_at')} AS at FROM character_relationships WHERE trim(relationship_text)<>''
  `).all().filter(row => known.has(row.a) && known.has(row.b));
  // 与群聊页共用入群顺序。没有私聊记忆的成员也能组成群头像，但不新增主星和连线。
  const memberships = db.prepare(`
    SELECT 'group_'||group_id AS a, 'char_'||character_id AS b, 'member' AS kind,
      ${iso('created_at')} AS at FROM group_members ORDER BY id
  `).all();
  for (const link of memberships) {
    if (!known.has(link.a)) continue;
    const group = contacts.get(link.a), member = contacts.get(link.b);
    if (!group || !member) continue;
    const members = group.members ??= [];
    if (members.length < 4) members.push({ name: member.name, avatar: member.avatar });
    if (known.has(link.b)) links.push(link);
  }
  return { owners, items, links, now: new Date().toISOString() };
}

// Limit images to local, user-facing assets. Never return prompts, raw LLM
// messages, thoughts, deleted fragments, or content from adjacent conversations.
function picture(value) {
  const url = typeof value === 'string' ? value : value?.url;
  return typeof url === 'string' && /^\/images\//.test(url) && !url.includes('..') ? url : null;
}

// A consolidation batch may cover thousands of bubbles. Find literal strings
// inside that exact batch. These are navigational clues, never extra evidence.
function matchingLines(rows, item) {
  const words = new Set(array(item.tags).filter(t => typeof t === 'string' && t.length >= 2).slice(0, 10));
  for (const phrase of item.content.slice(0, 180).split(/[^\p{L}\p{N}]+/u)) {
    for (let i = 0; i + 4 <= phrase.length; i++) words.add(phrase.slice(i, i + 4));
  }
  const matches = [];
  for (const row of rows) {
    const hits = [];
    let score = 0;
    for (const term of words) {
      if (!row.content?.includes(term)) continue;
      score += Math.min(term.length, 12);
      hits.push(term);
    }
    if (!score) continue;
    const match = hits.sort((a, b) => b.length - a.length)[0];
    matches.push({ id: row.id, score, match });
    matches.sort((a, b) => b.score - a.score);
    if (matches.length > 6) matches.pop();
  }
  return matches;
}

export function readStar(db, key, cursor = 0, view = 'all') {
  if (!/^[ml][1-9]\d{0,15}$/.test(key)) return null;
  const id = Number(key.slice(1));
  if (key[0] === 'l') {
    const letter = db.prepare(`SELECT l.title, l.content, l.direction, l.illustration_path AS illustration,
        CASE WHEN l.is_read=1 THEN l.reply_content END AS reply
      FROM mailbox_letters l JOIN characters c ON c.id=l.character_id WHERE l.id=? AND ${readableMail}`).get(id);
    if (!letter) return null;
    return { ...letter, illustration: picture(letter.illustration) };
  }
  const item = db.prepare(`WITH directory AS (${directory})
    SELECT f.conversation_id AS cid,coalesce(nullif(f.judgment,''),f.content) AS content,
      f.tags, f.source_msg_id AS origin, f.source_raw_start_id AS first, f.source_raw_end_id AS last
    FROM memory_fragments f JOIN directory d ON d.cid=f.conversation_id WHERE f.id=? AND f.status='active'`).get(id);
  if (!item) return null;
  const { cid, origin, first, last, content } = item;
  const range = first > 0 && last >= first;
  if (!origin && !range) return {content,messages:[]};
  // Some older installations retain soft-delete flags alongside physical deletes.
  const softDeleted = table => db.pragma('table_info(' + table + ')').some(col => col.name === 'is_deleted');
  const visible = softDeleted('messages') ? 'AND coalesce(m.is_deleted,0)=0' : '';
  const rawVisible = softDeleted('raw_messages')
    ? 'AND NOT EXISTS (SELECT 1 FROM raw_messages r WHERE r.id=m.raw_id AND r.is_deleted=1)' : '';
  const from = `FROM messages m WHERE m.conversation_id=? AND m.role IN ('user','assistant') ${visible} ${rawVisible}
    AND ${range ? 'm.raw_id BETWEEN ? AND ?' : 'm.id=?'}`;
  const args = range ? [cid, first, last] : [cid, origin];
  const total = db.prepare('SELECT count(*) ' + from).pluck().get(...args);
  const fields = `SELECT m.id, m.role, m.speaker, m.content, m.images, ${iso('m.created_at')} AS at `;
  const decode = row => ({ ...row, images: array(row.images).map(picture).filter(Boolean) });
  if (range && view === 'matches' && total > 20) {
    const candidates = db.prepare('SELECT m.id, m.content ' + from + ' ORDER BY m.id').iterate(...args);
    const best = matchingLines(candidates, item);
    if (!best.length) return { content, range, total, view, messages: [] };
    const found = new Map(best.map(m => [m.id, m.match]));
    const rows = db.prepare(fields + from + ' AND m.id IN (SELECT value FROM json_each(?)) ORDER BY m.id')
      .all(...args, JSON.stringify([...found.keys()]));
    return { content, range, total, view, messages: rows.map(row => ({...decode(row), match: found.get(row.id)})) };
  }
  const photos = view === 'photos';
  const filter = photos ? " AND m.images IS NOT NULL AND m.images != '[]'" : '';
  const rows = db.prepare(fields + from + ' AND m.id>?' + filter + ' ORDER BY m.id' + (photos ? '' : ' LIMIT 21'))
    .iterate(...args, cursor);
  const messages = [];
  for (const row of rows) {
    const message = decode(row);
    if (!photos || message.images.length) messages.push(message);
    if (messages.length > 20) break;
  }
  return { content, range, total, view: photos ? 'photos' : 'all', more: messages.length > 20, messages: messages.slice(0, 20) };
}
