// rawsDesc: user/assistant raw messages, newest first. A round is the newest raw plus the
// user messages sent right before it, so several messages queued while the character was
// away go together with the reply they got.
export function lastRoundStart(rawsDesc) {
  if (!rawsDesc?.length) return null;
  let start = rawsDesc[0].id;
  for (let i = 1; i < rawsDesc.length && rawsDesc[i].role === 'user'; i++) start = rawsDesc[i].id;
  return start;
}
