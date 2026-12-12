import { config } from '../config.js';

export function sharingEnabled(character) {
  return !character.moments_disabled && character.schedule_enabled !== 0 &&
    config.features.schedule !== false && (config.features.momentFreq ?? 1) > 0;
}

// 同一约定最多保留一条帖子。失败只允许用户主动重试，已发布后删帖也不重新生成。
export function reserveMeetupPost(db, row, resolution) {
  return db.transaction(() => {
    let id = row.post_id;
    if (!id || !db.prepare(`UPDATE moment_posts SET status='generating',error_message=NULL,created_at=CURRENT_TIMESTAMP
      WHERE id=? AND character_id=? AND status='failed'`).run(id, row.character_id).changes) {
      id = db.prepare(`INSERT INTO moment_posts(character_id,content,prompt,style,resolution,status)
        VALUES (?,'','','日程赴约',?,'generating')`).run(row.character_id, resolution).lastInsertRowid;
    }
    if (!db.prepare(`UPDATE chat_meetups SET post_id=? WHERE id=? AND character_id=?
      AND status='met' AND share_status='generating'`).run(id, row.id, row.character_id).changes) {
      throw new Error('本次分享已失效');
    }
    return id;
  })();
}

export function checkMeetupPost(db, meetupId, postId) {
  const row = db.prepare(`SELECT c.moments_disabled,c.schedule_enabled FROM chat_meetups m
    JOIN characters c ON c.id=m.character_id JOIN moment_posts p ON p.id=m.post_id AND p.character_id=c.id
    WHERE m.id=? AND m.post_id=? AND m.status='met' AND m.share_status='generating' AND p.status='generating'`)
    .get(meetupId, postId);
  if (!row || !sharingEnabled(row)) throw new Error('分享已停止或朋友圈已关闭');
}

export function finishMeetupPost(db, meetupId, postId, text, prompt, images) {
  db.transaction(() => {
    checkMeetupPost(db, meetupId, postId);
    if (!images.length) throw new Error('没有生成合照');
    db.prepare("UPDATE moment_posts SET content=?, prompt=?, images=?, status='done' WHERE id=?")
      .run(text, prompt, JSON.stringify(images), postId);
    db.prepare("UPDATE chat_meetups SET share_status='posted' WHERE id=?").run(meetupId);
  })();
}

// 进程重启时生成器已不在运行。绝不离线补发，保留失败记录供用户选择。
export function recoverMeetupShares(db) {
  db.transaction(() => {
    db.prepare(`UPDATE moment_posts SET status='failed', error_message='生成中断'
      WHERE status='generating' AND id IN (SELECT post_id FROM chat_meetups WHERE share_status IN ('generating','private'))`).run();
    db.prepare("UPDATE chat_meetups SET share_status='failed' WHERE share_status='generating'").run();
  })();
}
