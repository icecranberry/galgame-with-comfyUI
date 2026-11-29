import { chatStreamStarted, chatStreamEnded } from './chatActivity.js';

const active = new Map();
const recent = new Map();
const REPLAY_MS = 5 * 60_000;
const REPLAY_LIMIT = 64;

const keyOf = (characterId, clientMsgId) => `${characterId}:${clientMsgId}`;
export const getActivePrivateChat = characterId => active.get(Number(characterId));

export function findPrivateChat(characterId, clientMsgId) {
  const id = Number(characterId);
  const current = active.get(id);
  if (current?.clientMsgId === clientMsgId) return current;
  return recent.get(keyOf(id, clientMsgId))?.turn;
}

function forgetReplay(key) {
  clearTimeout(recent.get(key)?.expiry);
  recent.delete(key);
}

export function forgetPrivateChatReplays(characterId) {
  for (const [key, { turn }] of recent) {
    if (turn.characterId === Number(characterId)) forgetReplay(key);
  }
}

export function startPrivateChat(characterId, request, res) {
  const id = Number(characterId);
  const { clientMsgId } = request;
  const key = keyOf(id, clientMsgId);
  const frames = [];
  const listeners = new Set();
  let finished = false;
  let transcriptMessageId = null;
  const heartbeat = setInterval(() => {
    for (const listener of listeners) {
      if (!listener.destroyed && !listener.writableNeedDrain) listener.write(': keepalive\n\n');
    }
  }, 15_000).unref();

  function send(event, data) {
    if (finished) return false;
    const frame = `event: ${event}\nid: ${frames.length + 1}\ndata: ${JSON.stringify(data)}\n\n`;
    frames.push(frame);
    for (const listener of listeners) {
      if (listener.destroyed || listener.writableEnded) listeners.delete(listener);
      else if (listener.writableLength >= 1024 * 1024) {
        listeners.delete(listener);
        listener.destroy();
      } else listener.write(frame);
    }
    return listeners.size > 0;
  }

  const turn = {
    characterId: id,
    clientMsgId,
    snapshot: () => ({ ...request, transcriptMessageId }),
    bindTranscript: messageId => { transcriptMessageId = Number(messageId); },
    send,
    attach(response, after = 0) {
      if (response.destroyed) return;
      response.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'X-Accel-Buffering': 'no',
        'X-Private-Chat-Stream': '1',
      });
      response.setTimeout(0);
      response.flushHeaders();
      for (const frame of frames.slice(after)) response.write(frame);
      if (finished) response.end();
      else {
        listeners.add(response);
        response.once('close', () => listeners.delete(response));
      }
    },
    finish() {
      if (finished) return;
      send('chat_stream_end', {});
      finished = true;
      clearInterval(heartbeat);
      active.delete(id);
      chatStreamEnded();
      for (const listener of listeners) listener.end();
      listeners.clear();
      forgetReplay(key);
      const expiry = setTimeout(forgetReplay, REPLAY_MS, key).unref();
      recent.set(key, { turn, expiry });
      if (recent.size > REPLAY_LIMIT) forgetReplay(recent.keys().next().value);
    },
  };
  chatStreamStarted();
  active.set(id, turn);
  turn.attach(res);
  return turn;
}
