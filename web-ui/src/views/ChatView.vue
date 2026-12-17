<template>
  <div class="chat-view" :class="{ 'hide-private-narration': settings.privateChatNarration !== true }" @pointerdown.capture="onSpeechPointerDown" @pointermove.capture="onSpeechPointerMove" @pointercancel="clearSpeechBubble">
    <div v-if="!chat.activeCharId" class="empty-state">
    </div>

    <template v-else>
      <div v-show="!immersive || galgameEntering" class="chat-standard" :inert="immersive || undefined">
      <!-- 角色自定义聊天背景（未设置时透出全局柔光背景） -->
      <div v-if="chatBgUrl" class="chat-bg" :style="{ backgroundImage: `url(${chatBgUrl})` }"></div>
      <div v-if="chatBgUrl" class="chat-bg-veil"></div>
      <div class="chat-header">
        <linshe-button v-if="isMobile" variant="icon" class="btn-mobile-back" @click="toggleMobileSidebar" title="角色列表">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </linshe-button>
        <div class="chat-header-center">
          <div class="chat-header-title-row">
            <span class="chat-title">{{ chat.activeChar?.display_name }}</span>
            <span v-if="chat.realtimeAffinity" class="header-affinity">
              <svg class="affinity-heart-icon" viewBox="0 0 1024 1024" width="14" height="14" fill="currentColor"><path d="M512.042667 193.237333a255.914667 255.914667 0 0 1 351.658666 9.728 256 256 0 0 1 10.069334 351.402667l-361.813334 362.325333-361.728-362.325333a256 256 0 0 1 361.813334-361.130667z"/></svg>{{ Math.round(chat.realtimeAffinity.affinity) }}
              <span class="affinity-delta-wrap">
                <Transition name="roll">
                  <span :key="chat.affinityKey" class="header-affinity-delta" :class="chat.realtimeAffinity.affinityDelta >= 0 ? 'delta-up' : 'delta-down'">
                    {{ chat.realtimeAffinity.affinityDelta >= 0 ? '+' : '' }}{{ Number(chat.realtimeAffinity.affinityDelta).toFixed(1) }}
                  </span>
                </Transition>
              </span>
            </span>
          </div>
          <div class="chat-header-schedule" v-if="currentScheduleText">{{ currentScheduleText }}</div>
        </div>
        <div class="chat-header-right">
          <KeepsakeEntry v-if="chat.activeChar" :key="chat.activeChar.id" :character="chat.activeChar" @draft="addKeepsakeDraft" />
          <linshe-button class="chat-standing-desktop" variant="ghost" size="sm" title="在独立窗口展示立绘，随当前聊天同步角色与表情" @click="openStandingDisplayPage">
            <svg class="chat-standing-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="15" rx="3" /><path d="M8 22h8M12 18v4" /><circle cx="12" cy="8" r="2" /><path d="M8 15a4 4 0 0 1 8 0" /></svg>
            <span>同步立绘展示</span><span aria-hidden="true">↗</span>
          </linshe-button>
          <div
            class="affinity-reason-wrap"
            role="button"
            tabindex="0"
            title="对你的印象"
            aria-label="查看对你的印象"
            aria-haspopup="dialog"
            @click="openImpression"
            @keydown.enter.prevent="openImpression"
            @keydown.space.prevent="openImpression"
          >
            <Transition name="roll">
              <span v-if="chat.realtimeAffinity?.lastReason" :key="chat.affinityKey" class="header-reason">
                💬"{{ chat.realtimeAffinity.lastReason }}"
              </span>
            </Transition>
          </div>
          <div class="btn-header-settings" title="角色设置" @click="openSettings">
            <gear-icon :size="16" />
          </div>
        </div>
        <ChatModeSwitch :active="!immersive" :busy="preparingGalgame" @switch="enterGalgame" />
      </div>
      <MeetupStrip :character-id="chat.activeCharId" :character-name="chat.activeChar?.display_name" />

      <!--
        正常 column 布局：最旧消息在顶部，最新消息在底部
        新消息到达时 JS 平滑滚底，与列表高度变化同步
      -->
      <div ref="msgList" class="message-list" @scroll="onScroll(); clearSpeechBubble()"
        @wheel.passive="interruptImageScroll" @touchstart.passive="interruptImageScroll"
        @pointerdown="interruptImageScroll" @keydown="onScrollKeydown">
        <!-- 加载指示器置于列表顶部 → 用户上滚到顶部时自动展开更早消息 -->
        <div v-if="chat.hasMoreOlder" class="load-older load-older-hint">↑ 向上滚动加载更多</div>

        <div ref="msgListInner" class="msg-list-inner">
          <template v-for="item in flatItems" :key="item.id">
            <!-- 时间分隔符 -->
            <div v-if="item.type === 'divider'" class="time-divider">{{ item.label }}</div>

            <!-- Event share card (奇遇分享卡片) -->
            <div v-else-if="item.msg.type === 'event_card'" class="message assistant" :class="{ 'msg-hide-avatar': item.hideAvatar }">
              <div class="msg-avatar clickable" title="角色设置" @click="openSettings()">
                <img v-if="chat.activeChar?.avatar_path" :src="chat.activeChar.avatar_path" class="avatar-img" alt="" />
                <span v-else class="avatar-fallback">{{ chat.activeChar?.display_name?.charAt(0) }}</span>
                <SleepZzz v-if="isCharSleeping" />
              </div>
              <EventShareCard
                :msg="item.msg"
                @open-detail="onOpenEventDetail"
              />
            </div>

            <div v-else-if="item.msg.type === 'gift_notice'" class="gift-notice-row" :class="{ 'msg-unsent': isGiftFailed(item.msg) }">
              <span class="gift-notice">
                <svg class="gift-notice-icon" viewBox="0 0 1138 1024" width="13" height="12" fill="currentColor" aria-hidden="true"><path d="M57.24 626.03h397.97V1024H57.24zM683.27 626.03h397.97V1024H683.27zM0 284.39h455.21v284.4H0zM1137.58 284.39v284.4H683.27v-284.4zM512.45 284.39h113.58V1024H512.45zM683.27 228.06H455.21V57.24h228.06zM1024 228.06H739.6L851.37 0H1024zM398.88 228.06H114.48V0h169.92z" /></svg>
                你送给{{ chat.activeChar?.display_name }}{{ giftNames[item.msg.giftType]?.measure }}<b :class="['gift-notice-name', `is-${item.msg.giftType}`]">{{ giftNames[item.msg.giftType]?.name }}</b>
              </span>
              <Transition name="gift-caption" mode="out-in">
                <linshe-button v-if="isGiftInlineCaption(item.msg) && giftFailure" key="failed" variant="link" tone="danger" size="sm" class="gift-retry" :title="giftFailureCopy.hint" :aria-label="`${giftFailureCopy.hint}${giftFailureCopy.action}`" @click="retryGift">
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
                  {{ giftFailureCopy.label }}，{{ giftFailureCopy.action }}
                </linshe-button>
                <span v-else-if="isGiftInlineCaption(item.msg) && giftRetrying" key="retrying" class="gift-caption-muted">正在重试…</span>
              </Transition>
            </div>

            <!-- 深度思考块（可折叠） -->

            <!-- Text bubble (user or assistant) -->
            <div v-else-if="item.msg.type !== 'image_gen'" class="message" :class="[item.msg.role, { 'msg-hide-avatar': item.hideAvatar, 'narration-row': item.msg.speaker === 'narrator', 'msg-unsent': isGiftFailed(item.msg) }]">
              <div class="msg-avatar" :class="{ 'clickable': item.msg.role === 'assistant' }" :title="item.msg.role === 'assistant' ? '角色设置' : ''" @click="item.msg.role === 'assistant' && openSettings()">
                <img v-if="msgAvatarSrc(item.msg.role)" :src="msgAvatarSrc(item.msg.role)" class="avatar-img" loading="lazy" decoding="async" alt="" />
                <span v-else class="avatar-fallback">{{ item.msg.role === 'user' ? '我' : chat.activeChar?.display_name?.charAt(0) }}</span>
                <SleepZzz v-if="isCharSleeping && item.msg.role === 'assistant'" />
              </div>
              <!-- 等待态：Agent消息内容为空时显示打字动画，不套气泡 -->
              <svg v-if="item.piece.kind === 'text' && item.msg.role === 'assistant' && !item.msg.content && (item.msg.giftPending || (chat.streaming && (chat.showTypingDots || item.msg.waitingForDialogue)))"
                class="typing-dots" viewBox="0 0 72 10" width="72" height="10"
                style="align-self:center"
              >
                <circle cx="4" cy="5" r="3" class="dot dot-0" />
                <circle cx="16" cy="5" r="3" class="dot dot-1" />
                <circle cx="28" cy="5" r="3" class="dot dot-2" />
                <circle cx="40" cy="5" r="3" class="dot dot-3" />
                <circle cx="52" cy="5" r="3" class="dot dot-4" />
                <circle cx="64" cy="5" r="3" class="dot dot-5" />
              </svg>
              <div v-else-if="item.piece.kind === 'text' && item.msg.speaker === 'narrator'" class="chat-narration">
                {{ item.msg.content }}
              </div>
              <!-- 表情包：独立 100×100 气泡，不再并入文本气泡 -->
              <div v-else-if="item.piece.kind === 'sticker'" v-context-menu="{ menu: messageMenu, context: messageMenuContext(item.msg) }" class="msg-bubble msg-sticker-bubble">
                <img
                  :src="item.msg.sticker_images[item.piece.index]?.url || item.msg.sticker_images[item.piece.index]"
                  class="msg-sticker-img"
                  loading="lazy"
                />
              </div>
              <div
                v-else-if="item.msg.content" v-context-menu="{ menu: messageMenu, context: messageMenuContext(item.msg) }" class="msg-bubble"
                :class="{ 'has-speech': speechEnabled && item.msg.role === 'assistant' && item.msg.speech_message_id, 'speech-revealed': touchedSpeechBubble === item.id }"
                @pointerup="revealSpeechBubble($event, item.id)"
              >
                <div class="msg-text" v-html="renderContent(item.msg.content)"></div>
                <SpeechButton
                  v-if="item.msg.role === 'assistant' && item.msg.speech_message_id"
                  :auto-token="item.msg.speech_auto_token"
                  :notify-errors="immersive"
                  :key="`${chat.activeCharId}-${item.msg.speech_message_id}`" :character-id="chat.activeCharId" :character-name="chat.activeChar?.display_name" :message-id="item.msg.speech_message_id" :touch-target="isMobile"
                />
              </div>
            </div>

            <!-- Image generation bubble -->
            <div v-else class="message assistant" :class="{ 'msg-hide-avatar': item.hideAvatar }">
              <div class="msg-avatar clickable" title="角色设置" @click="openSettings()">
                <img v-if="chat.activeChar?.avatar_path" :src="chat.activeChar.avatar_path" class="avatar-img" alt="" />
                <span v-else class="avatar-fallback">{{ chat.activeChar?.display_name?.charAt(0) }}</span>
                <SleepZzz v-if="isCharSleeping" />
              </div>
              <ImageGenBubble
                :msg="item.msg"
                :emit-loaded-when-initially-done="!!item.msg.liveImage"
                retryable
                @retry="chat.retryImage(item.msg)"
                @preview="onChatImagePreview($event)"
                @loaded="onChatImageLoaded(item.msg)"
              />
            </div>
            <Transition name="gift-caption" mode="out-in">
              <div v-if="replyVersionAnchors.has(item.id)" key="versions" class="reply-versions" :class="{ 'is-revealed': touchedSpeechBubble === item.id, 'is-mine': item.msg?.role === 'user' }">
                <linshe-button variant="link" tone="muted" size="sm" aria-label="上一个版本" :disabled="chat.streaming || !canStepReplyVersion(replyVersionAnchors.get(item.id), -1)" @click="stepReplyVersion(replyVersionAnchors.get(item.id), -1)">‹</linshe-button>
                <span>{{ replyVersionLabel(replyVersionAnchors.get(item.id)) }}</span>
                <linshe-button variant="link" tone="muted" size="sm" aria-label="下一个版本" :disabled="chat.streaming || !canStepReplyVersion(replyVersionAnchors.get(item.id), 1)" @click="stepReplyVersion(replyVersionAnchors.get(item.id), 1)">›</linshe-button>
              </div>
              <div v-else-if="item.id === giftCaptionItemId && giftFailure" key="failed" class="gift-caption">
                <linshe-button variant="link" tone="danger" size="sm" class="gift-retry" :title="giftFailureCopy.hint" :aria-label="`${giftFailureCopy.hint}${giftFailureCopy.action}`" @click="retryGift">
                  <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
                  {{ giftFailureCopy.label }}，{{ giftFailureCopy.action }}
                </linshe-button>
              </div>
              <div v-else-if="item.id === giftCaptionItemId && giftRetrying" key="retrying" class="gift-caption gift-caption-muted">正在重试…</div>
            </Transition>
          </template>
        </div>
      </div>

      <!-- @memory 回想状态条（Memory v3 阶段二）：角色主动检索记忆期间轻量提示，完成后收起 -->
      <Transition name="guesses-fade">
        <div v-if="chat.memoryRecalling" class="recall-status" role="status">
          <svg class="recall-status-spinner cel-spin" viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8" stroke="var(--accent)" stroke-opacity="0.25" stroke-width="2.5" />
            <path d="M18 10a8 8 0 0 0-8-8" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" />
          </svg>
          <span>回想着过去的记忆…</span>
        </div>
      </Transition>

      <!-- 回复候选词：v-if 控制 DOM 存在 + 仅 opacity 动画，避免移动端与滚动竞争 compositor -->
      <Transition name="guesses-fade">
        <div v-if="chat.guesses" class="guesses-row">
          <span class="guess-prefix">🔮</span>
          <div
            v-for="(text, key) in (chat.guesses || {})"
            :key="key"
            role="button"
            tabindex="0"
            class="guess-pill"
            @keydown.enter.prevent="pickGuess(text)"
            @keydown.space.prevent="pickGuess(text)"
            @click="pickGuess(text)"
          >{{ text }}</div>
        </div>
      </Transition>

      <ChatRetryNotice />
      <div class="input-area">
        <div class="force-img-wrap">
          <div
            role="button"
            tabindex="0"
            class="force-img-toggle"
            :class="{ active: imageGenMode === 'force', off: imageGenMode === 'off' }"
            :title="imageGenModeLabel"
            @keydown.enter.prevent="cycleImageGenMode"
            @keydown.space.prevent="cycleImageGenMode"
            @click="cycleImageGenMode"
          >
            <span class="force-img-icon">{{ imageGenModeIcon }}</span>
          </div>
          <span v-if="forceTipVisible" class="force-img-tip" :class="{ 'is-mobile': isMobile }">{{ imageGenModeLabel }}</span>
        </div>
        <textarea ref="inputEl" v-model="inputText" class="chat-input"
          placeholder="输入消息..." rows="1"
          @keydown.enter.exact.prevent="send"
          @keydown.enter.shift.exact="inputText += '\n'"
          @focus="inputFocused = true"
          @blur="inputFocused = false"
        ></textarea>
        <div v-if="isCharSleeping" role="button" tabindex="0" class="gift-btn wake-btn" :class="{ 'wake-shaking': wakeShaking }" @keydown.enter.prevent="onWakeChar" @keydown.space.prevent="onWakeChar" @click="onWakeChar" title="叫醒角色">
          <svg class="gift-btn-icon" viewBox="0 0 24 24" width="20" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </div>
        <div v-else v-show="!(isMobile && inputFocused)" role="button" tabindex="0" class="gift-btn" :class="{ 'is-disabled': giftSending }" :aria-disabled="giftSending" @keydown.enter.prevent="openGiftPanel" @keydown.space.prevent="openGiftPanel" @click="openGiftPanel" :title="giftSending ? '礼物送出中…' : '送礼物'">
          <svg class="gift-btn-icon" viewBox="0 0 1138 1024" width="20" height="18" fill="#fff"><path d="M57.242236 626.030169l397.969831 0 0 397.969831-397.969831 0 0-397.969831zM683.272405 626.030169l397.969831 0 0 397.969831-397.969831 0 0-397.969831zM0 284.393966l455.212067 0 0 284.393966-455.212067 0 0-284.393966zM1137.575865 284.393966l0 284.393966-454.303461 0 0-284.393966 454.303461 0zM512.454303 284.393966l113.575865 0 0 739.606034-113.575865 0 0-739.606034zM683.272405 228.060337l-228.060337 0 0-170.818101 228.060337 0 0 170.818101zM1024 228.060337l-284.393966 0 111.758651-228.060337 172.635315 0 0 228.060337zM398.878438 228.060337l-284.393966 0 0-228.060337 169.909494 0z"/></svg>
        </div>
        <!-- 撤回气泡：长按发送按钮浮现 -->
        <Transition name="undo-bubble">
          <div v-if="showUndoBubble" role="button" tabindex="0" class="undo-bubble-btn" @keydown.enter.prevent="undoLastRound" @keydown.space.prevent="undoLastRound" @click.stop="undoLastRound">
            ↩ 撤回上一轮对话
          </div>
        </Transition>
        <div role="button" tabindex="0" class="send-btn" :class="{ 'is-disabled': sendDisabled }" :aria-disabled="sendDisabled"
          @keydown.enter.prevent="onSendClick"
          @keydown.space.prevent="onSendClick"
          @click="onSendClick"
          :title="chat.streaming ? '发送中...' : (showUndoBubble ? '' : '发送（长按可撤回）')"
          @mousedown="onSendPressStart"
          @mouseup="onSendPressEnd"
          @mouseleave="onSendPressEnd"
          @touchstart="onSendPressStart"
          @touchend="onSendPressEnd"
          @touchcancel="onSendPressEnd"
        >
          <svg v-if="!chat.streaming" class="send-icon" viewBox="0 0 1024 1024" fill="#fff">
            <path d="M659.655431 521.588015q23.970037-6.71161 46.022472-13.423221 19.17603-5.752809 39.310861-11.505618t33.558052-10.546816l-13.423221 50.816479q-5.752809 21.093633-10.546816 31.640449-9.588015 25.88764-22.531835 47.940075t-24.449438 38.35206q-13.423221 19.17603-27.805243 35.475655l-117.932584 35.475655 96.838951 17.258427q-19.17603 16.299625-41.228464 33.558052-19.17603 14.382022-43.625468 30.202247t-51.29588 29.243446-59.925094 13.902622-62.801498-4.314607q-34.516854-4.794007-69.033708-16.299625 10.546816-16.299625 23.011236-36.434457 10.546816-17.258427 25.40824-40.749064t31.161049-52.254682q46.022472-77.662921 89.168539-152.449438t77.662921-135.191011q39.310861-69.992509 75.745318-132.314607-45.06367 51.775281-94.921348 116.014981-43.146067 54.651685-95.88015 129.917603t-107.385768 164.434457q-11.505618 18.217228-25.88764 42.187266t-30.202247 50.816479-32.599251 55.131086-33.078652 55.131086q-38.35206 62.322097-78.621723 130.397004 0.958801-20.134831 7.670412-51.775281 5.752809-26.846442 19.17603-67.116105t38.35206-94.921348q16.299625-34.516854 24.928839-53.692884t13.423221-29.722846q4.794007-11.505618 7.670412-15.340824-4.794007-5.752809-1.917603-23.011236 1.917603-15.340824 11.026217-44.58427t31.161049-81.977528q22.052434-53.692884 58.007491-115.535581t81.018727-122.726592 97.797753-117.932584 107.865169-101.153558 110.262172-72.389513 106.906367-32.11985q0.958801 33.558052-6.71161 88.689139t-19.17603 117.932584-25.88764 127.520599-27.805243 117.453184z"/>
          </svg>
          <svg v-else class="send-icon sending" viewBox="0 0 20 20" fill="none">
            <circle cx="6" cy="10" r="1.5" fill="#fff" opacity="0.4"/><circle cx="10" cy="10" r="1.5" fill="#fff" opacity="0.65"/><circle cx="14" cy="10" r="1.5" fill="#fff" opacity="0.9"/>
          </svg>
        </div>
      </div>
      <GiftPanel
        v-if="showGiftPanel"
        :character-id="chat.activeCharId"
        :character-name="chat.activeChar?.display_name || ''"
        :is-oath="chat.activeChar?.is_oath || 0"
        :affinity="chat.activeChar?.affinity ?? 50"
        @close="showGiftPanel = false"
        @send="onGiftSend"
      />
      </div>
    </template>

    <Transition name="chat-mode" @after-enter="galgameEntering = false" @enter-cancelled="galgameEntering = false">
      <GalgameDialogue v-if="galgameVisited && chat.activeChar" v-show="immersive" :active="immersive" :character="chat.activeChar" v-model:draft="inputText" :image-mode="imageGenMode" :sleeping="isCharSleeping" :wake-busy="wakeBusy" @wake="onWakeChar" @exit="chatMode = 'chat'" @open-standing="openStandingDisplayPage" />
    </Transition>

    <ImageLightbox
      :visible="!!previewImage"
      :imgs="previewImage"
      @hide="previewImage = null"
      @regenerated="onChatImageRegenerated"
      @upscaled="onChatImageRegenerated"
      @deleted="onChatImageDeleted"
    />

    <!-- 角色设置面板（点击 ⚙️ 弹出） -->
    <Transition name="panel-slide">
      <div v-if="showSettings" class="settings-overlay" @click.self="closeSettings">
        <div class="settings-panel">
        <div class="sph">
          <span>关于{{ chat.activeChar?.display_name }}</span>
        </div>

        <!-- 头像设置 -->
        <div class="sp-section">
          <label class="sp-label">头像</label>
          <div class="avatar-row">
            <div
              class="avatar-preview clickable"
              :style="chat.activeChar?.avatar_path ? {} : { background: 'var(--accent)' }"
              @click="openAvatarPicker"
            >
              <img v-if="chat.activeChar?.avatar_path" :src="chat.activeChar.avatar_path" class="avatar-img" alt="" />
              <span v-else>{{ chat.activeChar?.display_name?.charAt(0) }}</span>
            </div>
            <div>
              <div role="button" tabindex="0" class="sp-btn-small" @click="openAvatarPicker" @keydown.enter.prevent="openAvatarPicker" @keydown.space.prevent="openAvatarPicker">更换头像</div>
              <div v-if="chat.activeChar?.avatar_path" role="button" tabindex="0" class="sp-btn-small sp-btn-subtle" @click="removeAvatar" @keydown.enter.prevent="removeAvatar" @keydown.space.prevent="removeAvatar">移除</div>
            </div>
          </div>
        </div>

        <!-- 聊天背景设置 -->
        <div class="sp-section">
          <label class="sp-label">聊天背景</label>
          <ChatBgPanel :character="chat.activeChar" @updated="onChatBgUpdated" />
        </div>

        <div class="sp-divider"></div>

        <div role="button" tabindex="0" class="sp-btn" @click="openStandingDisplayPage" @keydown.enter.prevent="openStandingDisplayPage" @keydown.space.prevent="openStandingDisplayPage">
          <svg class="sp-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="15" rx="3" /><path d="M8 22h8M12 18v4" /><circle cx="12" cy="8" r="2" /><path d="M8 15a4 4 0 0 1 8 0" /></svg>
          同步立绘展示
        </div>

        <!-- 编辑人格 → 二级弹窗 -->
        <div role="button" tabindex="0" class="sp-btn" @click="openCharEditor" @keydown.enter.prevent="openCharEditor" @keydown.space.prevent="openCharEditor">
          <svg class="sp-btn-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M892.691692 30.72l77.981539 77.981538a73.491692 73.491692 0 0 1 0 103.975385l-584.861539 584.861539-228.036923 46.08 46.08-228.036924L788.716308 30.72a73.491692 73.491692 0 0 1 103.975384 0z m25.993846 129.969231l-77.981538-77.981539-569.186462 569.186462-19.692307 97.673846 97.673846-19.692308 569.186461-569.186461z" fill="currentColor"/><path d="M652.366769 167.699692l180.854154 182.035693 55.689846-55.689847-180.854154-182.114461zM73.491692 953.344h888.595693v-78.769231H73.570462z" fill="currentColor"/></svg>
          查看详细信息
        </div>

        <!-- 查看角色对用户的印象 -->
        <div role="button" tabindex="0" class="sp-btn" @click="openImpression" @keydown.enter.prevent="openImpression" @keydown.space.prevent="openImpression">
          <svg class="sp-btn-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M607.839811 895.957102H214.69447A86.82497 86.82497 0 0 1 127.880338 809.070721V214.784781A86.839419 86.839419 0 0 1 214.69447 127.880338h594.28594a86.33729 86.33729 0 0 1 61.436749 25.456857c16.400473 16.400473 25.362934 38.208767 25.373771 61.411462L894.439878 607.821749v0.10476a32.031496 32.031496 0 0 0 64.059379 0.101149L959.825022 214.889542v-0.104761A150.775976 150.775976 0 0 0 808.98041 63.940169H214.69447A150.638703 150.638703 0 0 0 63.940169 214.784781v594.28594a150.638703 150.638703 0 0 0 150.757914 150.82655h393.141728a31.970084 31.970084 0 0 0 0-63.940169z" fill="currentColor"/><path d="M950.544667 905.331381l-122.071536-122.071536a192.217875 192.217875 0 1 0-45.213286 45.213286l122.071536 122.071536a31.970084 31.970084 0 0 1 45.213286-45.213286z m-278.547941-105.302594a128.028448 128.028448 0 1 1 90.531332-37.497116 127.193975 127.193975 0 0 1-90.527719 37.497116zM768.004516 352.212795c17.653989 0 31.966472-14.402794 31.970084-32.056783s-14.308871-32.074845-31.966472-32.078457L256.002709 287.911382a32.020659 32.020659 0 0 0-31.970084 32.024271c0 17.657601 14.308871 32.092907 31.966472 32.092908L768.004516 352.212795zM448.000226 544.033302a31.96286 31.96286 0 1 0 0-63.940169h-192.001129a31.937573 31.937573 0 1 0 0 63.878758l192.001129 0.061411zM256.017159 671.91364a31.959247 31.959247 0 1 0 0 63.922107l127.999549 0.018062a31.941185 31.941185 0 1 0 0-63.878757z" fill="currentColor"/></svg>
          对你的印象
        </div>

        <div class="sp-divider sp-divider-strong"></div>

        <!-- 清空聊天记录 -->
        <div role="button" tabindex="0" class="sp-btn sp-btn-danger" :class="{ 'is-disabled': clearing }" :aria-disabled="clearing" @click="!clearing && clearChatHistory()" @keydown.enter.prevent="!clearing && clearChatHistory()" @keydown.space.prevent="!clearing && clearChatHistory()">
          <svg class="sp-btn-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M687.6 96.4H336.4v91.2h351.1V96.4zM636.7 398v405.5h-73.9V398h73.9z m-175.5 0v405.5h-73.9V398h73.9z m332.1-119.2H230.7l27.9 648.8h506.7l28-648.8zM696.8 5.1c40.4 0 73.3 35.6 73.9 79.8v102.7h147.8c20.2 0 36.6 17.8 37 39.9v41.2c0 5.5-4 10-9 10.1h-70.1L848 941.6c-1.8 42.9-33.7 76.6-72.6 77.3H249.8c-39 0-71.3-33.4-73.7-76l-0.1-1.3-28.5-662.7H77.7c-5 0-9.1-4.4-9.2-9.8v-40.9c0-22.2 16.2-40.2 36.3-40.5h148.4V86.2c0-44.3 32.5-80.4 72.7-81.1h370.9z" fill="currentColor"/></svg>
          {{ clearing ? '清空中...' : '清空记忆' }}
        </div>

        <!-- 撤回一轮对话 -->
        <div role="button" tabindex="0" class="sp-btn sp-btn-danger" :class="{ 'is-disabled': !chat.messages.length || chat.streaming }" :aria-disabled="!chat.messages.length || chat.streaming" @click="onUndoRound" @keydown.enter.prevent="onUndoRound" @keydown.space.prevent="onUndoRound">
          <svg class="sp-btn-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M320 192h512v64H320zM320 448h512v64H320zM320 704h384v64H320zM160 256a32 32 0 1 0 0-64 32 32 0 0 0 0 64zM160 512a32 32 0 1 0 0-64 32 32 0 0 0 0 64zM160 768a32 32 0 1 0 0-64 32 32 0 0 0 0 64z" fill="currentColor"/></svg>
          撤回一轮对话
        </div>

        <div class="sp-divider"></div>

        <!-- 删除角色 -->
        <div role="button" tabindex="0" class="sp-btn sp-btn-danger" :class="{ 'is-disabled': deleting || chat.activeChar?.name === 'default' }" :aria-disabled="deleting || chat.activeChar?.name === 'default'"
          :title="chat.activeChar?.name === 'default' ? '不能删除默认Agent' : ''" @click="deleteChar" @keydown.enter.prevent="deleteChar" @keydown.space.prevent="deleteChar">
          <svg class="sp-btn-icon" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path d="M512 179.2l390.4 627.2H128l384-627.2m0-64c-19.2 0-44.8 12.8-51.2 32l-390.4 627.2c-25.6 44.8 6.4 96 51.2 96H896c51.2 0 83.2-57.6 51.2-96l-384-627.2c-6.4-19.2-32-32-51.2-32z" fill="currentColor"/><path d="M512 640c-19.2 0-32-12.8-32-32v-192c0-19.2 12.8-32 32-32s32 12.8 32 32v192c0 19.2-12.8 32-32 32z" fill="currentColor"/><path d="M512 723.2m-32 0a32 32 0 1 0 64 0 32 32 0 1 0-64 0Z" fill="currentColor"/></svg>
          {{ deleting ? '删除中...' : '删除' + chat.activeChar?.display_name }}
        </div>
      </div>
    </div>
    </Transition>

    <!-- 角色详细信息编辑弹窗（酒馆同款） -->
    <CharacterDetailModal
      ref="detailModalRef"
      :visible="showEditor"
      :character="chat.activeChar"
      @close="closeCharEditor"
      @saved="onCharSaved"
      @deleted="onCharDeleted"
      @lora-saved="onCharSaved"
      @open-avatar-editor="onOpenAvatarEditor"
      @remove-avatar="removeAvatar"
      @open-relation-graph="onOpenRelationGraph"
    />

    <!-- 角色关系图（详情弹窗入口） -->
    <RelationshipGraph
      v-if="chat.activeChar"
      :visible="showRelationGraph"
      :center-character="chat.activeChar"
      :all-characters="chat.characters"
      @close="showRelationGraph = false"
    />

    <!-- 角色对用户的印象弹窗 -->
    <linshe-modal :visible="showImpression" :title="`${chat.activeChar?.display_name || ''} 对你的印象`" wide @close="showImpression = false" panel-class="impression-modal" body-class="modal-workspace-body">
      <template #title>
        <div class="modal-heading-content">
          <span class="impression-title" :title="`${chat.activeChar?.display_name || ''} 对你的印象`">{{ chat.activeChar?.display_name }} 对你的印象</span>
          <div class="impression-header-actions">
            <linshe-button variant="ghost" size="sm" @click="openStandingDisplayPage">同步立绘展示 ↗</linshe-button>

          </div>
        </div>
      </template>

        <div class="impression-body">
          <!-- 加载中 -->
          <div v-if="impressionLoading" class="impression-status">
            <div class="impression-loading-spinner"></div>
            <span>正在读取对你的印象...</span>
          </div>
          <!-- 错误 -->
          <div v-else-if="impressionError" class="impression-status impression-error-state">
            <span class="impression-error-icon">⚠️</span>
            <span>加载失败: {{ impressionError }}</span>
          </div>
          <!-- 画像列表 + 情绪状态（双栏） -->
          <div v-else class="impression-content">
            <div class="impression-left">
            <div v-for="key in groupKeys" :key="key">
              <div class="impression-group">
                <div class="impression-group-header">
                  <span class="impression-group-badge" :style="{ background: typeColor[key] }">
                    {{ typeIcon[key] }}
                  </span>
                  <span class="impression-group-title">{{ typeLabel[key] }}</span>
                  <span class="impression-group-count">{{ impressionGrouped[key]?.length || 0 }}</span>
                  <div class="impression-add-btn" role="button" tabindex="0" :style="{ color: typeColor[key] }" title="添加" @keydown.enter.prevent="startAdd(key)" @keydown.space.prevent="startAdd(key)" @click="startAdd(key)">+</div>
                </div>

                <!-- 添加模式（该组为空或用户点击 + 后） -->
                <div v-if="addingKey === key" class="impression-card-list">
                  <div class="impression-card impression-card-editing" :style="{ '--tint': typeColor[key] }">
                    <textarea
                      v-model="addingContent"
                      class="impression-edit-textarea"
                      :style="{ borderColor: typeColor[key] }"
                      rows="2"
                      placeholder="输入新的特征描述..."
                      @keydown.esc="cancelAdd"
                      @keydown.enter.ctrl="saveAdd(key)"
                    ></textarea>
                    <div class="impression-edit-actions">
                      <div role="button" tabindex="0" class="impression-btn impression-btn-cancel" :class="{ 'is-disabled': savingAdd }" :aria-disabled="savingAdd" @keydown.enter.prevent="cancelAdd" @keydown.space.prevent="cancelAdd" @click="cancelAdd">取消</div>
                      <div role="button" tabindex="0" class="impression-btn impression-btn-save" :class="{ 'is-disabled': savingAdd || addingContent.trim().length < 2 }" :aria-disabled="savingAdd || addingContent.trim().length < 2" :style="{ background: typeColor[key] }" @keydown.enter.prevent="saveAdd(key)" @keydown.space.prevent="saveAdd(key)" @click="saveAdd(key)">
                        {{ savingAdd ? '添加中...' : '添加' }}
                      </div>
                    </div>
                  </div>
                </div>

                <!-- 已有特征列表 -->
                <div v-if="impressionGrouped[key]?.length" class="impression-card-list">
                  <div
                    v-for="trait in impressionGrouped[key]"
                    :key="trait.id"
                    class="impression-card"
                    :class="{ 'impression-card-editing': editingId === trait.id }"
                    :style="{ '--tint': typeColor[key] }"
                  >
                    <!-- 编辑模式 -->
                    <template v-if="editingId === trait.id">
                      <textarea
                        v-model="editingContent"
                        class="impression-edit-textarea"
                        :style="{ borderColor: typeColor[key] }"
                        rows="2"
                        @keydown.esc="cancelEdit"
                        @keydown.enter.ctrl="saveEdit(trait)"
                      ></textarea>
                      <div class="impression-edit-actions">
                        <div role="button" tabindex="0" class="impression-btn impression-btn-cancel" :class="{ 'is-disabled': savingEdit }" :aria-disabled="savingEdit" @keydown.enter.prevent="cancelEdit" @keydown.space.prevent="cancelEdit" @click="cancelEdit">取消</div>
                        <div role="button" tabindex="0" class="impression-btn impression-btn-save" :class="{ 'is-disabled': savingEdit || editingContent.trim().length < 2 }" :aria-disabled="savingEdit || editingContent.trim().length < 2" :style="{ background: typeColor[key] }" @keydown.enter.prevent="saveEdit(trait)" @keydown.space.prevent="saveEdit(trait)" @click="saveEdit(trait)">
                          {{ savingEdit ? '保存中...' : '保存' }}
                        </div>
                      </div>
                    </template>
                    <!-- 查看模式 -->
                    <template v-else>
                      <div class="impression-card-main">
                        <span class="impression-card-text">{{ trait.content }}</span>
                        <div class="impression-card-meta">
                          <span class="impression-card-confidence" :title="'置信度: ' + Math.round((trait.confidence || 0.5) * 100) + '%'">
                            <span class="dot" :class="'dot-' + confidenceLevel(trait.confidence)"></span>
                            <span class="dot" :class="'dot-' + confidenceLevel(trait.confidence, 1)"></span>
                            <span class="dot" :class="'dot-' + confidenceLevel(trait.confidence, 2)"></span>
                          </span>
                          <span class="impression-card-time">{{ formatTime(trait.created_at) }}</span>
                        </div>
                      </div>
                      <div class="impression-card-actions">
                        <div class="impression-action-btn" role="button" tabindex="0" title="编辑" @keydown.enter.prevent="startEdit(trait)" @keydown.space.prevent="startEdit(trait)" @click="startEdit(trait)">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                        </div>
                        <div class="impression-action-btn impression-action-btn-danger" role="button" tabindex="0" title="删除" @keydown.enter.prevent="removeTrait(trait)" @keydown.space.prevent="removeTrait(trait)" @click="removeTrait(trait)">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        </div>
                      </div>
                    </template>
                  </div>
                </div>

                <!-- 空组占位 -->
                <div v-else-if="addingKey !== key" class="impression-empty-row">
                  <span class="impression-empty-row-text">暂无记录</span>
                  <div class="impression-add-link" role="button" tabindex="0" :style="{ color: typeColor[key] }" @keydown.enter.prevent="startAdd(key)" @keydown.space.prevent="startAdd(key)" @click="startAdd(key)">+ 添加特征</div>
                </div>
              </div>
            </div>
            </div>  <!-- impression-left -->

            <!-- 右栏：VAD 情绪 + 好感度 -->
            <div class="impression-right">
              <div class="vad-section">
                <div class="vad-section-title">情绪与好感度</div>

                <!-- 无数据 -->
                <div v-if="!impressionVad" class="vad-empty">
                  <span>暂无情绪数据</span>
                  <span class="vad-empty-hint">开始对话后自动生成</span>
                </div>

                <template v-else>
                  <!-- VAD 三维 -->
                  <div v-for="(conf, key) in VAD_LABELS" :key="key" class="vad-bar-group">
                    <div class="vad-bar-label">{{ conf.name }}</div>
                    <div class="vad-bar-row">
                      <span class="vad-bar-end vad-bar-end-left">{{ conf.left }}</span>
                      <div class="vad-bar-track">
                        <div
                          class="vad-bar-fill"
                          :style="{ width: vadPercent(key, impressionVad.instant[key]) + '%' }"
                        ></div>
                        <div
                          class="vad-bar-dot"
                          :style="{ left: vadPercent(key, impressionVad.instant[key]) + '%' }"
                        ></div>
                      </div>
                      <span class="vad-bar-end vad-bar-end-right">{{ conf.right }}</span>
                    </div>
                  </div>

                  <!-- 情绪特征（VAD → 最近四字词） -->
                  <div class="vad-dominant">
                    <span class="vad-dominant-label">情绪特征</span>
                    <span class="vad-emotion-tag">{{ topEmotions(impressionVad.instant, 1)[0]?.label || '—' }}</span>
                  </div>

                  <!-- 好感度 -->
                  <div class="affinity-section">
                    <div class="affinity-header">
                      <span class="affinity-label">好感度</span>
                      <span class="affinity-value">{{ Math.round(impressionAffinity) }}</span>
                      <span class="affinity-tag">{{ affinityLabel(impressionAffinity) }}</span>
                    </div>
                    <div class="affinity-hearts">
                      <div
                        v-for="i in 5"
                        :key="i"
                        class="affinity-heart"
                        :class="{ filled: impressionAffinity >= i * 20, half: impressionAffinity > (i - 1) * 20 && impressionAffinity < i * 20 }"
                      >
                        <svg viewBox="0 0 24 22" class="heart-svg">
                          <defs>
                            <clipPath :id="'heart-clip-' + i">
                              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </clipPath>
                          </defs>
                          <!-- 底色（空心） -->
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                            class="heart-bg"/>
                          <!-- 填充（clip 到对应百分比） -->
                          <rect
                            v-if="impressionAffinity > (i - 1) * 20"
                            x="0" y="0" width="24" height="22"
                            class="heart-fg"
                            :clip-path="'url(#heart-clip-' + i + ')'"
                            :style="{ width: Math.min(100, Math.max(0, (impressionAffinity - (i - 1) * 20) / 20 * 100)) + '%' }"
                          />
                        </svg>
                      </div>
                    </div>

                    <!-- 最近一次好感度变化 -->
                    <div v-if="impressionLastDelta != null" class="affinity-change">
                      <div class="affinity-change-row">
                        <span class="affinity-change-label">最近变化</span>
                        <span class="affinity-change-delta" :class="impressionLastDelta >= 0 ? 'delta-up' : 'delta-down'">
                          {{ impressionLastDelta >= 0 ? '+' : '' }}{{ impressionLastDelta.toFixed(1) }}
                        </span>
                      </div>
                      <div v-if="impressionLastReason" class="affinity-change-reason">
                        💬 {{ impressionLastReason }}
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>  <!-- impression-content -->

        </div>

    </linshe-modal>

    <!-- 角色头像选择器（设置面板） -->
    <Teleport to="body">
      <AvatarCropper
        v-if="showAvatarPicker"
        :title="'选择' + (chat.activeChar?.display_name || '') + '的头像'"
        :show-recent-tab="true"
        :show-generate-tab="true"
        :character-id="chat.activeChar?.id"
        :character-base-prompt="chat.activeChar?.base_prompt || ''"
        :recent-images="recentImages"
        :recent-loading="recentLoading"
        @close="closeAvatarPicker"
        :save-handler="onAgentAvatarSave"
        @switch-to-recent="switchToRecent"
      />
    </Teleport>

    <!-- 奇遇事件详情覆盖层（从分享卡片触发） -->
    <EventCard
      v-if="detailEvent"
      :key="detailEventKey"
      :event="detailEvent"
      :initial-open="true"
      @updated="onDetailEventUpdated"
    />
  </div>
</template>

<script setup>
import LinsheModal from '../components/ui/LinsheModal.vue'

import SpeechButton from '../components/SpeechButton.vue'
import SleepZzz from '../components/SleepZzz.vue'
import { messageMenu } from '../menus/messageMenu.js'
import { replyVersionAt, replyVersionLabel as formatReplyVersion } from '../utils/replyVersions.js'
import { useSpeechBubbleControls } from '../composables/useSpeechBubbleControls.js'
import '../styles/speechBubble.css'
import { loadSpeech, stopSpeech, speechEnabled } from '../stores/speech.js'
import { useSpeechAutoPlay } from '../composables/useSpeechAutoPlay.js'
import { ref, computed, watch, nextTick, onMounted, onUnmounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChatStore } from '../stores/chat.js'
import ImageGenBubble from '../components/ImageGenBubble.vue'
import EventShareCard from '../components/EventShareCard.vue'
import EventCard from '../components/EventCard.vue'
import GearIcon from '../components/GearIcon.vue'
import AvatarCropper from '../components/AvatarCropper.vue'
import ChatBgPanel from '../components/ChatBgPanel.vue'
import RelationshipGraph from '../components/RelationshipGraph.vue'
import CharacterDetailModal from '../components/CharacterDetailModal.vue'
import GiftPanel from '../components/GiftPanel.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import ChatModeSwitch from '../components/chat/ChatModeSwitch.vue'
import MeetupStrip from '../components/chat/MeetupStrip.vue'
import KeepsakeEntry from '../components/keepsakes/KeepsakeEntry.vue'
import ChatRetryNotice from '../components/chat/ChatRetryNotice.vue'
import GalgameDialogue from '../components/chat/GalgameDialogue.vue'
import { userAvatar, loadUserAvatar } from '../userConfig.js'
import * as api from '../api/index.js'
import { openStandingDisplay, standingDisplayUrl, selectStandingCharacter } from '../utils/standingDisplay.js'
async function openStandingDisplayPage() {
  closeSettings()
  if (isMobile?.value) {
    await router.push('/standing-display')
    return
  }
  if (!(await openStandingDisplay())) window.location.assign(standingDisplayUrl())
}
import { getCharacterPortrait, addPortrait, updatePortrait, deletePortrait } from '../api/index.js'
import { useSettingsStore } from '../stores/settings.js'
import { useEventsStore } from '../stores/events.js'
import { useScheduleStore } from '../stores/schedule.js'
import { timeDividerIndexes } from '../utils/chatTimeDividers.js'
import { useChatDraft } from '../composables/useChatDraft.js'

const route = useRoute()
const router = useRouter()
const { touchedSpeechBubble, clearSpeechBubble, onSpeechPointerDown, onSpeechPointerMove, revealSpeechBubble } = useSpeechBubbleControls(() => route.params.id)
const immersive = computed(() => route.query.mode === 'galgame')
const galgameVisited = ref(immersive.value)
const galgameEntering = ref(false)
const preparingGalgame = ref(false)
const chatMode = computed({
  get: () => immersive.value ? 'galgame' : 'chat',
  set: value => {
    const query = { ...route.query }
    if (value === 'galgame') query.mode = 'galgame'
    else delete query.mode
    router.push({ path: route.path, query })
  },
})
watch(immersive, async value => {
  if (value) { galgameEntering.value = true; galgameVisited.value = true; closeSettings() }
  else { galgameEntering.value = false; await nextTick(); if (!isMobile?.value) inputEl.value?.focus({ preventScroll: true }) }
})
const chat = useChatStore()
const chatViewPath = route.path
const viewOwner = Symbol()
watch(() => route.path === chatViewPath && Number(route.params.id || chat.activeCharId) === chat.activeCharId
  ? chat.activeCharId : null, id => chat.setViewedChat(id, viewOwner), { immediate: true, flush: 'sync' })
onUnmounted(() => chat.setViewedChat(null, viewOwner))
useSpeechAutoPlay(() => route.path.startsWith('/chat') ? `chat:${route.params.id || chat.activeCharId}` : null)
let galgameBackgroundImage = null
let galgameBackgroundReady = Promise.resolve()
let modeRequest = 0
watch(() => [chat.activeChar?.id, chat.activeChar?.galgame_bg_path || chat.activeChar?.chat_bg_path || ''], ([, url]) => {
  modeRequest++
  preparingGalgame.value = false
  galgameBackgroundImage = url ? new Image() : null
  if (galgameBackgroundImage) {
    galgameBackgroundImage.src = url
    // Keep the decoded image alive until the stage can paint it, including cold-cache entry.
    galgameBackgroundReady = galgameBackgroundImage.decode().catch(() => {})
  } else galgameBackgroundReady = Promise.resolve()
}, { immediate: true })
async function enterGalgame() {
  if (preparingGalgame.value || immersive.value) return
  const request = ++modeRequest
  const path = route.path
  preparingGalgame.value = true
  try {
    await galgameBackgroundReady
    if (request === modeRequest && route.path === path) chatMode.value = 'galgame'
  } finally {
    if (request === modeRequest) preparingGalgame.value = false
  }
}
onUnmounted(() => { modeRequest++ })
const eventsStore = useEventsStore()
const confirmFn = inject('confirm')
const toastFn = inject('toast')
const isMobile = inject('isMobile')
const toggleMobileSidebar = inject('toggleMobileSidebar')
const inputText = ref('')
function addKeepsakeDraft(text) {
  inputText.value = [inputText.value, text].filter(Boolean).join('\n')
  nextTick(() => inputEl.value?.focus())
}
useChatDraft(() => chat.activeCharId && `char:${chat.activeCharId}`, inputText)
const showGiftPanel = ref(false)
// 冷却要等角色回应后才在服务端记下，回应到之前不能再送
const giftSending = ref(false)
function openGiftPanel() {
  if (!giftSending.value) showGiftPanel.value = true
}
const inputFocused = ref(false)
const wakeShaking = ref(false)

// ── 奇遇分享卡片 → 详情覆盖层 ──
const detailEvent = ref(null)
const detailEventKey = ref(0)  // 递增以强制 EventCard 重新挂载（重新触发 initialOpen）

async function onOpenEventDetail(eventId) {
  if (eventId == null) {
    console.warn('[ChatView] onOpenEventDetail called with null/undefined eventId')
    return
  }
  // 优先从 store 获取（活跃事件、实时数据）
  const evt = eventsStore.activeEvents.find(e => e.id === eventId) || null
  if (evt) {
    detailEvent.value = evt
    detailEventKey.value++
    console.log('[ChatView] Event detail opened from store:', eventId, evt.title)
    return
  }
  // 回退到 API（历史事件或 store 未同步）
  console.log('[ChatView] Event not in store, fetching from API:', eventId)
  const data = await api.getEventById(eventId)
  if (data) {
    // 确保历史事件有正确的过期标记
    if (data.ended_at && !data.expires_at) {
      data.expires_at = data.ended_at
    }
    detailEvent.value = data
    detailEventKey.value++
  } else {
    console.warn('[ChatView] Event not found via API either:', eventId)
  }
}

function onDetailEventUpdated(update) {
  // EventCard emit 的事件更新（分支选择完成/事件结束等）
  if (update?.concluded || update?.expired) {
    detailEvent.value = null
  } else if (update?.event) {
    detailEvent.value = update.event
  }
}
const settings = useSettingsStore()
const scheduleStore = useScheduleStore()

// 当前角色的日程活动文本
const currentScheduleText = computed(() => {
  if (!chat.activeCharId) return ''
  const sc = scheduleStore.characters.find(c => c.id === chat.activeCharId)
  if (!sc || !sc.current_activity || sc.current_activity === '未设置日程') return ''
  return sc.current_activity
})
// 从 schedule store 获取当前角色睡眠状态（实时更新）
const charSleepState = computed(() => {
  if (!chat.activeCharId) return null
  return scheduleStore.characters.find(c => c.id === chat.activeCharId) || null
})
const isCharSleeping = computed(() => {
  const s = charSleepState.value
  return s ? (s.is_sleeping && !s.is_temp_woken) : false
})
const imageGenMode = computed(() => settings.imageGenMode)
const imageGenModeLabel = computed(() => {
  if (imageGenMode.value === 'off') return '关闭配图'
  if (imageGenMode.value === 'force') return '导演模式'
  return '灵性配图'
})
const imageGenModeIcon = computed(() => {
  if (imageGenMode.value === 'off') return '🚫'
  if (imageGenMode.value === 'force') return '🎬'
  return '🎨'
})
const IMAGE_GEN_MODE_CYCLE = ['smart', 'force', 'off']

function cycleImageGenMode() {
  const idx = IMAGE_GEN_MODE_CYCLE.indexOf(imageGenMode.value)
  settings.setImageGenMode(IMAGE_GEN_MODE_CYCLE[(idx + 1) % IMAGE_GEN_MODE_CYCLE.length])
  showForceTip()
}


const giftNames = {
  small: { measure: '一份', name: '小惊喜' },
  large: { measure: '一份', name: '特别准备' },
  ring: { measure: '一枚', name: '誓约之戒' },
}
const giftFailure = ref(null)
const giftRetrying = ref(null)

function isGiftFailed(msg) {
  const turn = giftFailure.value?.turn
  return !!turn && (msg.id === turn.notice.id || msg.id === turn.line?.id)
}

// 有留言时提示挂在留言气泡下面；没留言时直接跟在礼物提示同一行。
const giftCaptionItemId = computed(() => {
  const turn = giftFailure.value?.turn || giftRetrying.value
  return turn?.line ? `${turn.line.id}-text` : null
})

function isGiftInlineCaption(msg) {
  const turn = giftFailure.value?.turn || giftRetrying.value
  return !!turn && !turn.line && msg.id === turn.notice.id
}

function removeChatMessage(msg) {
  const idx = msg ? chat.messages.findIndex(m => m.id === msg.id) : -1
  if (idx >= 0) chat.messages.splice(idx, 1)
}

const giftFailureCopy = computed(() => giftFailure.value?.kind === 'reply'
  ? { label: '送礼出错', action: '重试', hint: '服务器处理送礼时出错。' }
  : { label: '发送失败', action: '重发', hint: '未能确认送礼结果。' })

async function onGiftSend({ giftType, giftLine }) {
  if (!chat.activeCharId || giftSending.value) return
  // 重新从送礼弹窗送出，等于放弃之前失败的那一份
  const stale = giftFailure.value?.turn
  if (stale) {
    giftFailure.value = null
    removeChatMessage(stale.notice)
    removeChatMessage(stale.line)
  }
  const now = Date.now()
  const createdAt = new Date().toISOString()
  const turn = {
    charId: chat.activeCharId,
    giftType,
    giftLine,
    clientGiftId: `gift-${now}-${Math.random().toString(36).slice(2, 10)}`,
    notice: { id: `gift_notice_${now}`, role: 'gift', type: 'gift_notice', giftType, content: '', created_at: createdAt, localGift: true },
    line: giftLine ? { id: `gift_line_${now}`, role: 'user', content: giftLine, created_at: createdAt, localGift: true } : null,
  }
  chat.messages.push(turn.notice)
  if (turn.line) chat.messages.push(turn.line)
  await deliverGift(turn)
}

function retryGift() {
  const turn = giftFailure.value?.turn
  if (!turn || giftSending.value) return
  giftFailure.value = null
  giftRetrying.value = turn
  // 重发的这一轮挪到最底下，排在失败之后发的消息后面
  const createdAt = new Date().toISOString()
  for (const msg of [turn.notice, turn.line]) {
    if (!msg) continue
    removeChatMessage(msg)
    msg.created_at = createdAt
    chat.messages.push(msg)
  }
  deliverGift(turn).finally(() => { if (giftRetrying.value === turn) giftRetrying.value = null })
}

async function deliverGift(turn) {
  giftSending.value = true
  const typing = { id: `${turn.clientGiftId}-typing`, role: 'assistant', content: '', giftPending: true, created_at: new Date().toISOString(), localGift: true }
  chat.messages.push(typing)
  nextTick(() => scrollToBottom(true))
  try {
    const result = await api.sendGift(turn.charId, turn.giftType, turn.giftLine, turn.clientGiftId)
    if (chat.activeCharId !== turn.charId) return
    removeChatMessage(typing)
    chat.reconcileGiftMessages(turn, result)
    onGiftSent(result)
  } catch (err) {
    if (chat.activeCharId !== turn.charId) return
    removeChatMessage(typing)
    // 4xx 是服务端拒收（冷却、戒指条件不满足），重发也没用：撤掉这一轮，只提示原因
    if (err.status >= 400 && err.status < 500) {
      removeChatMessage(turn.notice)
      removeChatMessage(turn.line)
      toastFn(err.message || '送礼失败', 'error')
    } else {
      giftFailure.value = { turn, kind: err.status ? 'reply' : 'send' }
    }
  } finally {
    giftSending.value = false
  }
}

function onGiftSent(result) {
  // 刷新顶部好感度显示
  chat.realtimeAffinity = {
    affinity: result.affinity,
    affinityDelta: result.affinityDelta,
    lastReason: '哇，收到礼物了',
  }
  chat.affinityKey++

  // 戒指：更新角色的誓约状态
  if (result.is_oath) {
    const char = chat.characters.find(c => c.id === chat.activeCharId)
    if (char) char.is_oath = 1
  }

  // 2. 角色文字气泡
  if (!chat.messages.some(m => m.id === result.msgId)) {
    chat.messages.push({
      id: result.msgId,
      role: 'assistant',
      content: result.reaction,
      created_at: new Date().toISOString(),
    })
  }

  // 3. 生图气泡（pending → 遮罩 + 进度条，和普通生图完全一致）
  const genId = `gift_${result.msgId}`
  if (chat.messages.some(m => m.genId === genId || m.sourceMsgId === result.msgId)) return
  const genMsg = {
    id: genId,
    role: 'assistant',
    type: 'image_gen',
    genId,
    sourceMsgId: result.msgId,
    localGift: true,
    genStatus: 'pending',
    genStartTime: Date.now(),
    created_at: new Date().toISOString(),
  }
  chat.messages.push(genMsg)
  nextTick(() => scrollToBottom(true))

  // 4. 轮询图片就绪，更新 image_gen 气泡
  let polls = 0
  const timer = setInterval(async () => {
    polls++
    try {
      const res = await fetch(`/api/messages/${result.msgId}`)
      if (!res.ok) { clearInterval(timer); return }
      const data = await res.json()
      if (data.images) {
        try {
          const urls = JSON.parse(data.images)
          if (Array.isArray(urls) && urls.length > 0) {
            const idx = chat.messages.findIndex(m => m.genId === genId)
            if (idx >= 0) {
              chat.messages[idx].images = urls.map(url => ({ url, base64: null }))
              chat.messages[idx].genStatus = 'done'
            }
          }
        } catch {}
        clearInterval(timer)
      }
    } catch { /* ignore */ }
    if (polls >= 20) {
      const idx = chat.messages.findIndex(m => m.genId === genId)
      if (idx >= 0) chat.messages[idx].genStatus = 'error'
      clearInterval(timer)
    }
  }, 4000)
}
const forceTipVisible = ref(false)
let forceTipTimer = null
function showForceTip() {
  forceTipVisible.value = true
  clearTimeout(forceTipTimer)
  forceTipTimer = setTimeout(() => { forceTipVisible.value = false }, 2000)
}

// ── 聊天流叫醒按钮（三段式：电话→上门→摇醒） ──
const wakeBusy = ref(false)

async function onWakeChar() {
  if (!chat.activeCharId) return
  const id = chat.activeCharId
  if (wakeBusy.value) return
  wakeBusy.value = true
  wakeShaking.value = true

  const name = chat.activeChar?.display_name || ''
  const s = charSleepState.value

  try {
    // 已上门/摇醒过 → 再次摇醒
    if (s?.was_door_woken) {
      toastFn(`${name}！${name}！`, 'info')
      const res = await api.wakeUpByDoor(id)
      if (!res?.success) toastFn(res?.message || '摇醒失败', 'info')
      return
    }

    // 电话叫醒已满 3 次 → 上门
    if ((s?.wake_attempts || 0) >= 3) {
      toastFn(`${name}！${name}！`, 'info')
      setTimeout(() => { toastFn(`${name}亦未寝。`, 'info') }, 2000)
      const res = await api.wakeUpByDoor(id)
      if (!res?.success) toastFn(res?.message || '摇醒失败', 'info')
      return
    }

    // 默认 → 电话叫醒
    const res = await api.wakeUpByPhone(id)
    if (res?.success) {
      // 成功：主动刷新确保按钮切回礼物
    } else {
      toastFn(`没叫醒${name}...`, 'info')
      if (res?.door_wake_available) {
        setTimeout(() => { toastFn(`电话打不通，试试上门找${name}吧`, 'info') }, 1200)
      }
    }
  } catch (err) {
    toastFn('叫醒失败: ' + (err.message || '未知错误'), 'error')
  } finally {
    // 每次 API 调用后刷新数据，使 wake_attempts 反映最新值
    try { await scheduleStore.fetchOverview(true) } catch {}
    try { await chat.loadCharacters() } catch {}
    wakeShaking.value = false
    wakeBusy.value = false
  }
}

// ── 实时好感度：拉取当前角色最新值 ──
async function fetchRealtimeAffinity() {
  const characterId = chat.activeCharId
  if (!characterId) return
  const snapshotKey = chat.affinityKey
  try {
    const data = await getCharacterPortrait(characterId)
    if (chat.activeCharId !== characterId || chat.affinityKey !== snapshotKey) return
    chat.realtimeAffinity = {
      affinity: data.affinity ?? 50,
      affinityDelta: data.lastAffinityDelta ?? 0,
      lastReason: data.lastReason || ''
    }
  } catch {}
}

// 切换角色时拉取
watch(() => chat.activeCharId, async (newId) => { if (newId) fetchRealtimeAffinity() })

const inputEl = ref(null)
const msgList = ref(null)
const msgListInner = ref(null)
const previewImage = ref(null)

function onChatImagePreview(url) {
  previewImage.value = url
}

function onChatImageDeleted(deletedUrl) {
  const base = deletedUrl.replace(/\?.*$/, '')
  chat.messages = chat.messages.filter(msg => {
    if (msg.type === 'image_gen' && msg.images) {
      return !msg.images.some(img => {
        const imgUrl = typeof img === 'string' ? img : img.url
        return imgUrl && imgUrl.replace(/\?.*$/, '') === base
      })
    }
    return true
  })
  previewImage.value = null
}

function onChatImageRegenerated(newUrl) {
  const base = newUrl.replace(/\?.*$/, '')
  for (const msg of chat.messages) {
    if (msg.type !== 'image_gen' || !Array.isArray(msg.images)) continue
    for (const img of msg.images) {
      const imgUrl = typeof img === 'string' ? img : img?.url
      if (imgUrl && imgUrl.replace(/\?.*$/, '') === base) {
        if (typeof img === 'string') msg.images[msg.images.indexOf(img)] = newUrl
        else img.url = newUrl
      }
    }
  }
}

// ── 角色设置面板 ──
const showSettings = ref(false)
const showEditor = ref(false)
const showRelationGraph = ref(false)
const detailModalRef = ref(null)
const clearing = ref(false)
const deleting = ref(false)

// 关闭关系图后刷新详情中的关系数据
watch(showRelationGraph, (val) => {
  if (!val) {
    detailModalRef.value?.refreshRelationships()
  }
})

// ── 角色详情编辑弹窗（酒馆同款） ──
// ── 印象弹窗 ──
const showImpression = ref(false)
const impressionLoading = ref(false)
const impressionError = ref('')
const impressionGrouped = ref({ personality: [], preference: [] })
const impressionVad = ref(null)      // { instant, mood, dominantEmotion }
const impressionAffinity = ref(50)
const impressionLastDelta = ref(null)
const impressionLastReason = ref('')

const VAD_LABELS = {
  valence: { name: '愉悦度', left: '低落', right: '愉悦', range: [-1, 1] },
  arousal: { name: '唤醒度', left: '平静', right: '激动', range: [0, 1] },
  dominance: { name: '支配度', left: '顺从', right: '自主', range: [0, 1] },
}
const EMOTION_VAD_MAP = [
  // ═══ 高愉悦 · 高自主 (V > 0.4, D > 0.60) — 意气风发的快乐 ═══
  // V≈0.82-0.88, A≈0.75-0.85
  { label: '欣喜若狂', v: 0.87, a: 0.82, d: 0.72 },
  { label: '踌躇满志', v: 0.82, a: 0.75, d: 0.78 },
  // V≈0.70-0.82, A≈0.55-0.75
  { label: '得意洋洋', v: 0.78, a: 0.68, d: 0.76 },
  { label: '扬眉吐气', v: 0.80, a: 0.55, d: 0.78 },
  // V≈0.60-0.78, A≈0.45-0.65
  { label: '昂首阔步', v: 0.70, a: 0.60, d: 0.72 },
  { label: '意气风发', v: 0.68, a: 0.65, d: 0.68 },
  { label: '春风得意', v: 0.75, a: 0.50, d: 0.70 },
  // V≈0.48-0.68, A≈0.30-0.60
  { label: '泰然自若', v: 0.62, a: 0.38, d: 0.78 },
  { label: '意气扬扬', v: 0.55, a: 0.60, d: 0.72 },
  { label: '从容不迫', v: 0.52, a: 0.48, d: 0.65 },
  { label: '谈笑自若', v: 0.48, a: 0.55, d: 0.62 },
  { label: '傲睨得志', v: 0.58, a: 0.35, d: 0.82 },
  { label: '睥睨天下', v: 0.65, a: 0.45, d: 0.88 },

  // ═══ 高愉悦 · 温和自主 (V > 0.4, D: 0.35~0.60) — 自然流露的快乐 ═══
  // V≈0.85, A≈0.80
  { label: '欢天喜地', v: 0.85, a: 0.80, d: 0.52 },
  { label: '乐不可支', v: 0.86, a: 0.76, d: 0.46 },
  // V≈0.75-0.82, A≈0.68-0.78
  { label: '喜不自胜', v: 0.78, a: 0.72, d: 0.50 },
  { label: '欣喜万分', v: 0.72, a: 0.68, d: 0.52 },
  { label: '心花怒放', v: 0.80, a: 0.70, d: 0.55 },
  { label: '喜出望外', v: 0.75, a: 0.65, d: 0.45 },
  { label: '兴高采烈', v: 0.70, a: 0.75, d: 0.55 },
  // V≈0.55-0.70, A≈0.55-0.75
  { label: '眉飞色舞', v: 0.60, a: 0.70, d: 0.60 },
  { label: '轻松愉快', v: 0.70, a: 0.55, d: 0.55 },
  { label: '喜上眉梢', v: 0.62, a: 0.52, d: 0.52 },
  { label: '兴致盎然', v: 0.58, a: 0.58, d: 0.52 },
  { label: '津津有味', v: 0.52, a: 0.58, d: 0.50 },
  { label: '兴致勃勃', v: 0.55, a: 0.65, d: 0.55 },
  // V≈0.50-0.70, A≈0.25-0.50
  { label: '称心如意', v: 0.62, a: 0.48, d: 0.50 },
  { label: '心满意足', v: 0.65, a: 0.35, d: 0.55 },
  { label: '怡然自乐', v: 0.60, a: 0.30, d: 0.45 },
  { label: '悠然自得', v: 0.55, a: 0.25, d: 0.55 },
  // V≈0.40-0.55, A≈0.30-0.55
  { label: '含笑盈盈', v: 0.48, a: 0.52, d: 0.48 },
  { label: '乐在其中', v: 0.50, a: 0.45, d: 0.50 },
  { label: '心平气和', v: 0.45, a: 0.38, d: 0.48 },
  { label: '闲适自在', v: 0.42, a: 0.35, d: 0.45 },
  { label: '安心自在', v: 0.50, a: 0.30, d: 0.50 },
  { label: '舒舒服服', v: 0.40, a: 0.25, d: 0.40 },

  // ═══ 高愉悦 · 柔软依恋 (V > 0.4, D < 0.35) — 被动接收的快乐 ═══
  // V≈0.84-0.90, A≈0.78-0.86
  { label: '喜极而泣', v: 0.88, a: 0.84, d: 0.22 },
  { label: '雀跃不已', v: 0.84, a: 0.80, d: 0.28 },
  // V≈0.70-0.80, A≈0.70-0.80
  { label: '心潮澎湃', v: 0.76, a: 0.75, d: 0.25 },
  { label: '欢呼雀跃', v: 0.72, a: 0.78, d: 0.30 },
  // V≈0.60-0.75, A≈0.40-0.65
  { label: '甜甜蜜蜜', v: 0.65, a: 0.50, d: 0.28 },
  { label: '心驰神往', v: 0.68, a: 0.60, d: 0.25 },
  // V≈0.50-0.65, A≈0.18-0.45
  { label: '身心融化', v: 0.70, a: 0.22, d: 0.18 },
  { label: '柔情蜜意', v: 0.60, a: 0.42, d: 0.25 },
  { label: '小鸟依人', v: 0.58, a: 0.38, d: 0.20 },
  { label: '依偎安眠', v: 0.62, a: 0.22, d: 0.18 },
  { label: '柔情似水', v: 0.52, a: 0.25, d: 0.25 },
  // V≈0.40-0.58, A≈0.30-0.58
  { label: '含情脉脉', v: 0.52, a: 0.42, d: 0.22 },
  { label: '娇羞可人', v: 0.48, a: 0.48, d: 0.18 },
  { label: '温温柔柔', v: 0.50, a: 0.35, d: 0.30 },
  { label: '仰慕崇拜', v: 0.45, a: 0.48, d: 0.22 },
  { label: '又惊又喜', v: 0.50, a: 0.70, d: 0.32 },
  { label: '感激涕零', v: 0.55, a: 0.55, d: 0.18 },
  { label: '撒娇弄痴', v: 0.48, a: 0.52, d: 0.15 },
  { label: '受宠若惊', v: 0.40, a: 0.65, d: 0.22 },

  // ═══ 中低愉悦 / 中性 (V: -0.2 ~ 0.4) ═══
  // ── 高自主 (>0.55) ──
  { label: '跃跃欲试', v: 0.28, a: 0.55, d: 0.68 },
  { label: '自信满满', v: 0.40, a: 0.50, d: 0.75 },
  { label: '掌控全局', v: 0.30, a: 0.50, d: 0.85 },
  { label: '稳如泰山', v: 0.10, a: 0.32, d: 0.72 },
  { label: '不动声色', v: 0.00, a: 0.28, d: 0.65 },
  // ── 温和自主 (0.35~0.55) ──
  { label: '意兴盎然', v: 0.32, a: 0.50, d: 0.52 },
  { label: '若有所思', v: 0.28, a: 0.42, d: 0.50 },
  { label: '饶有兴趣', v: 0.25, a: 0.48, d: 0.48 },
  { label: '充满好奇', v: 0.20, a: 0.55, d: 0.45 },
  { label: '侧耳倾听', v: 0.22, a: 0.48, d: 0.45 },
  { label: '洗耳恭听', v: 0.15, a: 0.45, d: 0.42 },
  { label: '心如止水', v: 0.20, a: 0.35, d: 0.50 },
  { label: '不知不觉', v: 0.10, a: 0.35, d: 0.45 },
  { label: '意兴阑珊', v: -0.18, a: 0.25, d: 0.45 },
  { label: '兴致索然', v: -0.15, a: 0.20, d: 0.45 },
  // ── 低自主 (<0.35) ──
  { label: '将信将疑', v: 0.20, a: 0.42, d: 0.28 },
  { label: '忐忑犹豫', v: 0.12, a: 0.45, d: 0.25 },
  { label: '小心翼翼', v: 0.05, a: 0.40, d: 0.25 },
  { label: '惴惴小心', v: 0.02, a: 0.32, d: 0.22 },
  { label: '犹豫不决', v: 0.10, a: 0.28, d: 0.28 },
  { label: '胆怯羞涩', v: 0.15, a: 0.48, d: 0.20 },
  { label: '唯唯诺诺', v: -0.05, a: 0.20, d: 0.15 },

  // ═══ 负面 · 低唤醒 · 低支配 (V < 0, A < 0.4, D < 0.4) ═══
  { label: '昏昏欲睡', v: -0.10, a: 0.20, d: 0.40 },
  { label: '无精打采', v: -0.20, a: 0.22, d: 0.30 },
  { label: '萎靡不振', v: -0.25, a: 0.15, d: 0.25 },
  { label: '百无聊赖', v: -0.25, a: 0.18, d: 0.40 },
  { label: '闷闷不乐', v: -0.40, a: 0.28, d: 0.30 },
  { label: '郁郁寡欢', v: -0.50, a: 0.30, d: 0.35 },
  { label: '垂头丧气', v: -0.55, a: 0.22, d: 0.25 },
  { label: '心灰意冷', v: -0.55, a: 0.20, d: 0.30 },
  { label: '茫然若失', v: -0.30, a: 0.30, d: 0.20 },
  { label: '黯然神伤', v: -0.60, a: 0.25, d: 0.20 },
  { label: '悲从中来', v: -0.70, a: 0.30, d: 0.15 },
  { label: '万念俱灰', v: -0.78, a: 0.15, d: 0.10 },
  { label: '孤立无援', v: -0.35, a: 0.25, d: 0.15 },

  // ═══ 负面 · 高唤醒 · 低自主 (V < 0, A > 0.4, D < 0.35) — 恐惧/焦虑 ═══
  { label: '心神不宁', v: -0.18, a: 0.48, d: 0.32 },
  { label: '惴惴不安', v: -0.25, a: 0.50, d: 0.30 },
  { label: '忐忑不安', v: -0.30, a: 0.55, d: 0.25 },
  { label: '如坐针毡', v: -0.35, a: 0.70, d: 0.20 },
  { label: '忧心忡忡', v: -0.40, a: 0.65, d: 0.30 },
  { label: '心惊胆战', v: -0.45, a: 0.75, d: 0.20 },
  { label: '魂飞魄散', v: -0.60, a: 0.80, d: 0.15 },

  // ═══ 负面 · 高唤醒 · 中高自主 (V < 0, A > 0.4, D ≥ 0.35) — 愤怒/焦躁 ═══
  { label: '怏怏不乐', v: -0.22, a: 0.48, d: 0.42 },
  { label: '焦躁不安', v: -0.32, a: 0.62, d: 0.40 },
  { label: '心烦意乱', v: -0.30, a: 0.60, d: 0.55 },
  { label: '心头火起', v: -0.35, a: 0.55, d: 0.55 },
  { label: '愤懑不平', v: -0.38, a: 0.52, d: 0.48 },
  { label: '气急败坏', v: -0.50, a: 0.65, d: 0.55 },
  { label: '愤愤不平', v: -0.45, a: 0.55, d: 0.60 },
  { label: '恼羞成怒', v: -0.55, a: 0.70, d: 0.50 },
  { label: '怒不可遏', v: -0.65, a: 0.75, d: 0.70 },
  { label: '咬牙切齿', v: -0.70, a: 0.70, d: 0.75 },
  { label: '暴跳如雷', v: -0.72, a: 0.85, d: 0.82 },

  // ═══ 负面 · 低唤醒 · 高自主 (V < 0, A < 0.4, D > 0.55) — 冷漠/疏离 ═══
  { label: '不屑一顾', v: -0.20, a: 0.35, d: 0.70 },
  { label: '若即若离', v: -0.15, a: 0.30, d: 0.55 },
  { label: '冷若冰霜', v: -0.25, a: 0.28, d: 0.65 },
  { label: '漠不关心', v: -0.30, a: 0.25, d: 0.55 },
  { label: '鄙夷不屑', v: -0.38, a: 0.32, d: 0.62 },
  { label: '嗤之以鼻', v: -0.42, a: 0.30, d: 0.68 },
  { label: '大失所望', v: -0.40, a: 0.40, d: 0.35 },
]

function vadDistance(e, vad) {
  // D 权重 1.8×：实践中 D 偏离幅度远小于 V/A（~0.02 vs ~0.15），
  // 等权会导致 D 几乎不参与匹配，造成欢天喜地(D=0.50)包揽所有高 V 状态
  const D_WEIGHT = 1.8
  return Math.sqrt(
    Math.pow(e.v - vad.valence, 2) +
    Math.pow(e.a - vad.arousal, 2) +
    Math.pow((e.d - vad.dominance) * D_WEIGHT, 2)
  )
}

function topEmotions(vad, n = 3) {
  if (!vad) return []
  return [...EMOTION_VAD_MAP]
    .map(e => ({ ...e, dist: vadDistance(e, vad) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, n)
}

function vadPercent(key, value) {
  const { range } = VAD_LABELS[key]
  return ((value - range[0]) / (range[1] - range[0])) * 100
}

function affinityLabel(val) {
  if (val >= 80) return '深度信任'
  if (val >= 60) return '亲切友好'
  if (val >= 40) return '中性友善'
  if (val >= 20) return '保持距离'
  return '冷淡疏离'
}

async function openImpression() {
  showSettings.value = false
  showImpression.value = true
  impressionLoading.value = true
  impressionError.value = ''
  impressionGrouped.value = { personality: [], preference: [] }
  impressionVad.value = null
  impressionAffinity.value = 50
  try {
    const data = await getCharacterPortrait(chat.activeChar.id)
    impressionGrouped.value = data.grouped || { personality: [], preference: [] }
    impressionVad.value = data.vad || null
    impressionAffinity.value = data.affinity ?? 50
    impressionLastDelta.value = data.lastAffinityDelta ?? null
    impressionLastReason.value = data.lastReason || ''
  } catch (err) {
    impressionError.value = err.message
  } finally {
    impressionLoading.value = false
  }
}

// ── 印象编辑/删除 ──
const editingId = ref(null)
const editingContent = ref('')
const savingEdit = ref(false)

function startEdit(trait) {
  editingId.value = trait.id
  editingContent.value = trait.content
}
function cancelEdit() {
  if (savingEdit.value) return
  editingId.value = null
  editingContent.value = ''
}
async function saveEdit(trait) {
  if (savingEdit.value || editingContent.value.trim().length < 2) return
  const trimmed = editingContent.value.trim()
  savingEdit.value = true
  try {
    await updatePortrait(trait.id, trimmed)
    // 更新本地数据
    trait.content = trimmed
    editingId.value = null
    editingContent.value = ''
  } catch (err) {
    toastFn('保存失败: ' + err.message, 'error')
  } finally {
    savingEdit.value = false
  }
}

async function removeTrait(trait) {
  if (!confirmFn) {
    if (!confirm(`确定删除「${trait.content}」？`)) return
  } else {
    const ok = await confirmFn(`确定删除「${trait.content}」？`)
    if (!ok) return
  }
  try {
    await deletePortrait(trait.id)
    // 从本地分组中移除
    const group = impressionGrouped.value[trait.trait_type]
    if (group) {
      const idx = group.findIndex(t => t.id === trait.id)
      if (idx !== -1) group.splice(idx, 1)
    }
  } catch (err) {
    toastFn('删除失败: ' + err.message, 'error')
  }
}

// ── 印象添加 ──
const addingKey = ref(null)
const addingContent = ref('')
const savingAdd = ref(false)

function startAdd(key) {
  // 如果正在编辑某条，先取消
  if (editingId.value !== null) cancelEdit()
  addingKey.value = key
  addingContent.value = ''
}
function cancelAdd() {
  if (savingAdd.value) return
  addingKey.value = null
  addingContent.value = ''
}
async function saveAdd(key) {
  if (savingAdd.value || addingContent.value.trim().length < 2) return
  const trimmed = addingContent.value.trim()
  savingAdd.value = true
  try {
    const row = await addPortrait(chat.activeChar.id, key, trimmed)
    // 添加到本地分组
    if (!impressionGrouped.value[key]) impressionGrouped.value[key] = []
    impressionGrouped.value[key].push(row)
    addingKey.value = null
    addingContent.value = ''
  } catch (err) {
    toastFn('添加失败: ' + err.message, 'error')
  } finally {
    savingAdd.value = false
  }
}

function formatTime(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const now = new Date()
  const diffMs = now - d
  const diffMin = Math.floor(diffMs / 60000)
  if (diffMin < 1) return '刚刚'
  if (diffMin < 60) return `${diffMin}分钟前`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour}小时前`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay === 1) return '昨天'
  if (diffDay < 7) return `${diffDay}天前`
  return `${d.getMonth() + 1}/${d.getDate()}`
}

const typeLabel = { personality: '性格特征', preference: '偏好习惯' }
const typeIcon = { personality: '🧠', preference: '❤️' }
const typeColor = { personality: '#9b7fd4', preference: '#e05a7a' }

const groupKeys = ['personality', 'preference']

function confidenceLevel(confidence, index = 0) {
  const val = confidence ?? 0.5
  const threshold = (index + 1) / 3
  return val >= threshold ? 'on' : 'off'
}

// 消息行头像地址：用户用本人头像，其余用当前角色头像（无则回落首字母）
function msgAvatarSrc(role) {
  return role === 'user' ? (userAvatar.value || '') : (chat.activeChar?.avatar_path || '')
}

function openSettings() { showSettings.value = true }
function closeSettings() { showSettings.value = false }

// ══════════════════════════════════════════════════
// 角色详情编辑弹窗（酒馆同款）
// ══════════════════════════════════════════════════

async function openCharEditor() {
  showSettings.value = false
  if (!chat.activeChar) return
  showEditor.value = true
}

function closeCharEditor() {
  showEditor.value = false
}

async function onCharSaved(c) {
  await chat.loadCharacters()
}

async function onCharDeleted(c) {
  showEditor.value = false
  await chat.loadCharacters()
  router.push('/tavern')
}

function onOpenAvatarEditor(c) {
  openAvatarPicker()
}

function onOpenRelationGraph(c) {
  showRelationGraph.value = true
}

// 设置面板中的撤回一轮（div 无 disabled 属性，点击前自行守卫）
function onUndoRound() {
  if (!chat.messages.length || chat.streaming) return
  closeSettings()
  undoLastRound()
}

async function clearChatHistory() {
showSettings.value = false
if (clearing.value) return
const ok = await confirmFn({ title:'清空记忆', message:`确定要清空${chat.activeChar?.display_name}的所有记忆吗？\n此操作不可恢复。`, okText:'清空' })
if (!ok) return
clearing.value = true
try { await chat.clearActiveMessages() } catch (err) { toastFn(err.message, 'error') } finally { clearing.value = false }
}

// 设置面板中的删除角色（保留兼容）
async function deleteChar() {
if (deleting.value || chat.activeChar?.name === 'default') return
showSettings.value = false
const ok = await confirmFn({
title: '删除' + chat.activeChar?.display_name,
message: `确定要删除角色「${chat.activeChar?.display_name}」吗？\n此操作不可恢复。`,
okText: '删除', danger: true,
})
if (!ok) return
deleting.value = true
try { await chat.deleteActiveCharacter() } catch (err) { toastFn(err.message, 'error') } finally { deleting.value = false }
}

async function removeAvatar() {
showSettings.value = false
const ok = await confirmFn({ title:'移除头像', message:'确定要移除当前角色的头像吗？', okText:'移除' })
if (!ok) return
await chat.uploadAvatar(null)
}

// ══════════════════════════════════════════════════
// 角色聊天背景
// ══════════════════════════════════════════════════

const chatBgUrl = computed(() => chat.activeChar?.chat_bg_path || '')

function onChatBgUpdated(result) {
  const field = result.target === 'galgame' ? 'galgame_bg_path' : 'chat_bg_path'
  // 请求期间切换角色时，结果仍归属于发起请求的角色。
  const inList = chat.characters.find(c => c.id === result.characterId)
  if (inList) inList[field] = result[field]
}

// ══════════════════════════════════════════════════
// 头像选择器（使用 AvatarCropper 组件）
// ══════════════════════════════════════════════════

const showAvatarPicker = ref(false)
const recentImages = ref([])
const recentLoading = ref(false)

function openAvatarPicker() {
showSettings.value = false
recentImages.value = []
showAvatarPicker.value = true
}

function closeAvatarPicker() {
showAvatarPicker.value = false
}

async function switchToRecent() {
if (recentImages.value.length > 0) return
recentLoading.value = true
try {
const d = await chat.getRecentChatImages()
recentImages.value = d.images || []
} catch {} finally { recentLoading.value = false }
}

async function onAgentAvatarSave(base64) {
await chat.uploadAvatar(base64)
}

const messageGroups = computed(() => {
const groups = []
const messages = chat.visibleMessages
const dividers = timeDividerIndexes(messages, { splitNewSends: true })
messages.forEach((msg, idx) => {
if (groups.length && !dividers.has(idx)) {
  groups[groups.length - 1].msgs.push(msg)
  return
}
groups.push({ label: timeLabel(msg.created_at), msgs: [msg] })
})
return groups
})

// 扁平化列表（时间正序：最旧在上，最新在下）
const flatItems = computed(() => {
  const items = []
  for (const group of messageGroups.value) {
    items.push({ type: 'divider', label: group.label, id: `d-${group.msgs[0].id}` })
    let previousRole = null
    let replyRawId = null
    let openingNarration = null
    for (const msg of group.msgs) {
      if (previousRole !== msg.role) replyRawId = null
      const startsReply = previousRole !== msg.role ||
        (replyRawId != null && msg.raw_id != null && replyRawId !== msg.raw_id)
      if (startsReply) openingNarration = null
      replyRawId = msg.raw_id ?? replyRawId
      const pieces = (msg.sticker_images || []).map((_, index) => ({ kind: 'sticker', index }))
      if (msg.content || !pieces.length) pieces.push({ kind: 'text' })
      const rowId = msg.renderId ?? msg.id
      for (const piece of pieces) {
        const pieceId = piece.kind === 'text' ? `${rowId}-text` : `${rowId}-sticker-${piece.index}`
        const item = { type: 'message', msg, piece, id: pieceId, hideAvatar: previousRole === msg.role }
        if (piece.kind === 'text' && msg.speaker === 'narrator' && startsReply) {
          openingNarration = item
          item.hideAvatar = false
        } else if (openingNarration && piece.kind === 'text' && msg.type === 'text' && msg.speaker !== 'narrator' && msg.content?.trim()) {
          // 首句台词实际可见时，同一帧隐藏开场头像；往后的台词各自显示头像。
          openingNarration.hideAvatar = true
          item.hideAvatar = false
        }
        items.push(item)
        previousRole = msg.role
      }
    }
  }
  return items
})

function timeLabel(iso) {
  if (!iso) return ''
  const d = new Date(iso); const now = new Date(); const diff = now - d
  const hh = d.getHours().toString().padStart(2,'0'); const mm = d.getMinutes().toString().padStart(2,'0')
  const time = hh + ':' + mm
  if (d.toDateString() === now.toDateString()) return time
  const y = new Date(now); y.setDate(y.getDate()-1)
  if (d.toDateString() === y.toDateString()) return '昨天 ' + time
  y.setDate(y.getDate()-1)
  if (d.toDateString() === y.toDateString()) return '前天 ' + time
  if (Math.floor(diff/86400000) < 7 && d.getDay() !== now.getDay()) {
    return ['周日','周一','周二','周三','周四','周五','周六'][d.getDay()] + ' ' + time
  }
  return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate()+' '+time
}

// ══════════════════════════════════════════════════
// 滚动管理（正常 column 布局，scrollTop=0 为顶部）
// ══════════════════════════════════════════════════

let userScrolledUp = false
let scrollTimer = null
let imageScrollFrame = null

function onChatImageLoaded(message) {
  message.liveImage = false
  scrollToBottom(false, 600)
}

function cancelImageScroll() {
  if (imageScrollFrame !== null) cancelAnimationFrame(imageScrollFrame)
  imageScrollFrame = null
}

function interruptImageScroll() {
  if (imageScrollFrame === null) return
  cancelImageScroll()
  userScrolledUp = true
}

function onScrollKeydown(event) {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) interruptImageScroll()
}

function onScroll() {
  const el = msgList.value
  if (!el) return
  // 图片缓动中离底部较远是正常追赶，不应误判为用户上翻。
  if (imageScrollFrame !== null) return
  const distToBottom = el.scrollHeight - el.scrollTop - el.clientHeight
  if (distToBottom > 60) {
    userScrolledUp = true
  } else if (distToBottom < 10) {
    userScrolledUp = false
  }
  if (scrollTimer) clearTimeout(scrollTimer)
  scrollTimer = setTimeout(() => {
    if (distToBottom < 60) userScrolledUp = false
  }, 2000)

  // 滚动到顶部 → 展开渲染窗口显示更早消息
  if (el.scrollTop < 40 && chat.hasMoreOlder) {
    const prevHeight = el.scrollHeight
    chat.expandWindow()
    nextTick(() => {
      if (msgList.value) msgList.value.scrollTop += msgList.value.scrollHeight - prevHeight
    })
  }
}

// force=true: 瞬间滚底（切角色/首次加载/发消息）
// force=false: 文字沿用浏览器平滑滚动；图片显式使用更长的 duration（毫秒）
async function scrollToBottom(force = false, duration = 0) {
  await nextTick()
  const el = msgList.value
  if (!el) return
  if (force || !userScrolledUp) {
    if (force) {
      cancelImageScroll()
      el.scrollTop = el.scrollHeight
    } else if (duration > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cancelImageScroll()
      clearTimeout(scrollTimer)
      const from = el.scrollTop
      // 停止尚未结束的原生 smooth，避免两套滚动相互争抢。
      el.scrollTo({ top: from, behavior: 'instant' })
      const started = performance.now()
      const step = now => {
        const progress = Math.min(1, (now - started) / duration)
        const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2
        const bottom = Math.max(0, el.scrollHeight - el.clientHeight)
        el.scrollTop = from + (bottom - from) * eased
        imageScrollFrame = progress < 1 ? requestAnimationFrame(step) : null
      }
      imageScrollFrame = requestAnimationFrame(step)
    } else if (imageScrollFrame !== null) {
      // 图片跟随期间新分句共用当前动画，下一帧会读取最新底部。
      return
    } else {
      el.scrollTo({ top: el.scrollHeight, behavior: duration > 0 ? 'instant' : 'smooth' })
    }
  }
}

// ── 生命周期 ──

// 移动端键盘适配：键盘弹起/收起时同步滚动消息列表
// visualViewport.resize 在浏览器原生帧率触发，用 instant scrollTop 与键盘动画同步
let viewportCleanup = null

function setupMobileKeyboard() {
  if (!window.visualViewport || !isMobile) return
  let prevH = window.visualViewport.height
  const onResize = () => {
    const el = msgList.value
    if (!el) return
    const h = window.visualViewport.height
    if (Math.abs(h - prevH) < 10) return
    prevH = h
    cancelImageScroll()
    userScrolledUp = false
    el.scrollTop = el.scrollHeight
  }
  window.visualViewport.addEventListener('resize', onResize)
  viewportCleanup = () => window.visualViewport.removeEventListener('resize', onResize)
}

function teardownMobileKeyboard() {
  viewportCleanup?.()
  viewportCleanup = null
}

// ResizeObserver：挂载后临时监听内容区高度变化（图片加载撑高），追底后自毁
// 只修复"从其他页面切回时历史图片异步加载导致滚动漂移"，不长期驻留
let resizeObserver = null
let resizeRaf = null
let lastObservedSH = 0
let resizeObserverTimer = null
const RESIZE_OBSERVER_TTL = 2000  // 挂载后最多存活 3s

function setupResizeObserver() {
  const inner = msgListInner.value
  const el = msgList.value
  if (!inner || !el) return
  lastObservedSH = el.scrollHeight
  resizeObserver = new ResizeObserver(() => {
    if (resizeRaf) return
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = null
      const el2 = msgList.value
      if (!el2 || pendingCharSwitch || chat.streaming || imageScrollFrame !== null) return
      const newSH = el2.scrollHeight
      if (newSH === lastObservedSH) return
      // 用旧 scrollHeight 算 distBefore，避免 userScrolledUp 被 scroll 事件误判污染
      const distBefore = lastObservedSH - el2.scrollTop - el2.clientHeight
      lastObservedSH = newSH
      if (distBefore > 60) return
      el2.scrollTop = el2.scrollHeight
      userScrolledUp = false
      // 完成一次追底后延迟自毁：给剩余图片 500ms 缓冲，之后卸载
      clearTimeout(resizeObserverTimer)
      resizeObserverTimer = setTimeout(teardownResizeObserver, 500)
    })
  })
  resizeObserver.observe(inner)
  // 兜底：TTL 到期强制自毁，防止意外长驻
  resizeObserverTimer = setTimeout(teardownResizeObserver, RESIZE_OBSERVER_TTL)
}

function teardownResizeObserver() {
  resizeObserver?.disconnect()
  resizeObserver = null
  if (resizeRaf) { cancelAnimationFrame(resizeRaf); resizeRaf = null }
  clearTimeout(resizeObserverTimer)
  resizeObserverTimer = null
  lastObservedSH = 0
}

function openChat(characterId) {
  if (!characterId) return
  if (characterId === chat.activeCharId) return chat.loadMessages(characterId)
  selectStandingCharacter(characterId)
  return chat.selectChar(characterId)
}

onMounted(async () => {
  const routedId = Number(route.params.id)
  await Promise.all([openChat(routedId), chat.loadCharacters(), loadUserAvatar(), settings.loadComfyConfig()])
  if (route.path !== chatViewPath) return
  if (!routedId) await openChat(chat.characters[0]?.id)
  if (route.path !== chatViewPath) return
  if (chat.activeCharId) loadSpeech(chat.activeCharId).catch(() => {})
  scheduleStore.fetchOverview(true) // silent: 获取日程概览用于 header 显示
  await nextTick()
  scrollToBottom(true)  // 首次加载强制滚底
  setupResizeObserver()  // 之后由 ResizeObserver 追底（图片加载等异步布局变化）
  if (routedId && chat.activeChar?.id === routedId && route.query.profile === '1') {
    openCharEditor()
    const query = { ...route.query }
    delete query.profile
    router.replace({ query })
  } else if (!isMobile) inputEl.value?.focus()
  setupMobileKeyboard()
  // selectChar 之后拉取实时好感度（避免被 selectChar 清空）
  fetchRealtimeAffinity()
  // 点击页面其他地方关闭撤回气泡
  window.addEventListener('click', dismissUndoBubble)
})

onUnmounted(() => {
  cancelImageScroll()
  clearTimeout(scrollTimer)
  teardownMobileKeyboard()
  teardownResizeObserver()
  window.removeEventListener('click', dismissUndoBubble)
})

let pendingCharSwitch = false

// 切角色：停 Observer + 隐藏容器，等消息加载完成后滚底
watch(() => chat.activeCharId, (id, oldId) => {
  stopSpeech()
  giftFailure.value = null
  if (id) loadSpeech(id).catch(() => {})
  if (id && id !== oldId) {
    cancelImageScroll()
    pendingCharSwitch = true
    userScrolledUp = false
    if (msgList.value) msgList.value.style.visibility = 'hidden'
    // 静默刷新日程，确保 header 显示最新状态
    scheduleStore.fetchOverview(true)
  }
})

// 新消息到达 → 自动滚底（监听 messages.length，窗口展开不影响）
let previousImageIds = new Set(chat.messages.filter(msg => msg.type === 'image_gen').map(msg => msg.id))
watch(() => chat.messages.length, (newLen) => {
  const imageIds = new Set(chat.messages.filter(msg => msg.type === 'image_gen').map(msg => msg.id))
  const hasNewImage = [...imageIds].some(id => !previousImageIds.has(id))
  previousImageIds = imageIds
  if (newLen === 0) return
  if (pendingCharSwitch) {
    // 切角色后消息加载完成：滚底 + 恢复可见
    setTimeout(() => {
      const el = msgList.value
      if (!el) return
      el.scrollTop = el.scrollHeight
      el.style.visibility = ''
      setTimeout(() => {
        const el2 = msgList.value
        if (!el2) return
        el2.scrollTop = el2.scrollHeight
        pendingCharSwitch = false
      }, 150)
    }, 50)
  } else {
    // 图片的第一次入场发生在占位气泡插入时，不能只在 loaded 后延长滚动。
    scrollToBottom(false, hasNewImage ? 600 : 0)
  }
})
// 表情包是追加到当前分句气泡上的，不改变 messages.length；单独监听贴图数量触发滚底
watch(
  () => {
    const last = chat.messages[chat.messages.length - 1]
    return `${last?.sticker_images?.length || 0}:${last?.content ? 1 : 0}`
  },
  () => {
    if (pendingCharSwitch) return
    scrollToBottom()
  }
)

// 候选词出现时平滑滚底（此时 streaming 已结束，scrollTo 不与气泡插入竞争）
watch(() => chat.guesses, (val) => {
  if (val) { nextTick(() => scrollToBottom()) }
})

function pickGuess(text) {
  if (!text) return
  inputText.value = text
  chat.guesses = null
  inputEl.value?.focus()
}

function messageMenuContext(msg) {
  const list = chat.messages
  const last = msg.raw_id == null ? -1 : list.findLastIndex(m => m.raw_id === msg.raw_id)
  const turn = latestReplyTurn.value
  return {
    mine: msg.role === 'user' && last >= 0,
    newest: !list.slice(last + 1).some(m => m.role === 'user'),
    laterCount: list.length - last - 1,
    busy: chat.streaming,
    cutFrom: () => chat.cutFrom(msg.raw_id),
    regenerate: msg.role === 'assistant' && !msg.is_proactive && turn != null && msg.raw_id > turn
      ? () => chat.regenerateReply(turn, imageGenMode.value)
      : null,
  }
}

const latestReplyTurn = computed(() => {
  const list = chat.messages
  const user = list.findLast(m => m.role === 'user' && m.raw_id != null)
  return user && list.some(m => m.role === 'assistant' && m.raw_id > user.raw_id) ? user.raw_id : null
})

// 切换箭头挂在这一轮最后一个角色气泡下面；回复被删掉还没重新生成时挂在用户消息下面
const replyVersionAnchors = computed(() => {
  const lastItemOfTurn = new Map()
  let turn = null
  for (const item of flatItems.value) {
    const msg = item.msg
    if (!msg) continue
    const info = msg.raw_id != null ? chat.replyVersions[msg.role === 'user' ? msg.raw_id : turn] : null
    if (msg.role === 'user' && msg.raw_id != null) {
      turn = msg.raw_id
      if (info?.index < 0) lastItemOfTurn.set(turn, item.id)
    } else if (msg.role === 'assistant' && turn != null && info?.versions.length > 1) lastItemOfTurn.set(turn, item.id)
  }
  return new Map([...lastItemOfTurn].map(([turnId, itemId]) => [itemId, turnId]))
})

const replyVersionLabel = turn => formatReplyVersion(chat.replyVersions[turn])
const canStepReplyVersion = (turn, step) => replyVersionAt(chat.replyVersions[turn], step) != null

async function stepReplyVersion(turn, step) {
  const revisionId = replyVersionAt(chat.replyVersions[turn], step)
  if (chat.streaming || revisionId == null) return
  const firstLater = chat.messages.findIndex(m => m.role === 'user' && m.raw_id > turn)
  if (firstLater >= 0) {
    const ok = await confirmFn({
      title: '换成这个版本',
      message: `之后的 ${chat.messages.length - firstLater} 条消息会被删除，相关的图片和记忆也会一起清理。`,
      okText: '删除',
      danger: true,
    })
    if (!ok) return
  }
  try {
    await chat.restoreReplyVersion(revisionId)
  } catch (err) {
    toastFn?.(err.message || '切换失败', 'error')
  }
}

// ── 长按发送按钮 → 撤回气泡 ──
const showUndoBubble = ref(false)
let pressTimer = null
let longPressFired = false
const sendDisabled = computed(() => !inputText.value.trim() || chat.streaming)

function onSendPressStart() {
  // 流式中不允许长按（正在发送消息），仅输入为空时可以
  if (chat.streaming) return
  if (!chat.messages.length) return
  longPressFired = false
  pressTimer = setTimeout(() => {
    longPressFired = true
    showUndoBubble.value = true
  }, 600)
}

function onSendPressEnd() {
  clearTimeout(pressTimer)
  pressTimer = null
}

function onSendClick() {
  if (sendDisabled.value) return
  if (longPressFired) {
    // 长按刚触发，忽略本次 click（由 mouseup/touchend 之后的浏览器 click 事件产生）
    longPressFired = false
    return
  }
  if (showUndoBubble.value) {
    // 气泡已显示，点击发送按钮 = 关闭气泡
    showUndoBubble.value = false
    return
  }
  send()
}

function dismissUndoBubble(e) {
  // 忽略来自发送按钮区域的点击（由 onSendClick 统一处理）
  if (e && e.target.closest('.send-btn')) return
  showUndoBubble.value = false
}

async function undoLastRound() {
  showUndoBubble.value = false
  const ok = await confirmFn({
    title: '撤回对话',
    message: '确定撤回上一轮对话吗？\n你最后一条消息和角色的回复都会被删除。\n\n💡 提示：长按发送键可快速撤回。',
    okText: '撤回',
  })
  if (!ok) return
  try {
    await chat.undoLastRound()
    await scrollToBottom(true)
  } catch (err) {
    toastFn(err.message, 'error')
  }
}

async function send() {
  if (sendDisabled.value) return
  const text = inputText.value.trim()
  if (!text) return
  inputText.value = ''
  userScrolledUp = false  // 用户主动发送 → 强制跟随
  await chat.sendMessage(text, imageGenMode.value)
  await scrollToBottom(true)
}

function renderContent(text) {
  if (!text) return ''
  // <br> 必须在 HTML 转义之前剥离——转义后 < 变成 &lt;，正则无法匹配
  return text.replace(/<br\s*\/?>/gi, '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/`([^`]+)`/g,'<code>$1</code>')
    .replace(/\n/g,'<br>')
}
</script>

<style scoped>
.hide-private-narration .narration-row { display: none; }
.chat-narration {
  position: relative;
  align-self: center;
  box-sizing: border-box;
  max-inline-size: 44em;
  min-inline-size: 0;
  margin-block: 5px;
  padding-inline: 13px 3px;
  color: var(--dialogue-ink);
  font-family: 'Songti SC', 'Noto Serif CJK SC', 'SimSun', 'Moon Stars Kai', serif;
  font-size: var(--fs-md);
  font-style: italic;
  line-height: 1.7;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.chat-narration::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: .35em;
  inline-size: 3px;
  block-size: 1em;
  border-radius: 2px;
  background: var(--chat-narration-mark);
}
.chat-standard { display: flex; flex-direction: column; flex: 1; min-height: 0; }
.chat-standing-desktop { flex-shrink: 0; }
.chat-standing-icon { width: 18px; height: 18px; flex-shrink: 0; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.chat-mode-enter-active, .chat-mode-leave-active { transition: opacity .3s var(--ease-standard); }
.chat-mode-enter-from, .chat-mode-leave-to { opacity: 0; }
@media (max-width: 767px) { .chat-standing-desktop { display: none; } }

.chat-view { flex:1; display:flex; flex-direction:column; height:100vh; height:100dvh; overflow:hidden; background:transparent; position:relative; }

/* ── 角色自定义聊天背景层（位于内容之下，随 activeChar.chat_bg_path 切换）── */
.chat-bg {
  position: absolute; inset: 0;
  background-size: cover; background-position: center;
  pointer-events: none;
}
/* 可读性遮罩：以主题底色半透明罩住图片，保证气泡外文字可读 */
.chat-bg-veil {
  position: absolute; inset: 0;
  background: color-mix(in srgb, var(--bg-primary) 52%, transparent);
  pointer-events: none;
}
/* 内容层抬到背景层之上（同为定位元素后按 DOM 顺序绘制） */
.chat-header, .message-list, .guesses-row, .input-area { position: relative; }
.empty-state { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:12px; }
.empty-icon { font-size:56px; }
.empty-state h2 { font-size:18px; color:var(--text-secondary); font-weight:400; }

/* ── 毛玻璃顶部栏 ── */
.chat-header {
  z-index: 2;
  flex-shrink: 0;
  padding:14px 24px;
  border-bottom: 1px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  display:flex; align-items:center; justify-content:space-between;
}
.chat-title { font-size:16px; font-weight:600; color:var(--text-bright); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* ── 移动端返回按钮（← 箭头） ── */
.btn-mobile-back {
  width: 44px; height: 44px; flex-shrink: 0;
  margin-right: 8px;
  background: transparent;
}

.btn-header-settings {
  width:32px; height:32px; border-radius:10px;
  border:1px solid var(--glass-border);
  color:var(--text-secondary); font-size:16px; cursor:pointer;
  display:flex; align-items:center; justify-content:center;
  transition: all 0.2s ease;
}
.btn-header-settings:hover { color:var(--text-bright); border-color:var(--accent); }

.message-list {
  flex:1; overflow-y:auto; padding:16px 24px;
  background: transparent;
}

.msg-list-inner {
  display:flex; flex-direction:column; gap:4px;
}

.load-older { text-align:center; padding:8px 0; font-size:12px; color:var(--text-secondary); user-select:none; }
.load-older-hint { opacity:0.6; }

.time-divider { text-align:center; padding:16px 0 8px; font-size:12px; color:var(--text-secondary); user-select:none; }

/* ── 消息气泡保持不变 ── */
.message { display:flex; margin:3px 0; align-items:flex-start; gap:8px; }
.message.user { flex-direction:row-reverse; }
.message.assistant { flex-direction:row; }

.msg-avatar {
  position: relative;
  width:42px; height:42px; border-radius:50%; flex-shrink:0;
  display:flex; align-items:center; justify-content:center;
  transition: opacity 0.15s;
}
/* 头像图片：填满圆形容器，圆角随容器 */
.avatar-img {
  width:100%; height:100%; object-fit:cover;
  border-radius:inherit; display:block;
}
.msg-avatar.clickable {
  cursor: pointer;
}
.msg-avatar.clickable:hover {
  opacity: 0.85;
  box-shadow: 0 0 0 2px rgba(255,255,255,0.4);
}
.msg-hide-avatar .msg-avatar { visibility: hidden; }
.msg-avatar > .avatar-fallback {
  width: 100%; height: 100%;
  border-radius: inherit;
  background: var(--accent);
  font-size: 14px;
}

.msg-bubble {
  max-width:75%; padding:10px 14px; border-radius:8px;
  font-size:14px; line-height:1.6; word-break:break-word;
}
.msg-bubble.has-speech {
  max-width:min(75%, calc(100% - 102px));
  margin-right:52px;
}
/* 赛璐璐漫画格气泡：尖角朝向说话方 + 描边 + 微硬阴影 */
.message.user .msg-bubble {
  background: linear-gradient(135deg, var(--accent), var(--accent-hover));
  color:#fff; border:none;
  border-radius: 14px 4px 14px 14px;
  box-shadow: 0 2px 0 rgba(0, 0, 0, 0.16), var(--shadow-glow);
}
.message.assistant .msg-bubble {
  background:var(--bg-secondary); color:var(--text-primary);
  border-radius: 4px 14px 14px 14px;
  box-shadow: var(--shadow-hard-sm);
}

/* 打字指示器：6 个圆点依次变色的 wave 动画 */
.typing-dots { overflow: visible; flex-shrink: 0; }
.typing-dots .dot {
  fill: #fff; animation: dotBlink 1.2s ease-in-out infinite;
}
.typing-dots .dot-0 { animation-delay: 0.00s; }
.typing-dots .dot-1 { animation-delay: 0.10s; }
.typing-dots .dot-2 { animation-delay: 0.20s; }
.typing-dots .dot-3 { animation-delay: 0.30s; }
.typing-dots .dot-4 { animation-delay: 0.40s; }
.typing-dots .dot-5 { animation-delay: 0.50s; }

@keyframes dotBlink {
  0%, 20%, 100% { fill: #fff; }
  40%, 60% { fill: #aaa; }
}

.msg-text { font-size:14px; line-height:1.6; }
/* 表情包独立气泡：高度固定 140px，宽度随图片比例自适应，柔和圆角白底 */
.msg-sticker-bubble {
  height:140px; width:auto; padding:0; border-radius:8px; overflow:hidden; flex-shrink:0;
  background:var(--glass-bg); border:none; box-sizing:border-box;
}
.message.user .msg-sticker-bubble, .message.assistant .msg-sticker-bubble {
  background:var(--glass-bg); border:none;
}
.msg-sticker-bubble .msg-sticker-img { height:140px; width:auto; object-fit:contain; border-radius:8px; background:transparent; padding:0; display:block; }
.msg-text :deep(code) { background:rgba(0,0,0,0.2); padding:2px 6px; border-radius:4px; font-size:13px; }
.msg-text :deep(strong) { font-weight:600; }

/* ── 强制生图开关 ── */
.force-img-wrap {
  position: relative;
}
.force-img-toggle {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; flex-shrink: 0;
  border-radius: 12px; cursor: pointer;
  background: var(--glass-bg-strong);
  border: 1.5px solid var(--glass-border);
  font: inherit; color: inherit; padding: 0;
  -webkit-tap-highlight-color: transparent; user-select: none;
  transition: all 0.25s ease;
  opacity: 0.5;
}
.force-img-icon { font-size: 18px; line-height: 1; transition: transform 0.25s ease; }
.force-img-toggle:hover { opacity: 0.8; border-color: rgba(var(--accent-rgb), 0.3); }
.force-img-toggle.active {
  opacity: 1;
  background: linear-gradient(135deg, rgba(var(--accent-rgb), 0.15) 0%, rgba(208, 110, 94, 0.15) 100%);
  border-color: var(--accent-light);
  box-shadow: var(--focus-ring), 0 0 16px rgba(var(--accent-rgb), 0.08);
}
.force-img-toggle.active .force-img-icon { transform: scale(1.1); }
.force-img-toggle.off {
  opacity: 0.55;
  background: var(--glass-bg);
  border-color: var(--border);
  box-shadow: none;
}
.force-img-toggle.off:hover { opacity: 0.75; border-color: var(--border-strong); }
.force-img-toggle.off .force-img-icon { transform: scale(0.92); }

.force-img-tip {
  position: absolute;
  bottom: calc(100% + 18px);
  left: calc(50% + 10px);
  transform: translateX(-50%);
  white-space: nowrap;
  padding: 6px 14px;
  font-size: 12px; font-weight: 500;
  color: var(--text-bright);
  background: var(--popover-bg);
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  pointer-events: none;
}
.force-img-tip.is-mobile {
  left: calc(50% + 20px);
}

/* ── @memory 回想状态条（Memory v3 阶段二）：毛玻璃小胶囊，贴候选词行上方 ── */
.recall-status {
  display: flex; align-items: center; gap: 7px;
  margin: 0 24px 6px;
  padding: 6px 12px;
  width: fit-content;
  font-size: 12.5px;
  color: var(--text-secondary);
  background: var(--glass-bg);
  border: 1.5px solid var(--glass-border);
  border-radius: var(--radius-full);
  backdrop-filter: blur(8px);
}
.recall-status-spinner { flex-shrink: 0; }

/* ── 回复候选词（AI 猜想用户回复）── */
.guesses-row {
  display: flex; align-items: center; gap: 8px;
  padding: 4px 24px 8px;
  flex-wrap: wrap;
}
/* 候选词进入/离开：仅 opacity 过渡，不触发布局合成层竞争 */
.guesses-fade-enter-active,
.guesses-fade-leave-active {
  transition: opacity 0.2s ease;
}
.guesses-fade-enter-from,
.guesses-fade-leave-to {
  opacity: 0;
}
.guess-prefix {
  font-size: 13px;
  flex-shrink: 0;
}
.guess-pill {
  padding: 6px 14px;
  font-size: 13px; line-height: 1.4;
  border-radius: 18px;
  border: 1.5px solid var(--glass-border);
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--text-primary);
  cursor: pointer;
  white-space: normal; word-break: break-word;
  transition: all 0.15s ease;
  flex-shrink: 0;
  user-select: none;
}
.guess-pill:hover {
  border-color: var(--accent-light);
  background: rgba(var(--accent-rgb), 0.08);
  transform: translateY(-1px);
  box-shadow: 0 2px 10px rgba(var(--accent-rgb), 0.12);
}
.guess-pill:active {
  transform: scale(0.96);
}

/* ── 毛玻璃输入区 ── */
.input-area {
  padding:8px 24px;
  padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  border-top: 1px solid var(--glass-border);
  display:flex; gap:10px; align-items:flex-end;
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}
.chat-input {
  flex:1; min-height:40px; max-height:120px; padding:10px 14px; font-size:14px;
  background: var(--bg-secondary);
  border-radius: 14px; color:var(--text-bright); outline:none; resize:none;
  overflow: hidden; caret-color: var(--accent);
  transition: border-color 0.2s ease, box-shadow 0.3s ease, background 0.2s ease;
}
.chat-input::placeholder { color: var(--text-secondary); opacity: 0.5; }
.chat-input:hover { border-color: rgba(var(--accent-rgb), 0.35); }
.chat-input:focus {
  background: var(--bg-secondary);
  border-color: var(--accent-light);
  box-shadow:
    0 0 0 4px rgba(var(--accent-rgb), 0.10),
    0 0 24px rgba(var(--accent-rgb), 0.08),
    inset 0 0 10px rgba(var(--accent-rgb), 0.04);
}

/* ── 送礼按钮：圆形 + 振动 + 花样式 ── */
.gift-btn {
  width: 42px; height: 42px; flex-shrink: 0;
  border-radius: 50%;
  font-size: 0;
  background: linear-gradient(135deg, #f9c270 0%, var(--accent) 100%);
  color: #fff;
  border: none; padding: 0;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(249, 194, 112, 0.25);
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex; align-items: center; justify-content: center;
  user-select: none;
}
.gift-btn-icon { font-size: 20px; transition: transform 0.2s ease; }
.gift-btn:hover { transform: scale(1.08); box-shadow: 0 4px 16px rgba(249, 194, 112, 0.35); }
.gift-btn:hover .gift-btn-icon { transform: rotate(12deg) scale(1.1); }
.gift-btn:active { transform: scale(0.94); }
.gift-btn.is-disabled { opacity: 0.5; cursor: default; transform: none; box-shadow: none; }
.gift-btn.is-disabled .gift-btn-icon { transform: none; }

.gift-notice-row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 8px; margin: 10px 0 6px; font-size: 12px; }
.gift-notice {
  display: inline-flex; align-items: center; flex-wrap: wrap; justify-content: center; gap: 5px; padding: 3px 10px; border-radius: 10px;
  line-height: 1.6; color: var(--text-primary); background: var(--glass-bg);
  user-select: none;
  transition: filter 0.3s ease, opacity 0.3s ease;
}
.gift-notice-name { color: color-mix(in srgb, var(--accent) 70%, var(--text-primary)); font-weight: 600; }
.gift-notice-name.is-ring { color: color-mix(in srgb, var(--fun-gold) 55%, var(--text-primary)); }
.message.user .msg-bubble { transition: filter 0.3s ease, opacity 0.3s ease; }
.gift-notice-row.msg-unsent .gift-notice, .message.msg-unsent .msg-bubble { filter: grayscale(1); opacity: 0.75; }
.gift-caption { display: flex; justify-content: flex-end; padding-right: 50px; font-size: 12px; line-height: 26px; }
.gift-caption-muted { color: var(--text-secondary); }
.reply-versions { display: flex; align-items: center; gap: 2px; padding-left: 50px; font-size: 12px; line-height: 22px; color: var(--text-secondary); font-variant-numeric: tabular-nums; opacity: 0; transition: opacity 0.3s ease; }
.message:hover + .reply-versions, .reply-versions:hover, .reply-versions:focus-within, .reply-versions.is-revealed, .reply-versions.is-mine { opacity: 1; }
.reply-versions.is-mine { justify-content: flex-end; padding-left: 0; padding-right: 50px; }
.gift-retry { text-decoration: underline; text-underline-offset: 3px; }
.gift-caption-enter-active, .gift-caption-leave-active { transition: opacity 0.3s ease; }
.gift-caption-enter-from, .gift-caption-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .gift-notice, .message.user .msg-bubble, .gift-caption-enter-active, .gift-caption-leave-active { transition: none; }
}

/* ── 叫醒按钮（覆盖送礼按钮样式） ── */
.wake-btn {
  background: linear-gradient(135deg, #6ee7a0 0%, #22b573 100%);
  box-shadow: 0 2px 8px rgba(34, 181, 115, 0.25);
  /* 待机时每隔几秒抖一下，提示可以摇醒 */
  animation: wake-nudge 3s ease-in-out infinite;
}
.wake-btn:hover {
  box-shadow: 0 4px 16px rgba(34, 181, 115, 0.35);
}
.wake-shaking {
  animation: wake-shake 0.5s ease-in-out infinite;
}
@keyframes wake-shake {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-12deg); }
  50% { transform: rotate(12deg); }
  75% { transform: rotate(-8deg); }
}
/* 周期待机抖动：3s 一个周期，前 0.55s 抖动、其余时间静止 */
@keyframes wake-nudge {
  0%, 19%, 100% { transform: rotate(0deg); }
  3% { transform: rotate(-14deg) scale(1.08); }
  6% { transform: rotate(12deg) scale(1.08); }
  9% { transform: rotate(-9deg) scale(1.08); }
  13% { transform: rotate(7deg) scale(1.05); }
  16% { transform: rotate(-3deg) scale(1.02); }
}

/* ── 发送按钮：圆形 + 渐变 + 发光 + 启停缓动 ── */
.send-btn {
  width: 42px; height: 42px; flex-shrink: 0;
  border-radius: 50%;
  font-size: 0;
  background: var(--grad-brand);
  color: #fff;
  border: none; padding: 0;
  opacity: 1; cursor: pointer;
  box-shadow:
    0 2px 8px rgba(var(--accent-rgb), 0.22),
    0 0 0 0 rgba(var(--accent-rgb), 0);
  transition:
    opacity 0.35s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.35s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative; overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  user-select: none;
}
/* 发送图标 */
.send-icon { width: 18px; height: 18px; display: block; transition: transform 0.2s ease; }
.send-icon.sending circle { animation: dotPulse 1s ease-in-out infinite; }
.send-icon.sending circle:nth-child(2) { animation-delay: 0.15s; }
.send-icon.sending circle:nth-child(3) { animation-delay: 0.3s; }
@keyframes dotPulse { 0%, 60%, 100% { opacity: 0.3; } 30% { opacity: 1; } }

/* 脉冲波纹 */
.send-btn::after {
  content: '';
  position: absolute; inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(var(--accent-rgb), 0.25);
  opacity: 0;
  transition: opacity 0.3s ease, inset 0.3s ease;
}
.send-btn:not(.is-disabled):hover {
  box-shadow:
    0 4px 18px rgba(var(--accent-rgb), 0.35),
    0 0 32px rgba(var(--accent-rgb), 0.10);
  transform: scale(1.06);
}
.send-btn:not(.is-disabled):hover .send-icon { transform: translateX(1.5px); }
.send-btn:not(.is-disabled):hover::after {
  opacity: 1;
  inset: -8px;
}
.send-btn:not(.is-disabled):active {
  transform: scale(0.94);
  box-shadow: 0 1px 4px rgba(var(--accent-rgb), 0.2);
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}
/* 禁用态 — 渐变保留仅降透明度 + 收光，靠 transition 实现 0.35s 缓入缓出 */
.send-btn.is-disabled {
  opacity: 0.35;
  box-shadow: none;
}

/* ── 长按撤回气泡 ── */
.undo-bubble-btn {
  position: absolute;
  right: 5px;
  bottom: 72px;
  background: var(--popover-bg);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 10px 18px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-bright);
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.10), 0 1px 4px rgba(0, 0, 0, 0.04);
  z-index: 10;
  transition: background 0.2s ease, transform 0.15s ease;
  user-select: none;
}
.undo-bubble-btn:hover {
  background: var(--bg-hover);
  transform: translateY(-1px);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.13), 0 2px 8px rgba(0, 0, 0, 0.06);
}
.undo-bubble-btn:active {
  transform: scale(0.96);
}

.undo-bubble-enter-active { transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1); }
.undo-bubble-leave-active { transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1); }
.undo-bubble-enter-from { opacity: 0; transform: translateY(8px) scale(0.92); }
.undo-bubble-leave-to   { opacity: 0; transform: translateY(8px) scale(0.92); }

/* ── 毛玻璃角色设置面板 ── */
.settings-overlay { position:fixed; inset:0; background:transparent; display:flex; align-items:flex-start; justify-content:flex-end; z-index:1000; padding:60px 24px 0 0; }
.settings-panel {
  width:280px;
  background: var(--bg-secondary);
  border-radius:16px;
  border:1px solid var(--glass-border);
  box-shadow: 0 8px 32px rgba(0,0,0,0.14);
  overflow:hidden;
}

/* 设置面板滑入动画 */
.panel-slide-enter-active { transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
.panel-slide-leave-active { transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.panel-slide-enter-from { opacity:0; transform: translateX(16px); }
.panel-slide-leave-to   { opacity:0; transform: translateX(16px); }
.sph { padding:14px 16px; border-bottom:1px solid var(--glass-border); display:flex; align-items:center; justify-content:space-between; }
.sph span { font-size:14px; font-weight:600; color:var(--text-bright); }

.sp-section { padding:14px 16px; }
.sp-label { font-size:12px; color:var(--text-secondary); display:block; margin-bottom:10px; }
.avatar-row { display:flex; align-items:center; gap:14px; }
.avatar-preview { width:48px; height:48px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff; font-size:20px; font-weight:700; flex-shrink:0; }
.color-dot { width:22px; height:22px; border-radius:50%; border:2px solid transparent; cursor:pointer; padding:0; transition: border-color 0.15s, transform 0.15s; }
.color-dot:hover { transform:scale(1.15); }
.color-dot.active { border-color:var(--accent); transform:scale(1.15); }
.color-native { width:22px; height:22px; border:none; border-radius:50%; cursor:pointer; padding:0; background:transparent; }
.color-native::-webkit-color-swatch-wrapper { padding:0; }
.color-native::-webkit-color-swatch { border-radius:50%; border:none; }

.sp-divider { height:1px; background:var(--glass-border); margin:0 16px; }
.sp-divider-strong { height:2px; background:var(--border); margin:6px 16px; }
.sp-btn { display:block; width:100%; text-align:left; padding:12px 16px; border:none; border-radius:0; background:transparent; color:var(--text-primary); font-size:13px; font-weight:500; cursor:pointer; transition:background 0.15s ease; user-select:none; }
.sp-btn:hover { background:var(--tint-subtle); }
.sp-btn.is-disabled { opacity:0.4; cursor:not-allowed; }
.sp-btn-danger { color:var(--danger); }
.sp-btn-danger:hover:not(.is-disabled) { background:rgba(255, 77, 79, 0.06); }
.sp-btn-icon { width:16px; height:16px; vertical-align:middle; margin-right:6px; display:inline-block; }

/* ── 毛玻璃编辑弹窗 ── */

/* 编辑弹窗淡入缩放 */
.editor-fade-enter-active,
.editor-fade-leave-active { transition: opacity 0.3s var(--ease-standard), transform 0.3s var(--ease-standard); }
.editor-fade-enter-from { opacity:0; transform: scale(0.95); }
.editor-fade-leave-to   { opacity:0; transform: scale(0.95); }
.editor-header { padding:16px 20px; border-bottom:1px solid var(--glass-border); display:flex; align-items:center; justify-content:space-between; }
.editor-header span { font-size:15px; font-weight:600; color:var(--text-bright); }
.editor-close { width:32px; height:32px; font-size:20px; }
.editor-field { padding:12px 20px 0; display:flex; flex-direction:column; gap:6px; }
.editor-field label { font-size:13px; color:var(--text-secondary); }
.editor-input { padding:8px 12px; font-size:14px; background:var(--bg-secondary); border:1px solid var(--border); border-radius:8px; color:var(--text-bright); outline:none; transition: border-color 0.15s; }
.editor-input:focus { border-color:var(--accent); }
.editor-textarea { padding:10px 12px; font-size:13px; line-height:1.6; background:var(--bg-secondary); border:1px solid var(--border); border-radius:8px; color:var(--text-bright); outline:none; resize:vertical; font-family:inherit; }
.editor-textarea:focus { border-color:var(--accent); }
.editor-field-grow { flex:1; min-height:0; overflow:hidden; display:flex; flex-direction:column; }
.editor-field-grow .editor-textarea { flex:1; min-height:120px; resize:none; overflow-y:auto; }
.editor-actions { padding:16px 20px; border-top:1px solid var(--glass-border); display:flex; justify-content:flex-end; align-items:center; }
.editor-actions-right { display:flex; gap:10px; }

.avatar-preview.clickable { cursor:pointer; transition: opacity 0.15s; }
.avatar-preview.clickable:hover { opacity:0.85; }
.sp-btn-small { padding:6px 14px; font-size:12px; font-weight:500; border-radius:8px; border:1px solid var(--glass-border); background:var(--glass-bg-strong); color:var(--text-primary); cursor:pointer; margin-right:6px; transition: all 0.15s; text-align:center; user-select:none; }
.sp-btn-small:hover { border-color:var(--accent); }
.sp-btn-subtle { color:var(--text-secondary); border-color:transparent; background:transparent; }
.sp-btn-subtle:hover { color:var(--danger); border-color:transparent; }

/* ── 弹窗骨架已迁移至全局 .modal-*（styles/components.css）── */
.modal-wide { width: min(760px, 97vw); }

.modal-body {
  padding: 0px 22px 22px;
}

.modal-body-detail {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-body-detail .preview-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.modal-body-detail .prompt-textarea {
  flex: 1;
  min-height: 0;
  resize: none;
  overflow-y: auto;
  scrollbar-width: auto;
  scrollbar-color: var(--text-secondary) transparent;
}
.modal-body-detail .prompt-textarea::-webkit-scrollbar {
  width: 10px;
}
.modal-body-detail .prompt-textarea::-webkit-scrollbar-track {
  background: transparent;
}
.modal-body-detail .prompt-textarea::-webkit-scrollbar-thumb {
  background: var(--text-secondary);
  border-radius: 5px;
}
.modal-body-detail .prompt-textarea::-webkit-scrollbar-thumb:hover {
  background: var(--text-primary);
}

/* ── 详情编辑弹窗 ── */
.fl { font-size: 13px; font-weight: 600; color: var(--text-bright); display: block; margin-bottom: 4px; }

.detail-avatar-row { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
.detail-avatar {
  width: 64px; height: 64px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 26px; font-weight: 700; flex-shrink: 0;
}
.detail-avatar.clickable { cursor: pointer; transition: opacity 0.15s; }
.detail-avatar.clickable:hover { opacity: 0.85; }

/* ── 角色关系区块（详情内嵌） ── */
.detail-rel-section {
  margin-bottom: 16px;
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(var(--accent-rgb), 0.04);
  border: 1px solid rgba(var(--accent-rgb), 0.1);
}
.detail-rel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.detail-rel-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-bright);
  display: flex;
  align-items: center;
  gap: 6px;
}
/* detail-rel-btn 家族样式已收编至全局 components.css */
.detail-rel-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.detail-rel-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--tint-subtle);
  font-size: 12px;
}
.rel-from, .rel-to {
  font-weight: 600;
  color: var(--text-bright);
}
.rel-text {
  color: var(--accent);
  font-weight: 500;
  padding: 1px 8px;
  border-radius: 4px;
  background: rgba(var(--accent-rgb), 0.1);
}
.detail-rel-more {
  font-size: 12px;
  color: var(--accent);
  font-weight: 500;
  cursor: pointer;
  text-align: center;
  padding: 4px 0;
  transition: opacity 0.15s;
}
.detail-rel-more:hover {
  opacity: 0.7;
}
.detail-rel-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 18px 8px 8px;
  text-align: center;
}
.rel-empty-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  max-width: 360px;
}
.rel-empty-spinner {
  width: 14px; height: 14px;
  border: 2px solid rgba(var(--accent-rgb), 0.2);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: rel-spin 0.6s linear infinite;
}
@keyframes rel-spin {
  to { transform: rotate(360deg); }
}

/* ── 悬浮侧边栏 ── */
.detail-float {
  position: absolute;
  left: calc(50% + min(450px, 48.5vw) + 16px);
  top: 70px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 20px;
}
.float-card {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--side-panel-bg);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: var(--side-panel-border);
  box-shadow: 0 2px 16px rgba(0,0,0,0.06);
  transition: all 0.15s;
  width: 220px;
}
.float-card-toggle {
  justify-content: space-between;
  gap: 0;
}
.float-label {
  font-size: 11px; font-weight: 600; color: var(--text-secondary);
  white-space: nowrap;
}

/* ── 预览卡片 ── */
.preview-card {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 14px; padding: 18px;
}

.prompt-textarea { min-height: 500px; resize: vertical; font-family: inherit; }

/* 详情 input/textarea */
.modal-wide .prompt-textarea {
  padding: 12px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 1.7;
  color: var(--text-primary);
}

/* ── 操作栏 sticky footer ── */
.modal-footer {
  flex-shrink: 0;
  padding: 10px 22px 18px;
  border-top: 1px solid var(--glass-border);
  background: inherit;
}

.detail-actions {
  display: flex; align-items: center; margin-top: 0; gap: 10px;
}
.detail-actions-right { margin-left: auto; display: flex; gap: 10px; }

/* ── 弹窗动画 ── */
/* 弹窗动画已迁移至全局 animations.css */

/* ── 移动端空间优化 ── */
@media (max-width: 767px) {
  .chat-header { padding: 12px 16px; }
  .message-list { padding: 5px 10px; }
  .guesses-row { padding: 2px 10px 6px; gap: 4px; flex-wrap: nowrap; }
  .guess-prefix { display: none; }
  .guess-pill { padding: 4px 10px; font-size: 12px; max-width: 50%; min-width: 60px; flex: 1; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; }
  .input-area { padding: 8px 16px; padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px)); }

  /* 手机端编辑弹窗全屏 */
  .editor-header { padding-top: calc(16px + env(safe-area-inset-top, 0px)); }
  .editor-actions { padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)); }

  /* ── 详情弹窗移动端适配 ── */
  .modal-panel {
    width: 100vw;
    max-height: 100vh; max-height: 100dvh;
    border-radius: 0;
  }
  .modal-header {
    padding-top: calc(14px + env(safe-area-inset-top, 0px));
    padding-bottom: 14px;
    padding-left: calc(16px + env(safe-area-inset-left, 0px));
    padding-right: calc(16px + env(safe-area-inset-right, 0px));
  }
  .modal-header h3 {
    font-size: 16px;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-right: 8px;
  }
  .modal-close { flex-shrink: 0; }
  .modal-body {
    padding: 0 16px calc(16px + env(safe-area-inset-bottom, 0px));
  }

  .preview-card { padding: 14px; }

  .detail-avatar-row { gap: 10px; margin-bottom: 12px; }
  .detail-avatar { width: 52px; height: 52px; font-size: 22px; }

  /* 移动端详情工具栏 */
  .mobile-detail-toolbar {
    display: flex;
    gap: 4px;
    padding: 8px 8px;
    border-bottom: 1px solid var(--glass-border);
    background: var(--tint-faint);
    flex-shrink: 0;
  }
  .toolbar-item {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 7px 12px;
    border-radius: 8px;
    background: rgba(var(--accent-rgb), 0.08);
    color: var(--accent);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    flex: 1;
    justify-content: center;
    white-space: nowrap;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }
  .toolbar-item:active {
    background: rgba(var(--accent-rgb), 0.16);
  }
  .toolbar-item-toggle {
    cursor: default;
    justify-content: space-between;
    background: var(--tint-subtle);
    color: var(--text-secondary);
    font-weight: 500;
  }

  .detail-actions { flex-wrap: wrap; gap: 8px; }
  .detail-actions-right { margin-left: 0; flex-wrap: wrap; gap: 8px; }
  .modal-footer {
    padding: 8px 16px calc(12px + env(safe-area-inset-bottom, 0px));
  }
  .prompt-textarea { min-height: 350px; font-size: 16px; }
  .modal-wide .prompt-textarea { font-size: 16px; }
}

/* ── 印象弹窗 ── */
.impression-body {
  overflow-y: auto;
  flex: 1;
  padding: 0;
}
.impression-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.impression-header-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

/* 状态 */
.impression-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 0;
  color: var(--text-secondary);
  font-size: 14px;
  gap: 12px;
}
.impression-loading-spinner {
  width: 28px; height: 28px;
  border: 3px solid var(--tint-subtle);
  border-top-color: var(--accent, var(--accent));
  border-radius: 50%;
  animation: impression-spin 0.7s linear infinite;
}
@keyframes impression-spin { to { transform: rotate(360deg); } }
.impression-error-state { color: #e55; }
.impression-error-icon { font-size: 24px; }
.impression-empty-icon { font-size: 40px; opacity: 0.5; }
.impression-empty-text { font-size: 15px; color: var(--text-secondary); font-weight: 500; }
.impression-empty-hint { font-size: 13px; color: var(--text-secondary); }

/* 分组 */
.impression-group { margin-bottom: 16px; }
.impression-group-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding: 0 2px;
}
.impression-group-badge {
  width: 26px; height: 26px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  flex-shrink: 0;
}
.impression-group-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
}
.impression-group-count {
  font-size: 11px;
  color: var(--text-secondary);
  background: var(--tint-subtle);
  border-radius: 10px;
  padding: 0 7px;
  line-height: 18px;
  margin-left: auto;
}
.impression-add-btn {
  width: 24px; height: 24px;
  padding: 0;
  border-radius: 7px;
  border: 1px dashed currentColor;
  background: transparent;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.5;
  transition: opacity 0.15s;
  margin-left: 4px;
  user-select: none;
}
.impression-add-btn:hover { opacity: 1; }

/* 空组占位 */
.impression-empty-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border: 1.5px dashed var(--border);
  border-radius: 10px;
  background: var(--tint-faint);
}
.impression-empty-row-text {
  font-size: 13px;
  color: var(--text-secondary);
}
.impression-add-link {
  font-size: 13px;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 5px;
  transition: background 0.15s;
  text-decoration: none;
  user-select: none;
}
.impression-add-link:hover {
  background: var(--tint-subtle);
}

/* 卡片列表 */
.impression-card-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* 卡片 */
.impression-card {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  background: var(--bg-tertiary);
  border-radius: 10px;
  border-left: 3px solid var(--tint, #ccc);
  transition: all 0.2s ease;
  position: relative;
}
.impression-card:hover {
  background: var(--bg-hover);
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.impression-card-editing {
  flex-direction: column;
  background: var(--bg-tertiary);
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}

.impression-card-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.impression-card-text {
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-primary);
  word-break: break-word;
}
.impression-card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 置信度圆点 */
.impression-card-confidence {
  display: inline-flex;
  gap: 3px;
  align-items: center;
}
.impression-card-confidence .dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  transition: background 0.2s;
}
.impression-card-confidence .dot.on {
  background: var(--tint, #ccc);
  opacity: 0.8;
}
.impression-card-confidence .dot.off {
  background: var(--tint-subtle);
}

.impression-card-time {
  font-size: 11px;
  color: var(--text-secondary);
  margin-left: auto;
}

/* 操作按钮 */
.impression-card-actions {
  display: flex;
  gap: 2px;
  opacity: 0.55;
  transition: opacity 0.18s ease;
  flex-shrink: 0;
  padding-top: 2px;
}
.impression-card:hover .impression-card-actions {
  opacity: 1;
}
@media (max-width: 767px) {
  .impression-card-actions { opacity: 1; }
}
.impression-action-btn {
  width: 28px; height: 28px;
  padding: 0;
  border-radius: 7px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
  user-select: none;
}
.impression-action-btn:hover {
  background: var(--tint-subtle);
  color: var(--text-bright);
}
.impression-action-btn-danger:hover {
  background: rgba(255,77,79,0.1);
  color: var(--danger, #e55);
}

/* 编辑模式 */
.impression-edit-textarea {
  width: 100%;
  padding: 8px 10px;
  font-size: 13px;
  line-height: 1.5;
  border: 1.5px solid var(--border);
  border-radius: 8px;
  background: var(--bg-secondary);
  color: var(--text-bright);
  outline: none;
  resize: vertical;
  font-family: inherit;
  transition: border-color 0.15s;
  box-sizing: border-box;
}
.impression-edit-textarea:focus {
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb),0.12);
}
.impression-edit-actions {
  display: flex;
  gap: 6px;
  justify-content: flex-end;
}
.impression-btn {
  padding: 6px 14px;
  border-radius: 7px;
  border: 1px solid transparent;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
  user-select: none;
}
.impression-btn.is-disabled { opacity: 0.5; cursor: not-allowed; }
.impression-btn-cancel {
  border-color: var(--border);
  background: transparent;
  color: var(--text-secondary);
}
.impression-btn-cancel:hover { background: var(--tint-subtle); }
.impression-btn-save {
  color: white;
  border: none;
}
.impression-btn-save:hover { filter: brightness(1.08); }

@media (max-width: 767px) {
  .impression-card { padding: 8px 10px; }
  .impression-content { flex-direction: column; }
  .impression-right { width: 100% !important; border-left: none; border-top: 1px solid var(--border); padding: 14px 0 0; min-width: 0; }
}

/* ── 印象双栏布局 ── */
.impression-content {
  display: flex;
  gap: 0;
  flex: 1;
  min-height: 0;
}
.impression-left {
  flex: 1;
  min-width: 0;
  padding: 8px 20px 16px;
  overflow-y: auto;
}
.impression-right {
  width: 240px;
  min-width: 240px;
  border-left: 1px solid var(--border);
  padding: 8px 18px 16px;
  overflow-y: auto;
  background: var(--tint-faint);
}

/* ── VAD 条形图 ── */
.vad-section-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 12px;
}
.vad-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 24px 0;
  font-size: 13px;
  color: var(--text-secondary);
}
.vad-empty-hint {
  font-size: 11px;
  color: var(--text-secondary);
}
.vad-bar-group {
  margin-bottom: 10px;
}
.vad-bar-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 3px;
}
.vad-bar-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.vad-bar-end {
  font-size: 10px;
  color: var(--text-secondary);
  white-space: nowrap;
  min-width: 28px;
  line-height: 1;
}
.vad-bar-end-left { text-align: right; }
.vad-bar-end-right { text-align: left; }
.vad-bar-track {
  flex: 1;
  height: 6px;
  background: var(--tint-subtle);
  border-radius: 3px;
  position: relative;
  overflow: visible;
}
.vad-bar-fill {
  position: absolute;
  left: 0; top: 0; bottom: 0;
  background: linear-gradient(90deg, #6366f1, #a78bfa, var(--accent));
  border-radius: 3px;
  transition: width 0.4s ease;
}
.vad-bar-dot {
  position: absolute;
  top: 50%; transform: translate(-50%, -50%);
  width: 10px; height: 10px;
  background: white;
  border: 2px solid #6366f1;
  border-radius: 50%;
  box-shadow: 0 0 0 2px rgba(99,102,241,0.15);
}

/* ── 主导情绪 ── */
.vad-dominant {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 14px 0 10px;
  padding: 8px 10px;
  background: rgba(99,102,241,0.06);
  border-radius: 8px;
}
.vad-dominant-label {
  font-size: 11px;
  color: var(--text-secondary);
}
.vad-dominant-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.vad-emotion-tag {
  font-size: 12px;
  font-weight: 600;
  color: #6366f1;
  background: rgba(99,102,241,0.08);
  padding: 2px 10px;
  border-radius: 10px;
  white-space: nowrap;
}

/* ── 好感度 ── */
.affinity-section {
  margin-top: 6px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
}
.affinity-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.affinity-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
}
.affinity-value {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-bright);
  font-variant-numeric: tabular-nums;
}
.affinity-tag {
  font-size: 11px;
  color: var(--accent);
  background: rgba(var(--accent-rgb),0.08);
  padding: 1px 8px;
  border-radius: 10px;
  margin-left: auto;
}
/* ── 好感度爱心 ── */
.affinity-hearts {
  display: flex;
  gap: 4px;
  justify-content: center;
}
.affinity-heart {
  width: 36px;
  height: 34px;
  position: relative;
  transition: transform 0.2s ease;
}
.affinity-heart.filled {
  transform: scale(1.06);
}
.affinity-heart .heart-svg {
  width: 100%;
  height: 100%;
}
.affinity-heart .heart-bg {
  fill: none;
  stroke: var(--border-strong);
  stroke-width: 1.2;
}
.affinity-heart .heart-fg {
  fill: #e05a7a;
}
.affinity-heart.filled .heart-fg {
  fill: #e0245e;
}
.affinity-heart.half .heart-fg {
  fill: #f0889e;
}

/* ── 好感度最近变化 ── */
.affinity-change {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}
.affinity-change-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.affinity-change-label {
  font-size: 11px;
  color: var(--text-secondary);
}
.affinity-change-delta {
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.affinity-change-delta.delta-up { color: #e05a7a; }
.affinity-change-delta.delta-down { color: #6366f1; }
.affinity-change-reason {
  margin-top: 4px;
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 1.5;
  font-style: italic;
}

/* ── 实时显示开关 ── */

/* ── Header 实时好感度 ── */
.chat-header-center { display: flex; flex-direction: column; gap: 0; flex: 1; min-width: 0; }
.chat-header-title-row { display: flex; align-items: center; gap: 8px; }
.chat-header-schedule {
  font-size: 11px; color: var(--accent);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  opacity: 0.75; margin-top: 2px;
}
.header-affinity { font-size: 14px; font-weight: 600; color: #e0245e; white-space: nowrap;display: flex;align-items: center; }
.affinity-heart-icon { vertical-align: middle; margin-right: 1px; flex-shrink: 0; }
.header-affinity-delta { font-size: 11px; font-weight: 500; margin-left: 4px; }
.header-affinity-delta.delta-up { color: #e0245e; }
.header-affinity-delta.delta-down { color: #4a90d9; }
.chat-header-right { display: flex; align-items: center; gap: 10px; min-width: 0; max-width: 65%; }
.header-reason {
  font-size: 11px; color: var(--text-secondary); font-style: italic;
  white-space: nowrap;
}

/* ── delta / reason roll 动画容器 ── */
.affinity-delta-wrap,
.affinity-reason-wrap { position: relative; display: inline-block; vertical-align: bottom; }
.affinity-reason-wrap { cursor: pointer; text-align: left; touch-action: manipulation; min-width: 0; overflow: hidden; }
.header-reason { display: block; overflow: hidden; text-overflow: ellipsis; }
.btn-header-settings { flex-shrink: 0; }

/* ── roll Transition ── */
.roll-enter-active { animation: roll-in 0.2s ease; }
.roll-leave-active  { animation: roll-out 0.2s ease; position: absolute; left: 0; top: 0; }
@keyframes roll-out { from { transform: translateY(0);    opacity: 1; } to { transform: translateY(-120%); opacity: 0; } }
@keyframes roll-in  { from { transform: translateY(120%); opacity: 0; } to { transform: translateY(0);     opacity: 1; } }
@media (max-width: 768px) {
  .chat-header-schedule { font-size: 10px; max-width: 50vw; }
  .header-affinity { font-size: 12px; }
  .header-affinity-delta { font-size: 10px; }
  .chat-header-right { max-width: 40vw; }
  .affinity-reason-wrap { min-width: 0; overflow: hidden; }
  .header-reason {
    display: block;
    max-width: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .btn-header-settings { flex-shrink: 0; }
}

:global(.linshe-modal.impression-modal) { width: min(720px, 96vw); max-height: 68vh; }
.impression-body { padding: 16px; min-height: 0; }
@media (max-width: 767px) { :global(.linshe-modal.impression-modal) { height: 100%; max-height: 100%; } }
</style>
