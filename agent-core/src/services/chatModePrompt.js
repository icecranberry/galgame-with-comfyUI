import { prependToLastUserMessage } from './chatMessageText.js';

const GALGAME_EMOJI_PREFERENCE = `<galgame_emoji_preference>
你很喜欢发表情包，聊天时请更主动地用已有的表情包表达情绪，让对话更生动。
</galgame_emoji_preference>`;

export function getGalgameEmojiPreference({ galgameMode = false, hasEmojis = false } = {}) {
  return galgameMode === true && hasEmojis ? GALGAME_EMOJI_PREFERENCE : '';
}

/** Request-local preference: keep stored dialogue and the stable system prefix intact. */
export function withGalgameEmojiPreference(messages, options) {
  const preference = getGalgameEmojiPreference(options);
  return preference ? prependToLastUserMessage(messages, preference) : messages;
}
