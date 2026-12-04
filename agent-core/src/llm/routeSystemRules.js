import { CORE_RULES_CONTENT, THINKING_CHAIN_ZH_CONTENT } from '../builtinRules.js';

// Prompt builders can be shared by several features. Update the built-in rules block
// for the selected connection without rebuilding history, user content or tool calls.
export function applyRouteSystemRules(messages, llm) {
  const index = messages.findIndex(message => message.role === 'system'
    && typeof message.content === 'string' && message.content.includes(CORE_RULES_CONTENT));
  if (index < 0) return messages;

  const original = messages[index].content;
  const end = original.indexOf(CORE_RULES_CONTENT) + CORE_RULES_CONTENT.length;
  const block = '\n' + THINKING_CHAIN_ZH_CONTENT;
  const present = original.startsWith(block, end);
  const enabled = llm.thinkingMode === 'enabled';
  if (present === enabled) return messages;

  const content = enabled
    ? original.slice(0, end) + block + original.slice(end)
    : original.slice(0, end) + original.slice(end + block.length);
  const updated = messages.slice();
  updated[index] = { ...messages[index], content };
  return updated;
}
