<template>
  <!-- 点击整条评论 → 针对它回复（谁发的评论谁来回评） -->
  <div
    class="comment-item"
    role="button"
    tabindex="0"
    :aria-label="`回复 ${authorName} 的评论`"
    @click="$emit('reply', comment)"
    @keydown.enter.prevent="$emit('reply', comment)"
    @keydown.space.prevent="$emit('reply', comment)"
  >
    <!-- 评论人头像：角色取 char_avatar_path，用户取本地用户头像；都缺失时回退首字 -->
    <div class="comment-avatar" :class="{ 'is-user': isUser }" aria-hidden="true">
      <img v-if="avatarPath && !imgFailed" :src="avatarPath" alt="" @error="imgFailed = true" />
      <span v-else>{{ isUser ? '我' : authorName.charAt(0) }}</span>
    </div>

    <div class="comment-body">
      <span class="comment-name">{{ authorName }}</span>
      <template v-if="showReplyTo">
        <span class="comment-reply-to">回复</span>
        <span class="comment-name">{{ replyName }}</span>
      </template>
      <span class="comment-content">：{{ comment.content }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { userAvatar, userNickname } from '../userConfig.js'

const props = defineProps({
  comment: { type: Object, required: true },
  post: { type: Object, required: true },
})

defineEmits(['reply'])

const isUser = computed(() => props.comment.author_type !== 'character')
const authorName = computed(() => (
  isUser.value ? (userNickname.value || '我') : (props.comment.char_display_name || props.post.display_name || '角色')
))
const avatarPath = computed(() => isUser.value ? userAvatar.value : props.comment.char_avatar_path)
const imgFailed = ref(false)
watch(avatarPath, () => { imgFailed.value = false })

// 旧版角色回评可能未记录目标，首轮主动评论则没有回复对象。
const showReplyTo = computed(() => isUser.value
  ? !!(props.comment.reply_to_name || props.comment.reply_to_comment_id)
  : !props.comment.auto_trigger || !!props.comment.reply_to_name
)
const replyName = computed(() => props.comment.reply_to_name || userNickname.value || '我')
</script>

<style scoped>
.comment-item {
  --comment-size: 23px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 5px 0;
  border-radius: var(--radius-sm);
  font-size: var(--fs-md);
  line-height: var(--comment-size);
  color: var(--text-primary);
  cursor: pointer;
  text-align: left;
  user-select: none;
  transition: background-color var(--dur-interaction) var(--ease-standard);
}
@media (hover: hover) and (pointer: fine) {
  .comment-item:hover { background: rgba(var(--accent-rgb), 0.1); }
}
.comment-item:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }

.comment-avatar {
  width: var(--comment-size);
  height: var(--comment-size);
  border-radius: 50%;
  flex-shrink: 0;
  background: var(--bg-secondary);
  display: grid;
  place-items: center;
  overflow: hidden;
  color: var(--moment-accent-ink);
  font-size: var(--fs-sm);
  font-weight: 600;
}
.comment-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.comment-avatar.is-user {
  box-shadow: 0 0 0 1.5px rgba(var(--accent-rgb), 0.35);
}
.comment-body {
  min-width: 0;
  overflow-wrap: anywhere;
}
.comment-name {
  font-weight: 600;
  color: var(--moment-accent-ink);
}
.comment-reply-to {
  margin-inline: 4px;
  font-size: var(--fs-sm);
  color: var(--moment-muted);
}
@media (max-width: 767px) {
  .comment-item { --comment-size: 21px; font-size: var(--fs-base); }
}
</style>
