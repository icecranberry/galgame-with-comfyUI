import { filterCode } from './codeBus.js';
import { activeMods } from './runtime.js';

// Literal matches only. One shared budget for all packs in the user's load order.
export function matchChatPrompts(prompts, { channel, text, hour }) {
  const message = String(text || '').toLowerCase();
  const selected = [];
  let remaining = 720, skipped = 0;
  for (const row of prompts) {
    if (row.channel !== channel && row.channel !== 'both') continue;
    if (row.hours && !row.hours.includes(hour)) continue;
    if (row.keys && !row.keys.some(key => message.includes(key.toLowerCase()))) continue;
    const cost = row.text.length + 1;
    if (remaining < cost || selected.length >= 8) { skipped++; continue; }
    selected.push(row);
    remaining -= cost;
  }
  return { selected, skipped };
}

// Keep the original low effort for immediate private/group replies. No extra LLM call.
export function chatModBlock(context) {
  const { selected } = matchChatPrompts(activeMods().prompts, context);
  const prompts = filterCode('chat.prompt', selected.map(row => row.text), context,
    rows => Array.isArray(rows) && rows.length <= 32 && rows.every(row => typeof row === 'string')
      && rows.join('\n').length <= 4096);
  return prompts.length ? '【本轮对话参考】\n' + prompts.join('\n') : '';
}

// Only acknowledge the intact block after the host has applied its token
// budget and narrative presets. Dropping content must leave one-shot work pending.
export function retainedModBlock(messages, block) {
  return block && messages.some(m => typeof m.content === 'string' && m.content.includes(block)) ? block : '';
}
