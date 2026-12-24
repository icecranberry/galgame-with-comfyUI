<template>
  <div class="tavern-view" @scroll="onScroll">
    <div class="page-header" :class="{ 'header-hidden': isMobile && !headerVisible }">
      <h2 @click="isMobile && toggleMobileSidebar?.()" :class="{ 'is-clickable': isMobile }">酒馆</h2>
    </div>

    <ClothingLibraryModal v-model="myWardrobe" character-id="user" display-name="我" :nickname="userNicknameInput" scene-label="我的临时造型"
      :base-prompt="userAppearanceInput" :current-appearance="userAppearanceInput" @applied="applyLook($event.appearance)" />
    <linshe-modal v-model="showProfileEditor" title="编辑资料" :close-disabled="profileSaving">
      <form id="tavern-profile-form" class="profile-edit-form" @submit.prevent="saveProfile">
        <label class="profile-edit-field"><span>称呼</span><linshe-input v-model="userNicknameInput" :disabled="profileSaving" placeholder="给自己起个名字" /></label>
        <label class="profile-edit-field"><span>性别</span><linshe-input v-model="userGenderInput" :disabled="profileSaving" placeholder="男 / 女 / ..." /></label>
        <label class="profile-edit-field"><span>外观描述</span><linshe-input v-model="userAppearanceInput" :disabled="profileSaving" type="textarea" :rows="4" placeholder="外观描述越紧密越不容易和其他角色串，示例：小明（←改成你的名字）来自原创角色，小明（←改成你的名字）是长着金色头发的贫乳大小姐，穿着白色蕾丝洛丽塔" /></label>
        <div class="profile-appearance-actions">
          <linshe-button size="sm" :disabled="profileSaving || applyingLook" @click="showProfileRefine = true">修正外观</linshe-button>
          <linshe-button size="sm" :disabled="profileSaving || !userAppearanceInput.trim() || applyingLook" @click="myWardrobe = true">衣服库试穿</linshe-button>
          <linshe-button v-if="hasLook" size="sm" variant="ghost" :disabled="profileSaving || applyingLook" @click="applyLook('')">还原我的造型</linshe-button>
        </div>
        <label class="profile-edit-field"><span>其他</span><linshe-input v-model="userPersonaInput" :disabled="profileSaving" type="textarea" :rows="4" placeholder="性格、身份、经历等补充信息" /></label>
        <div class="profile-edit-field profile-participation">
          <span id="profile-participation-label">允许我参与朋友圈多人匹配、媒体发帖和报道</span>
          <linshe-switch v-model="joinMomentsAndMediaInput" :disabled="profileSaving" aria-labelledby="profile-participation-label" />
        </div>
      </form>
      <template #footer>
        <linshe-button variant="secondary" :disabled="profileSaving" @click="showProfileEditor = false">取消</linshe-button>
        <linshe-button variant="primary" type="submit" form="tavern-profile-form" :loading="profileSaving">保存</linshe-button>
      </template>
    </linshe-modal>
    <AppearanceRefineModal
      v-model="showProfileRefine"
      character-id="user"
      :user-profile="{ nickname: userNicknameInput, gender: userGenderInput, appearance: userAppearanceInput, persona: userPersonaInput }"
      apply-text="应用到资料"
      apply-hint="保存资料后生效"
      @applied="userAppearanceInput = $event.appearance"
    />
    <section class="tavern-lobby" aria-label="我的酒馆">
      <div class="lobby-identity">
        <div class="user-avatar clickable" role="button" tabindex="0" aria-label="更换我的头像" :style="userAvatarStyle" @click="showUserAvatarPicker = true" @keydown.enter.prevent="showUserAvatarPicker = true" @keydown.space.prevent="showUserAvatarPicker = true">{{ userAvatar ? '' : '我' }}</div>
        <div class="lobby-profile" role="button" tabindex="0" aria-label="编辑个人资料" aria-describedby="lobby-participation" @click="openProfileEditor" @keydown.enter.prevent="openProfileEditor" @keydown.space.prevent="openProfileEditor">
          <div class="lobby-person">
            <div class="lobby-name-row">
              <h3 class="lobby-name">{{ userNickname || '给自己起个名字' }}</h3>
              <span id="lobby-participation" class="lobby-participation" :class="{ 'is-active': userJoinMomentsAndMedia }" role="img" :aria-label="participationStatus" :title="participationStatus">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                  <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
                  <path d="M7.4 7.4a6.5 6.5 0 0 0 0 9.2m9.2 0a6.5 6.5 0 0 0 0-9.2M4.6 4.6a10.5 10.5 0 0 0 0 14.8m14.8 0a10.5 10.5 0 0 0 0-14.8" />
                  <path class="participation-slash" d="M3 3l18 18" />
                </svg>
              </span>
            </div>
            <span v-if="userGender" class="lobby-gender">{{ userGender }}</span>
          </div>
          <p class="lobby-appearance" :title="userAppearance">{{ userAppearance || '点击补充外观描述' }}</p>
        </div>
      </div>
    <div class="relation-entry-row">
      <div ref="lifeGroup" class="tavern-feature-group tavern-life-group" role="group" aria-label="酒馆生活">
        <div class="relation-entry" role="button" tabindex="0" @click="showUserRelationGraph = true" @keydown.enter.prevent="showUserRelationGraph = true" @keydown.space.prevent="showUserRelationGraph = true">
          <div class="relation-entry-icon"><TavernEntryIcon name="relations" /></div>
          <div class="relation-entry-text">
            <span class="relation-entry-title">我的关系图</span>
          </div>
        </div>
        <div class="relation-entry" role="button" tabindex="0" :title="cohabitationHint" @click="showCohabitation = true" @keydown.enter.prevent="showCohabitation = true" @keydown.space.prevent="showCohabitation = true">
          <div class="relation-entry-icon"><TavernEntryIcon name="dorm" /></div>
          <div class="relation-entry-text">
            <span class="relation-entry-title">宿舍安排</span>
            <span v-if="cohabitationRoomCount !== null" class="relation-entry-hint">{{ cohabitationRoomCount }} 间房</span>
          </div>
        </div>
        <div class="relation-entry" role="button" tabindex="0" @click="router.push('/photo-studio')" @keydown.enter.prevent="router.push('/photo-studio')" @keydown.space.prevent="router.push('/photo-studio')">
          <div class="relation-entry-icon"><TavernEntryIcon name="camera" /></div>
          <div class="relation-entry-text">
            <span class="relation-entry-title">照相馆</span>
          </div>
        </div>
        <div class="relation-entry" role="button" tabindex="0" :aria-label="lifeUnread ? '生活轨迹，' + lifeUnread + ' 条未读' : '生活轨迹'"
          @click="router.push('/tavern/life')" @keydown.enter.prevent="router.push('/tavern/life')" @keydown.space.prevent="router.push('/tavern/life')">
          <div class="relation-entry-icon">
            <TavernEntryIcon name="trail" />
            <Transition name="life-badge">
              <span v-if="lifeUnread" class="mailbox-badge life-badge" aria-hidden="true">{{ lifeUnread > 99 ? '99+' : lifeUnread }}</span>
            </Transition>
          </div>
          <div class="relation-entry-text"><span class="relation-entry-title">生活轨迹</span></div>
        </div>
        <div class="relation-entry" role="button" tabindex="0" @click="showMemorySky = true" @keydown.enter.prevent="showMemorySky = true" @keydown.space.prevent="showMemorySky = true">
          <div class="relation-entry-icon"><TavernEntryIcon name="sky" /></div>
          <div class="relation-entry-text"><span class="relation-entry-title">记忆星空</span></div>
        </div>
        <div class="relation-entry mailbox-card" role="button" tabindex="0" @keydown.enter.prevent="showMailbox = true" @keydown.space.prevent="showMailbox = true" @click="showMailbox = true">
          <div class="relation-entry-icon"><TavernEntryIcon name="mail" /></div>
          <div class="relation-entry-text"><span class="mailbox-label">信箱</span></div>
          <span v-if="mailboxUnread > 0" class="mailbox-badge">{{ mailboxUnread > 99 ? '99+' : mailboxUnread }}</span>
        </div>
        <div class="relation-entry backpack-card" role="button" tabindex="0" @keydown.enter.prevent="showBackpack = true" @keydown.space.prevent="showBackpack = true" @click="showBackpack = true">
          <div class="relation-entry-icon"><TavernEntryIcon name="pack" /></div>
          <div class="relation-entry-text"><span class="mailbox-label">背包</span></div>
          <span v-if="backpackChestReady" class="mailbox-badge backpack-dot" title="宝箱已就绪"></span>
        </div>
      </div>
    </div>
    </section>
      <div ref="configGroup" class="tavern-feature-group tavern-config-group" role="group" aria-label="创作配置">
        <div
          class="relation-entry" role="button" :tabindex="activeWorld ? 0 : -1"
          :class="{ 'is-disabled': !activeWorld }" :aria-disabled="!activeWorld"
          :title="activeWorld ? `管理「${activeWorldName}」的 SillyTavern 世界书` : '请先设置世界观'"
          @click="openLorebook" @keydown.enter.prevent="openLorebook" @keydown.space.prevent="openLorebook"
        >
          <div class="relation-entry-icon"><TavernEntryIcon name="lorebook" /></div>
          <div class="relation-entry-text">
            <span class="relation-entry-title"><span class="config-brand">SillyTavern</span> 世界书</span>
          </div>
          <svg class="relation-entry-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </div>
        <div class="relation-entry" role="button" tabindex="0" @click="openWorldSetting" @keydown.enter.prevent="openWorldSetting" @keydown.space.prevent="openWorldSetting">
          <div class="relation-entry-icon"><TavernEntryIcon name="world" /></div>
          <div class="relation-entry-text">
            <span class="relation-entry-title">世界观设置</span>
            <span class="relation-entry-hint" :title="activeWorldName">{{ activeWorldName || '未设置世界观' }}</span>
          </div>
          <svg class="relation-entry-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </div>
        <div class="relation-entry" role="button" tabindex="0" @click="showPromptPresets = true" @keydown.enter.prevent="showPromptPresets = true" @keydown.space.prevent="showPromptPresets = true">
          <div class="relation-entry-icon"><TavernEntryIcon name="presets" /></div>
          <div class="relation-entry-text">
            <span class="relation-entry-title"><span class="config-brand">SillyTavern</span> 预设</span>
          </div>

          <svg class="relation-entry-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </div>
      </div>

    <!-- ═══════════════════════════════════════════
         角色卡片网格
         ═══════════════════════════════════════════ -->
    <div class="section-title">角色 ({{ folderScopedCharacters.length }})</div>

    <!-- ═══════════════════════════════════════════
         文件夹筛选栏（单层分类：全部 / 未分类 / 各文件夹）
         ═══════════════════════════════════════════ -->
    <div v-if="folderFeatureReady" class="folder-bar">
      <div
        class="chip folder-chip"
        :class="{ active: folderFilter === 'all' }"
        role="button"
        tabindex="0"
        @click="folderFilter = 'all'"
        @keydown.enter.prevent="folderFilter = 'all'"
        @keydown.space.prevent="folderFilter = 'all'"
      >
        全部<span class="folder-chip-count">{{ chat.characters.length }}</span>
      </div>
      <div
        class="chip folder-chip"
        :class="{ active: folderFilter === 'uncategorized' }"
        role="button"
        tabindex="0"
        @click="folderFilter = 'uncategorized'"
        @keydown.enter.prevent="folderFilter = 'uncategorized'"
        @keydown.space.prevent="folderFilter = 'uncategorized'"
      >
        未分类<span class="folder-chip-count">{{ uncategorizedCount }}</span>
      </div>
      <div
        v-for="f in folders"
        :key="f.id"
        class="chip folder-chip"
        :class="{
          active: folderFilter === f.id,
          'is-dragging': dragFolderId === f.id,
          'is-drop-target': dragOverFolderId === f.id,
        }"
        draggable="true"
        role="button"
        tabindex="0"
        title="点击筛选，按住拖动可调整顺序"
        @click="folderFilter = f.id"
        @keydown.enter.prevent="folderFilter = f.id"
        @keydown.space.prevent="folderFilter = f.id"
        @dragstart="onFolderDragStart($event, f)"
        @dragover="onFolderDragOver($event, f)"
        @dragleave="onFolderDragLeave(f)"
        @drop.prevent="onFolderDrop($event, f)"
        @dragend="onFolderDragEnd"
      >
        <span class="folder-chip-name">{{ f.name }}</span>
        <span class="folder-chip-count">{{ folderCountOf(f.id) }}</span>
      </div>
      <div
        class="chip folder-chip folder-manage-entry"
        role="button"
        tabindex="0"
        @click="openTavernFolderManager()"
        @keydown.enter.prevent="openTavernFolderManager()"
        @keydown.space.prevent="openTavernFolderManager()"
      >
        分类管理
      </div>
    </div>

    <TransitionGroup name="char-pin" tag="div" class="char-grid" :class="{ stagger: gridStagger }">
        <!-- 表情包管理入口：永远在招募前 -->
        <div key="emoji-manage" class="char-card emoji-manage-card" @click="showEmojiManager = true">
          <div class="emoji-manage-icon">
            <svg viewBox="0 0 1024 1024" fill="currentColor" aria-hidden="true">
              <path d="M334.711467 160.290133a413.013333 413.013333 0 0 1 239.547733-48.674133 37.614933 37.614933 0 0 1-7.509333 74.683733A338.056533 338.056533 0 0 0 197.973333 567.022933a337.92 337.92 0 0 0 672.9728-42.5984v-37.546666a37.546667 37.546667 0 1 1 75.093334 0v37.751466a413.013333 413.013333 0 1 1-611.328-364.3392z" />
              <path d="M653.312 576.853333a37.546667 37.546667 0 0 1 59.938133 45.192534l-0.2048 0.273066-0.273066 0.341334-0.8192 1.024a141.585067 141.585067 0 0 1-11.946667 13.5168 261.12 261.12 0 0 1-34.679467 30.242133c-29.9008 21.777067-75.093333 44.714667-132.3008 44.714667-57.344 0-102.4-22.9376-132.437333-44.714667a261.256533 261.256533 0 0 1-43.895467-40.5504l-2.730666-3.208533-0.682667-1.024a19.0464 19.0464 0 0 0-0.341333-0.341334v-0.136533l-0.2048-0.136533a37.546667 37.546667 0 0 1 60.074666-45.056h0.068267l1.297067 1.6384a186.1632 186.1632 0 0 0 30.72 28.0576c21.572267 15.7696 51.541333 30.446933 88.064 30.446933 36.6592 0 66.628267-14.677333 88.2688-30.446933a186.026667 186.026667 0 0 0 30.583466-27.989334l1.297067-1.6384 0.2048-0.2048zM420.727467 374.237867a37.546667 37.546667 0 0 1 0 75.093333h-0.341334a37.546667 37.546667 0 0 1 0-75.093333h0.341334z m225.28 0a37.546667 37.546667 0 0 1 0 75.093333h-0.4096a37.546667 37.546667 0 0 1 0-75.093333h0.4096z m112.298666 0v-75.093334h-75.093333a37.546667 37.546667 0 0 1 0-75.093333h75.093333v-75.093333a37.546667 37.546667 0 0 1 75.093334 0v75.093333h75.093333a37.546667 37.546667 0 0 1 0 75.093333h-75.093333v75.093334a37.546667 37.546667 0 1 1-75.093334 0z" />
            </svg>
          </div>
          <span>表情包管理</span>
        </div>

      <div key="standing-manage" class="char-card emoji-manage-card standing-manage-card" role="button" tabindex="0" @click="showStandingManager = true" @keydown.enter.prevent="showStandingManager = true" @keydown.space.prevent="showStandingManager = true">
        <div class="emoji-manage-icon">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="10" r="6" />
            <circle cx="10" cy="9" r=".9" fill="currentColor" stroke="none" />
            <path d="m14 8.5 1.5 1M10 12.5q2 2 4 0" stroke-width="1.7" />
            <path d="M4 25v-2a7 7 0 0 1 7-7h2c4 0 5 4 8 4s5-3 5-6M8 24v4h10v-5M24 5h6M27 2v6" />
          </svg>
        </div>
        <span>立绘管理</span>
      </div>

      <div key="voice-manage" class="char-card emoji-manage-card" role="button" tabindex="0" @click="showVoiceLibrary = true" @keydown.enter.prevent="showVoiceLibrary = true" @keydown.space.prevent="showVoiceLibrary = true">
        <div class="emoji-manage-icon">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="12" y="3" width="8" height="16" rx="4" /><path d="M7 14v2a9 9 0 0 0 18 0v-2M16 25v4M11 29h10" /></svg>
        </div>
        <span>音色管理</span>
      </div>

      <!-- 招募卡片：管理入口之后 -->
      <div key="recruit" class="char-card recruit-card" @click="openRecruit">
        <div class="recruit-plus">+</div>
        <span>招募</span>
      </div>

      <!-- 角色卡片 -->
      <div
        v-for="c in visibleCharacters"
        :key="c.id"
        v-context-menu="{ menu: characterMenu, context: { character: c, openDetail: openCharDetail, openFolderManager: openTavernFolderManager } }"
        class="char-card"
        @click="openCharDetail(c)"
      >
        <!-- 左上角置顶按钮 -->
        <div
          class="char-pin-btn"
          :class="{ pinned: c.pinned, 'like-burst': burstKey === c.id }"
          role="button"
          tabindex="0"
          :title="c.pinned ? '取消置顶' : '置顶'"
          @click.stop="onPinClick(c)"
          @keydown.enter.prevent="onPinClick(c)"
          @keydown.space.prevent="onPinClick(c)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" :fill="c.pinned ? 'currentColor' : 'none'" :stroke="c.pinned ? 'none' : 'currentColor'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
        <div v-if="c.moments_disabled || c.proactive_disabled || c.events_disabled" class="char-card-badges">
          <span v-if="c.moments_disabled" class="char-status-dot dot-moments" title="不看ta的朋友圈"></span>
          <span v-if="c.proactive_disabled" class="char-status-dot dot-proactive" title="不主动聊天"></span>
          <span v-if="c.events_disabled" class="char-status-dot dot-events" title="不发生奇遇"></span>
        </div>
        <div
          class="char-card-avatar"
          :style="c.avatar_path ? { backgroundImage: `url(${c.avatar_path})`, backgroundSize:'cover', backgroundPosition:'center' } : { background: 'var(--accent)' }"
        >
{{ c.avatar_path ? '' : c.display_name.charAt(0) }}
</div>
        <div class="char-card-name">{{ c.display_name }}</div>
        <div class="char-card-foot">
          <span class="char-card-status" :class="c.message_count > 0 ? 'active' : 'idle'">
            {{ c.message_count > 0 ? `${c.message_count} 条消息` : '待唤醒' }}
          </span>
          <span v-if="c.relationship_count > 0" class="char-rel-badge" title="已设置角色关系">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="12" cy="17" r="3" />
              <line x1="9" y1="6" x2="11" y2="14" /><line x1="15" y1="6" x2="13" y2="14" />
            </svg>
            {{ c.relationship_count }}
          </span>
        </div>
        <div v-if="!(c.relationship_count > 0)" class="char-card-edit-row">
          <span class="char-card-edit" title="设置角色关系网">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="12" cy="17" r="3" />
              <line x1="9" y1="6" x2="11" y2="14" /><line x1="15" y1="6" x2="13" y2="14" />
            </svg>
            设置角色关系网
          </span>
        </div>
      </div>
    </TransitionGroup>

    <!-- 空状态：文件夹内无角色 -->
    <div v-if="!visibleCharacters.length" class="char-empty empty">
      <div class="empty-title">{{ emptyTitle }}</div>
      <div class="empty-hint">{{ emptyDesc }}</div>
    </div>

    <!-- ═══════════════════════════════════════════
         招募弹窗
         ═══════════════════════════════════════════ -->
    <linshe-modal :visible="recruit.show" title="招募新角色" wide :close-on-backdrop="false" @close="closeRecruit" panel-class="recruit-modal">
      <template #title>
        <div class="modal-heading-content">
              <h3>招募新角色</h3>
</div>
      </template>

      <Transition name="recruit-step">
        <div v-if="recruit.loading && recruit.task" class="recruit-search-status recruit-live-status" role="status" aria-live="polite">
          <span class="recruit-search-dot" :class="{ 'is-found': ['network', 'akasha'].includes(recruit.liveSource) }" aria-hidden="true"></span>
          <PersonaSourceStatus :source="recruit.liveSource" :pending="recruit.lookupHint" />
        </div>
      </Transition>
      <Transition name="recruit-step" mode="out-in">
        <!-- 步骤 0：输入描述 -->
        <div v-if="recruit.step === 'input'" key="input" class="modal-content-section" style="position:relative">
          <p id="recruit-hint" class="modal-hint">只需写下名字，酒馆便会替你发出招募帖。也可以说说你想遇见怎样的伙伴。</p>
          <linshe-input
            type="textarea"
            v-model="recruit.desc"
            data-modal-autofocus
            class="recruit-textarea"
            rows="4"
            aria-label="想招募的角色名字或描述"
            aria-describedby="recruit-hint"
            placeholder="例：安比·德玛拉（绝区零）/ 流萤，星穹铁道/ 御坂美琴《某科学的超电磁炮》/ 傲娇的猫娘女仆 / 金发双马尾大小姐，品学兼优，爱好摇滚，穿着涩谷辣妹风"
            :disabled="recruit.loading"
            @keydown.enter.exact="doGenerate"
          />
          <div class="modal-actions recruit-actions">
            <div class="recruit-import">
              已有sillytraven角色卡？
              <linshe-button
                variant="link" size="sm" touch-target :disabled="recruit.loading"
                title="导入 SillyTavern 角色卡（PNG / JSON）" aria-label="直接导入角色卡"
                @click="cardPicker?.querySelector('input')?.click()"
              >直接导入</linshe-button>
              <div ref="cardPicker" hidden>
                <linshe-input type="file" accept=".png,.json,image/png,application/json" :disabled="recruit.loading" @change="onCardSelected" />
              </div>
            </div>
            <div class="modal-actions-right">
              <linshe-button
                variant="primary"
                :disabled="!recruit.desc.trim() || recruit.loading"
                @click="doGenerate"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.1 6.4L20.5 12l-6.4 2.6L12 21l-2.1-6.4L3.5 12l6.4-2.6z" /></svg>
                {{ recruit.loading ? '正在酒馆招募...' : '招募角色' }}
              </linshe-button>
            </div>
          </div>
          <div v-if="recruit.error" class="gen-error">{{ recruit.error }}</div>
          <RecruitScanOverlay v-if="recruit.loading" :text="loadingTip" />
        </div>

            <!-- 步骤 1：预览确认 -->
      <div v-else-if="recruit.step === 'preview'" key="preview" class="modal-content-section" style="position:relative">
              <div class="preview-card">
                <div class="preview-name-row">
                  <linshe-input
                    v-model="recruit.result.display_name"
                    class="preview-name-input"
                    placeholder="角色名"
                  />
                  <linshe-input
                    v-model="recruit.result.name"
                    class="preview-name-input"
                    placeholder="英文名（英文/拼音，唯一）"
                  />
                </div>
                <div class="recruit-search-status" role="status" aria-live="polite">
                  <span class="recruit-search-dot" :class="{ 'is-found': recruit.searchContext.trim() }" aria-hidden="true"></span>
                  <AkashaSourceCredit v-if="recruit.result.source === 'akasha'" />
                  <template v-else>{{ recruit.searchContext.trim() ? '已从网络抓取到角色资料' : (recruit.result.source === 'card' ? '已使用导入的角色卡资料' : '未取得网络资料，已按设定与模型知识生成') }}</template>
                </div>
                <Transition name="recruit-step">
                  <div v-if="recruit.referenceInfo?.page_url && !recruit.referenceImage" class="recruit-image-status" role="status" aria-live="polite">
                    <span>{{ recruit.imageLoading ? '正在重新获取百科立绘…' : recruit.referenceInfo.message }}</span>
                    <linshe-button
                      variant="link" size="sm" :loading="recruit.imageLoading"
                      :disabled="recruit.loading || recruit.saving || showRecruitRefine || recruit.imageRetrySeconds > 0"
                      @click="retryRecruitImage"
                    >
                      {{ recruit.imageRetrySeconds > 0 ? `${recruit.imageRetrySeconds} 秒后重试` : '重试立绘' }}
                    </linshe-button>
                  </div>
                </Transition>
                <linshe-input type="textarea" v-model="recruit.result.base_prompt" class="prompt-textarea" rows="12" />

                <!-- 朋友圈开关 -->
              </div>
              <div class="modal-actions modal-actions-between">
                <div class="modal-actions-left">
                  <linshe-button
                    variant="secondary"
                    :disabled="recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine"
                    @click="doGenerate"
                  >
{{ recruit.loading && recruit.task === 'search' ? '正在重新搜索...' : '重新搜索' }}
</linshe-button>
                  <linshe-button
                    variant="secondary"
                    title="不重新联网，使用上次搜索资料重新归纳角色卡"
                    :disabled="!recruit.searchContext || recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine"
                    @click="regenerateFromSearchResult"
                  >
{{ recruit.loading && recruit.task === 'regenerate' ? '正在重新归纳...' : '再次生成' }}
</linshe-button>
                  <linshe-button
                    variant="secondary"
                    title="提供参考图，邻舍分析后重写角色卡里的「## 你的外观」"
                    :disabled="recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine"
                    @click="openRecruitRefine()"
                  >
{{ showRecruitRefine && recruitRefineAuto ? '正在修正外观' : '修正外观' }}
</linshe-button>
                </div>
                <div class="modal-actions-right">
                  <linshe-button variant="secondary" :disabled="recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine" @click="recruit.step = 'input'; recruit.error = ''">返回修改</linshe-button>
                  <linshe-button variant="primary" :disabled="recruit.saving || recruit.loading || recruit.imageLoading || showRecruitRefine" @click="confirmRecruit">
                    {{ recruit.saving ? '招募中...' : '确认招募' }}
                  </linshe-button>
                </div>
              </div>
              <div v-if="recruit.error" class="gen-error">{{ recruit.error }}</div>
              <!-- 扫描动画覆盖层 -->
              <RecruitScanOverlay v-if="recruit.loading" :text="loadingTip" />
              <div v-if="recruit.result" class="recruit-appearance-hint">
                检查外观描述，可以写的少但是更需要准确，可通过「修正外观」按钮用参考图修复，
                <a :href="`https://animadex.net/?mode=characters&q=${encodeURIComponent(recruit.result.name).replaceAll('_', '+')}`" target="_blank">animadex</a>直接补充tag
              </div>
            </div>
      </Transition>
</linshe-modal>

    <!-- 招募预览的修正外观：结果回填到待确认的角色卡草稿（尚未创建角色，无最近图片入口） -->
    <AppearanceRefineModal
      v-model="showRecruitRefine"
      recruitment
      :display-name="recruit.result?.display_name || ''"
      :base-prompt="recruit.result?.base_prompt || ''"
      :initial-image="recruitRefineImage"
      :auto-apply="recruitRefineAuto"
      apply-text="应用到角色卡"
      :apply-hint="recruitRefineAuto ? '完成后自动返回角色卡' : '应用后会回填到上方的待确认角色卡'"
      @applied="onRecruitAppearanceRefined"
    />

    <!-- ═══════════════════════════════════════════
         世界观设置弹窗
         ═══════════════════════════════════════════ -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showWorldModal" class="modal-overlay world-modal-overlay" @mousedown.self="closeWorldSetting">
          <div class="modal-panel world-modal-panel" role="dialog" aria-modal="true" aria-label="世界观设置">
            <div class="modal-header world-modal-header">
              <div class="world-modal-title">
                <h3>世界观设置</h3>
                <span class="world-modal-subtitle">定义所有角色共处的世界背景</span>
              </div>
              <div class="world-header-right">
                <span v-if="activeWorldName" class="world-active-badge" :title="`当前激活：${activeWorldName}`">● {{ activeWorldName }}</span>
                <linshe-button class="modal-close" variant="icon" @click="closeWorldSetting">✕</linshe-button>
              </div>
            </div>
            <div class="modal-body">
              <!-- 新建名称输入 -->
              <div v-if="showNewInput" class="world-new-row">
                <linshe-input
                  ref="newNameInput"
                  v-model="worldNewName"
                  class="world-name-input"
                  placeholder="输入新世界观名称"
                  @keyup.enter="confirmNew"
                />
                <linshe-button variant="primary" size="sm" :disabled="!worldNewName.trim()" @click="confirmNew">创建</linshe-button>
                <linshe-button variant="secondary" size="sm" @click="showNewInput = false">取消</linshe-button>
              </div>

              <!-- 标签行 -->
              <div class="world-tags">
                <span
                  v-for="item in worldItems"
                  :key="item.id"
                  class="world-tag"
                  :class="{ 'world-tag-selected': selectedWorldId === item.id }"
                  @click="selectWorld(item)"
                >
                  <input
                    v-if="editingNameId === item.id"
                    ref="editNameInput"
                    v-model="editNameValue"
                    class="world-tag-rename-input"
                    @click.stop
                    @keyup.enter="renameWorld(item)"
                    @keyup.escape="editingNameId = null"
                    @blur="renameWorld(item)"
                  />
                  <span v-else class="world-tag-name" :title="item.name">{{ item.name }}</span>
                  <div
                    class="world-tag-act world-tag-edit"
                    title="重命名"
                    @click.stop="startRename(item)"
                  >✎</div>
                  <div
                    class="world-tag-act world-tag-del"
                    title="删除"
                    @click.stop="handleDelete(item)"
                  >×</div>
                </span>
                <div class="world-tag world-tag-add" @click="startNew">+</div>
              </div>

              <!-- 内容编辑区 -->
              <div class="world-editor">
                <div class="world-editor-bar">
                  <span class="world-editor-label">世界观内容</span>
                  <div class="world-editor-tools">
                    <linshe-button variant="secondary" :disabled="!selectedWorldId || worldSaving" @click="showLanguageStyle = true">语言风格</linshe-button>
                    <linshe-button
                      class="btn-polish"
                      variant="secondary"
                      :disabled="polishLoading || !worldContent.trim()"
                      title="AI 按酒馆世界书风格润色扩写当前世界观"
                      @click="openPolish"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 3l1.9 5.7L19.6 10l-5.7 1.9L12 17.6l-1.9-5.7L4.4 10l5.7-1.3z" />
                        <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                      </svg>
                      一键润色
                    </linshe-button>
                  </div>
                </div>
                <div class="world-editor-body">
                  <linshe-input
                    ref="worldTextareaRef"
                    v-model="worldContent"
                    type="textarea"
                    class="world-textarea"
                    aria-label="世界观内容"
                    rows="10"
                    placeholder="例如：这是一个低魔世界，魔法师必须养一只不会魔法的宠物当充电宝。/每天凌晨三点，全人类会共享同一个梦，醒后都能记住。"
                    @input="worldDirty = true"
                  />
                </div>
                <div class="world-editor-meta">
                  <span class="world-char-count"></span>
                  <span v-if="worldSaved" class="world-saved-hint">✓ 已保存</span>
                </div>
              </div>
            </div>
            <div class="modal-actions world-modal-actions">
              <linshe-button class="world-rule-button" variant="secondary" @click="showSystemRules = true">破限词修改</linshe-button>
              <linshe-button variant="secondary" @click="closeWorldSetting">取消</linshe-button>
              <linshe-button
                variant="primary"
                :disabled="!worldDirty || worldSaving"
                @click="saveWorld"
              >
                {{ worldSaving ? '保存中...' : '保存' }}
              </linshe-button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ═══════════════════════════════════════════
         AI 润色扩写弹窗（世界观）
         ═══════════════════════════════════════════ -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showPolishModal" class="modal-overlay" @mousedown.self="closePolishModal">
          <div class="modal-panel polish-modal-panel">
            <div class="modal-header">
              <h3>撰写世界观</h3>
              <linshe-button class="modal-close" variant="icon" @click="closePolishModal">✕</linshe-button>
            </div>
            <div class="modal-body">
              <p v-if="!polishLoading && !polishContent && !polishError" class="polish-tip">
                将按酒馆世界书风格润色扩写当前世界观，重点补充「这个世界里的人们会怎么做」。
              </p>

              <!-- 加载中 -->
              <div v-if="polishLoading" class="polish-loading">
                <div class="polish-spinner"></div>
                <p>正在为这个世界起草招募帖…</p>
              </div>

              <!-- 失败重试 -->
              <div v-else-if="polishError" class="polish-error">
                <p class="polish-error-text">{{ polishError }}</p>
                <div class="modal-actions polish-error-actions">
                  <linshe-button variant="primary" size="sm" @click="runPolish">重新生成</linshe-button>
                  <linshe-button variant="secondary" size="sm" @click="closePolishModal">关闭</linshe-button>
                </div>
              </div>

              <!-- 结果预览 -->
              <template v-else-if="polishContent">
                <div class="polish-preview-head">
                  <span class="polish-preview-label">润色结果预览</span>
                </div>
                <div class="polish-preview">
                  <pre v-html="polishHighlightHtml"></pre>
                </div>
                <div class="modal-actions">
                  <linshe-button variant="secondary" @click="runPolish">↻ 再次生成</linshe-button>
                  <div class="modal-actions-right">
                    <linshe-button variant="secondary" @click="closePolishModal">取消</linshe-button>
                    <linshe-button variant="primary" @click="confirmPolish">确认并覆写</linshe-button>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ═══════════════════════════════════════════
          角色详情弹窗
          ═══════════════════════════════════════════ -->
    <CharacterDetailModal
      ref="detailModalRef"
      :visible="detailVisible"
      :character="detailChar"
      @close="closeCharDetail"
      @saved="onCharSaved"
      @deleted="closeCharDetail"
      @open-avatar-editor="openCharAvatarEditor"
      @remove-avatar="removeCharAvatar"
      @open-relation-graph="openRelationGraph"
      @open-deduction="openDeduction"
      @lora-saved="onCharSaved"
    />

    <!-- 角色头像裁剪器 -->
    <Teleport to="body">
      <AvatarCropper
        v-if="showCharAvatarPicker"
        :title="`设置 ${detailChar?.display_name || ''} 头像`"
        :show-recent-tab="true"
        :show-generate-tab="true"
        :character-id="detailChar?.id"
        :character-base-prompt="detailChar?.base_prompt || ''"
        :recent-images="recentImages"
        :recent-loading="recentLoading"
        @close="showCharAvatarPicker = false"
        :save-handler="onCharAvatarSave"
        @switch-to-recent="switchToRecent"
      />
    </Teleport>

    <!-- 用户头像裁剪器 -->
    <Teleport to="body">
      <AvatarCropper
        v-if="showUserAvatarPicker"
        title="设置我的头像"
        :show-recent-tab="true" :show-generate-tab="true" character-id="user"
        :recent-images="myImages" :recent-loading="myImagesLoading" @switch-to-recent="loadMyImages"
        @close="showUserAvatarPicker = false"
        :save-handler="onUserAvatarSave"
      />
    </Teleport>

    <!-- ═══════════════════════════════════════════
          角色关系图（独立全屏弹窗）
          ═══════════════════════════════════════════ -->
    <RelationshipGraph
      v-if="detailChar"
      :visible="showRelationGraph"
      :center-character="detailChar"
      :all-characters="chat.characters"
      @close="showRelationGraph = false"
    />

    <!-- ═══════════════════════════════════════════
         用户关系图（独立全屏弹窗）
         ═══════════════════════════════════════════ -->
    <MemorySky v-if="showMemorySky" v-model="showMemorySky" />
    <CohabitationModal v-model="showCohabitation" @room-count-change="cohabitationRoomCount = $event" />
    <UserRelationshipGraph
      :visible="showUserRelationGraph"
      :all-characters="chat.characters"
      @close="showUserRelationGraph = false"
      @auto-deduce="onGraphAutoDeduce"
    />

    <!-- ═══════════════════════════════════════════
          推演角色关系（AI 自动推理）
          ═══════════════════════════════════════════ -->
    <RelationshipDeductionModal
      :visible="showDeductionModal"
      :character="detailChar"
      :mode="deductionMode"
      :user-name="deductionUserName"
      @close="showDeductionModal = false; deductionMode = 'character'"
      @saved="onDeductionSaved"
    />

    <!-- ═══════════════════════════════════════════
         信箱弹窗
         ═══════════════════════════════════════════ -->
    <MailboxModal :visible="showMailbox" :characters="sortedCharacters" @close="showMailbox = false" />

    <!-- ═══════════════════════════════════════════
         背包弹窗
         ═══════════════════════════════════════════ -->
    <BackpackModal :visible="showBackpack" :characters="sortedCharacters" @close="showBackpack = false" />

    <!-- 《邻舍日报》的阅读窗已随入口一起迁到「传媒」页（MediaView 里挂载） -->

      <EmojiManagerModal v-if="showEmojiManager" :characters="sortedCharacters" @close="showEmojiManager = false" />
      <StandingManagerModal :open="showStandingManager" :characters="sortedCharacters" @close="showStandingManager = false" />
      <VoiceLibraryModal v-model="showVoiceLibrary" :characters="sortedCharacters" />

    <WorldLorebookModal v-model="showLorebook" :world-id="activeWorld?.id" :world-name="activeWorldName" />
    <SystemRulesModal v-model="showSystemRules" />
    <WorldLanguageStyleModal
      v-model="showLanguageStyle"
      :world-id="selectedWorldId"
      :world-name="selectedWorld?.name || ''"
      :language-style="selectedWorld?.language_style || ''"
      @saved="onLanguageStyleSaved"
    />
    <PromptPresetModal v-model="showPromptPresets" />
    <CharacterFolderManager
      v-model="showFolderManager"
      :initial-folder-id="folderFilter"
      :start-creating="folderManagerCreate"
      @deleted="id => { if (folderFilter === id) folderFilter = 'all' }"
    />
  </div>
</template>

<script setup>
import RecruitScanOverlay from '../components/RecruitScanOverlay.vue'
import PersonaSourceStatus from '../components/PersonaSourceStatus.vue'
import AkashaSourceCredit from '../components/AkashaSourceCredit.vue'
import LinsheModal from '../components/ui/LinsheModal.vue'
import TavernEntryIcon from '../components/TavernEntryIcon.vue'

import WorldLorebookModal from '../components/WorldLorebookModal.vue'
import SystemRulesModal from '../components/SystemRulesModal.vue'
import WorldLanguageStyleModal from '../components/WorldLanguageStyleModal.vue'
import PromptPresetModal from '../components/PromptPresetModal.vue'
import { defineAsyncComponent, ref, reactive, computed, onMounted, onUnmounted, watch, inject, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChatStore } from '../stores/chat.js'
import { useCharacterFoldersStore } from '../stores/characterFolders.js'
import ClothingLibraryModal from '../components/ClothingLibraryModal.vue'
import { userAvatar, loadUserAvatar, uploadUserAvatar, userNickname, userGender, userAppearance, userPersona, userJoinMomentsAndMedia, loadUserConfig, saveUserConfig } from '../userConfig.js'
import * as api from '../api/index.js'
import AvatarCropper from '../components/AvatarCropper.vue'
import RelationshipGraph from '../components/RelationshipGraph.vue'
import UserRelationshipGraph from '../components/UserRelationshipGraph.vue'
import CohabitationModal from '../components/CohabitationModal.vue'
import RelationshipDeductionModal from '../components/RelationshipDeductionModal.vue'
import CharacterDetailModal from '../components/CharacterDetailModal.vue'
import MailboxModal from '../components/MailboxModal.vue'
import BackpackModal from '../components/BackpackModal.vue'
import EmojiManagerModal from '../components/EmojiManagerModal.vue'
import StandingManagerModal from '../components/StandingManagerModal.vue'
import CharacterFolderManager from '../components/CharacterFolderManager.vue'
import { characterMenu } from '../menus/characterMenu.js'
import VoiceLibraryModal from '../components/VoiceLibraryModal.vue'
import AppearanceRefineModal from '../components/AppearanceRefineModal.vue'
import LinsheButton from '../components/ui/LinsheButton.vue'
import { emitCharacterAvatarChanged } from '../utils/characterReactionProducers.js'
import LinsheInput from '../components/ui/LinsheInput.vue'
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
import { useBurst } from '../composables/useBurst.js'
import { useTavernIconMotion } from '../composables/useTavernIconMotion.js'
import { useMailboxStore } from '../stores/mailbox.js'
import { onEvent } from '../stores/unifiedStream.js'
import { useBackpackStore } from '../stores/backpack.js'
import { useNewspaperStore } from '../stores/newspaper.js'

const router = useRouter()
const route = useRoute()
const chat = useChatStore()
const mailboxStore = useMailboxStore()
const backpackStore = useBackpackStore()
const newspaperStore = useNewspaperStore()
const { lifeGroup, configGroup } = useTavernIconMotion()

const showMailbox = ref(false)
const showPromptPresets = ref(false)
const showBackpack = ref(false)
const showEmojiManager = ref(false)
const showStandingManager = ref(false)
const showVoiceLibrary = ref(false)
const mailboxUnread = computed(() => mailboxStore.unreadCount)
const backpackChestReady = computed(() => backpackStore.chestReady)
const lifeUnread = ref(0)
let unreadRequest = 0
let unreadTimer
async function refreshLifeUnread() {
  if (document.hidden) return
  const request = ++unreadRequest
  try {
    const { count } = await api.getLifeTracksUnreadCount()
    if (request === unreadRequest) lifeUnread.value = count
  } catch { /* 暂时离线时保留上次的未读数。 */ }
}
// 多位角色同时结算时，只取一次最新总数。
function queueLifeUnread() {
  clearTimeout(unreadTimer)
  unreadTimer = setTimeout(refreshLifeUnread, 150)
}
const stopLifeUpdates = onEvent('life_tracks_changed', queueLifeUnread)
const stopLifeReconnect = onEvent('connected', queueLifeUnread)
onMounted(() => {
  refreshLifeUnread()
  document.addEventListener('visibilitychange', refreshLifeUnread)
})
onUnmounted(() => {
  stopLifeUpdates()
  stopLifeReconnect()
  clearTimeout(unreadTimer)
  document.removeEventListener('visibilitychange', refreshLifeUnread)
})

// 《邻舍日报》入口已迁到「传媒」页（MediaView）。
// 这里只剩「让当天报纸先拉一次」—— NavBar 的酒馆项红点与它同源，
// 而 NavBar 本身也会轮询，所以这个调用只是让首屏更快拿到状态。
function loadTodayPaper() {
  newspaperStore.fetchToday()
}

// 置顶优先，组内按 display_name 首字母排序（中文按拼音）
const sortedCharacters = computed(() =>
  [...chat.characters].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return (a.display_name || '').localeCompare(b.display_name || '', 'zh-CN')
  })
)
// ═══════════════════════════════════════
// 角色文件夹（单层分类）
// 文件夹数据由共享 store 持有，左侧会话栏的分组用的是同一份 —— 两边同屏，必须同步
// ═══════════════════════════════════════
const folderStore = useCharacterFoldersStore()
const folders = computed(() => folderStore.folders)

const uncategorizedCount = computed(() => chat.characters.filter(c => !c.folder_id).length)
/** 各文件夹的角色数 */
function folderCountOf(id) {
  return chat.characters.filter(c => c.folder_id === id).length
}
// 文件夹接口就绪后才显示分类 UI，接口不可用时保持原样（不出现半坏的筛选栏）
const folderFeatureReady = computed(() => folderStore.ready)
// 'all' | 'uncategorized' | 文件夹 id
const folderFilter = ref('all')

// ── 文件夹拖拽排序 ──
// 用原生 HTML5 拖放：这一排就是个扁平的 chip 列表，没必要为此引入拖拽库。
// 「全部 / 未分类」是固定项，不参与排序，所以只有 v-for 里的文件夹 chip 是 draggable。
const dragFolderId = ref(null)
const dragOverFolderId = ref(null)

function onFolderDragStart(ev, f) {
  dragFolderId.value = f.id
  dragOverFolderId.value = null
  if (ev.dataTransfer) {
    ev.dataTransfer.effectAllowed = 'move'
    // Firefox 必须 setData 才会真正开始拖拽
    ev.dataTransfer.setData('text/plain', String(f.id))
  }
}

function onFolderDragOver(ev, f) {
  if (dragFolderId.value == null || dragFolderId.value === f.id) return
  ev.preventDefault()   // 不 preventDefault 就不会触发 drop
  if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move'
  dragOverFolderId.value = f.id
}

function onFolderDragLeave(f) {
  if (dragOverFolderId.value === f.id) dragOverFolderId.value = null
}

async function onFolderDrop(ev, target) {
  const fromId = dragFolderId.value
  dragFolderId.value = null
  dragOverFolderId.value = null
  if (fromId == null || fromId === target.id) return

  const list = [...folders.value]
  const fromIdx = list.findIndex(x => x.id === fromId)
  const toIdx = list.findIndex(x => x.id === target.id)
  if (fromIdx < 0 || toIdx < 0) return

  // 语义是「插到目标之前」：向后拖时目标索引会因先移除而前移一位，所以要减 1，
  // 否则会落到目标后面（拖 A 到 C 会变成 B,C,A,D 而不是 B,A,C,D）。
  const [moved] = list.splice(fromIdx, 1)
  const insertAt = fromIdx < toIdx ? toIdx - 1 : toIdx
  list.splice(insertAt, 0, moved)

  try {
    await folderStore.reorderFolders(list.map(x => x.id))
  } catch (err) {
    const msg = err?.message || '未知错误'
    // 后端还是旧代码时，'/folders/reorder' 会被 '/folders/:id' 吃掉并回 'invalid folder id'。
    // 这个报错本身看不出原因，补一句指向性提示，省得再去猜。
    const stale = /invalid folder id|请求失败 \(40[0-9]\)/.test(msg)
    toastFn?.(
      '保存文件夹顺序失败: ' + msg + (stale ? '（后端可能仍是旧代码，请在启动器里重启服务）' : ''),
      'error',
    )
  }
}

function onFolderDragEnd() {
  dragFolderId.value = null
  dragOverFolderId.value = null
}

const showFolderManager = ref(false)
const folderManagerCreate = ref(false)
function openTavernFolderManager({ create = false } = {}) {
  folderManagerCreate.value = create
  showFolderManager.value = true
}

// 角色增删后各文件夹的成员数会变，跟着刷新一次（首屏由 onMounted 负责）
watch(() => chat.characters.length, () => folderStore.load())

// 当前文件夹范围内的角色
const folderScopedCharacters = computed(() => {
  const list = chat.characters
  if (folderFilter.value === 'uncategorized') return list.filter(c => !c.folder_id)
  if (folderFilter.value === 'all') return list
  return list.filter(c => c.folder_id === folderFilter.value)
})

// 实际渲染：文件夹筛选，置顶优先、组内按拼音排序
const visibleCharacters = computed(() => {
  return [...folderScopedCharacters.value].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return (a.display_name || '').localeCompare(b.display_name || '', 'zh-CN')
  })
})

const emptyTitle = computed(() => {
  if (!chat.characters.length) return '还没有角色'
  if (folderFilter.value === 'uncategorized') return '「未分类」里没有角色'
  return '这个文件夹还是空的'
})
const emptyDesc = computed(() => {
  if (!chat.characters.length) return '点上面的「招募」认识第一位邻居。'
  if (folderFilter.value === 'uncategorized') return '所有角色都已经归好类了。'
  return '打开「分类管理」，勾选角色加入这个分类。'
})

const isMobile = inject('isMobile')
const toggleMobileSidebar = inject('toggleMobileSidebar')
const confirmFn = inject('confirm')
const toastFn = inject('toast')

// ── 移动端滚动标题隐藏 ──
const headerVisible = ref(true)
let lastScroll = 0
function onScroll(e) {
  if (!isMobile) return
  const top = e.target.scrollTop
  if (top > 40 && top - lastScroll > 8) headerVisible.value = false
  else if (top - lastScroll < -4) headerVisible.value = true
  lastScroll = top
}

// ═══════════════════════════════════════
// 用户信息
// ═══════════════════════════════════════
const showUserAvatarPicker = ref(false)
const participationStatus = computed(() => userJoinMomentsAndMedia.value
  ? '已开启朋友圈多人匹配和媒体参与'
  : '已关闭朋友圈多人匹配和媒体参与')

const userAvatarStyle = computed(() => {
  if (userAvatar.value) return { backgroundImage: `url(${userAvatar.value})`, backgroundSize: 'cover', backgroundPosition: 'center' }
  return { background: 'var(--accent)' }
})

async function onUserAvatarSave(base64) {
  await uploadUserAvatar(base64)
}

const showProfileEditor = ref(false)
const showProfileRefine = ref(false)
const profileSaving = ref(false)
const myWardrobe = ref(false), hasLook = ref(false), applyingLook = ref(false)
async function applyLook(appearance) {
  applyingLook.value = true
  try {
    hasLook.value = (await api.applyUserLook(appearance)).looks.length > 0
    showToast(appearance ? '已换上，保留一天' : '已还原外观', 'success')
  } catch (error) { showToast(error.message, 'error') }
  finally { applyingLook.value = false }
}
watch(showProfileEditor, async open => {
  if (!open) showProfileRefine.value = false
  else {
    try { hasLook.value = (await api.getUserLooks()).looks.length > 0 }
    catch (error) { showToast(error.message, 'error') }
  }
})
const userNicknameInput = ref('')
const userGenderInput = ref('')
const userAppearanceInput = ref('')
const userPersonaInput = ref('')
const joinMomentsAndMediaInput = ref(false)
function openProfileEditor() {
  userNicknameInput.value = userNickname.value || ''
  userGenderInput.value = userGender.value || ''
  userAppearanceInput.value = userAppearance.value || ''
  userPersonaInput.value = userPersona.value || ''
  joinMomentsAndMediaInput.value = userJoinMomentsAndMedia.value
  showProfileEditor.value = true
}
async function saveProfile() {
  profileSaving.value = true
  try {
    await saveUserConfig({
      nickname: userNicknameInput.value.trim(),
      gender: userGenderInput.value.trim(),
      appearance: userAppearanceInput.value.trim(),
      persona: userPersonaInput.value.trim(),
      joinMomentsAndMedia: joinMomentsAndMediaInput.value,
    })
    showProfileEditor.value = false
  } catch (error) {
    toastFn?.(error.message || '保存资料失败，请重试', 'error')
  } finally {
    profileSaving.value = false
  }
}

// ═══════════════════════════════════════
// 招募弹窗
// ═══════════════════════════════════════
const recruit = reactive({
  show: false,
  step: 'input',   // 'input' | 'preview'
  desc: '',
  loading: false,
  saving: false,
  error: '',
  result: null,    // 生成结果
  task: null,      // 'search' | 'regenerate'
  liveSource: '',
  lookupHint: '',
  searchContext: '', // 首次联网搜索得到的原始资料，用于重新归纳
  referenceImage: '', // 与本次搜索绑定，重新归纳时复用，不送进文本提示词
  referenceInfo: null,
  imageLoading: false,
  imageRetrySeconds: 0,
})
let recruitVersion = 0
let recruitRequest
let imageRetryController = null
let imageRetryTimer = null

function stopImageRetry() {
  imageRetryController?.abort()
  imageRetryController = null
  if (imageRetryTimer) clearInterval(imageRetryTimer)
  imageRetryTimer = null
  recruit.imageRetrySeconds = 0
  recruit.imageLoading = false
}

function setRecruitReference(result) {
  recruit.referenceImage = result.reference_image || ''
  recruit.referenceInfo = result.reference_image_info || null
  if (imageRetryTimer) clearInterval(imageRetryTimer)
  imageRetryTimer = null
  recruit.imageRetrySeconds = Math.max(0, Math.ceil(Number(recruit.referenceInfo?.retry_after) || 0))
  if (recruit.imageRetrySeconds) {
    const retryAt = Date.now() + recruit.imageRetrySeconds * 1000
    imageRetryTimer = setInterval(() => {
      recruit.imageRetrySeconds = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000))
      if (!recruit.imageRetrySeconds) { clearInterval(imageRetryTimer); imageRetryTimer = null }
    }, 1000)
  }
}

async function retryRecruitImage() {
  if (!recruit.show || !recruit.result || !recruit.referenceInfo?.page_url || recruit.imageRetrySeconds
    || recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine.value) return
  const version = ++recruitVersion
  imageRetryController = new AbortController()
  recruit.imageLoading = true
  try {
    const { page_url, name, ip } = recruit.referenceInfo
    const result = await api.retryCharacterReferenceImage(page_url, { name, ip, signal: imageRetryController.signal })
    if (version !== recruitVersion || !recruit.show) return
    setRecruitReference(result)
    if (recruit.referenceImage) openRecruitRefine(recruit.referenceImage)
  } catch (error) {
    if (version !== recruitVersion || error.name === 'AbortError') return
    recruit.referenceInfo = { ...recruit.referenceInfo, status: 'service_error', message: error.message || '立绘获取失败，请重试' }
  } finally {
    if (version === recruitVersion) { recruit.imageLoading = false; imageRetryController = null }
  }
}

// 招募加载提示语轮播
const LOADING_TIPS = [
  '正在酒馆发布公告…',
  '正在审核冒险者资格…',
  '正在翻阅冒险者公会档案…',
  '正在筛查简历…',
  '正在办理冒险者资格证…',
  '正在调取异世界档案…',
  '正在向公会会长请示…',
  '正在检查悬赏令真伪…',
  '正在鉴定勇者血统…',
  '正在占卜命运之线…',
  '正在校验冒险者等级徽章…',
  '正在清点药水库存…',
  '正在整理任务委托板…',
  '正在给壁炉添柴…',
]
const loadingTip = ref(LOADING_TIPS[0])
let _tipTimer = null

function startLoadingTips() {
  loadingTip.value = LOADING_TIPS[0]
  let idx = 0
  _tipTimer = setInterval(() => {
    idx = (idx + 1) % LOADING_TIPS.length
    loadingTip.value = LOADING_TIPS[idx]
  }, 2200)
}

function stopLoadingTips() {
  if (_tipTimer) { clearInterval(_tipTimer); _tipTimer = null }
}

// Toast 冒泡提示 —— 统一走全局 Live Toast,长文案停留 5s
function showToast(message, type = 'info') {
  toastFn?.(message, type, 5000)
}

function openRecruit() {
  ++recruitVersion
  stopImageRetry()
  showRecruitRefine.value = false
  recruit.show = true
  recruit.step = 'input'
  recruit.desc = ''
  recruit.error = ''
  recruit.result = null
  recruit.loading = false
  recruit.saving = false
  recruit.task = null
  recruit.searchContext = ''
  recruit.referenceImage = ''
  recruit.referenceInfo = null
}

function closeRecruit() {
  ++recruitVersion
  recruitRequest?.abort()
  recruitRequest = undefined
  stopImageRetry()
  recruit.show = false
  showRecruitRefine.value = false
  stopLoadingTips()
}

// ── 招募预览的修正外观（草稿卡模式：结果回填 recruit.result.base_prompt，确认招募时才落库）──
const showRecruitRefine = ref(false)
const recruitRefineImage = ref('')
const recruitRefineAuto = ref(false)

function openRecruitRefine(image = '') {
  if (!recruit.show || !recruit.result) return
  recruitRefineImage.value = image
  recruitRefineAuto.value = !!image
  showRecruitRefine.value = true
}

function onRecruitAppearanceRefined({ basePrompt }) {
  if (!recruit.show || !recruit.result) return
  recruit.result.base_prompt = basePrompt
  showToast('外观已应用到待确认的角色卡', 'success')
}

async function streamRecruitPreview(desc, version, searchContext = '') {
  const controller = new AbortController()
  recruitRequest = controller
  recruit.liveSource = searchContext ? recruit.result?.source || 'network' : ''
  recruit.lookupHint = searchContext ? '正在读取本次资料…' : '正在爬取网络资料…'
  try {
    return await api.generateCharacterPreview(desc, {
      searchContext, signal: controller.signal,
      onStage({ stage, source }) {
        if (version !== recruitVersion) return
        if (stage === 'search-akasha') recruit.lookupHint = '正在查询智慧宫角色资料…'
        if (stage === 'search-fallback') recruit.lookupHint = '智慧宫未取得资料，正在查询其他来源…'
        if (stage === 'reference-status' || stage === 'reference') recruit.liveSource = source
      },
    })
  } finally {
    if (recruitRequest === controller) recruitRequest = undefined
  }
}

async function doGenerate() {
  const desc = recruit.desc.trim()
  if (!desc || recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine.value) return
  const version = ++recruitVersion

  recruit.loading = true
  recruit.error = ''
  recruit.task = 'search'
  startLoadingTips()

  try {
    const result = await streamRecruitPreview(desc, version)
    if (version !== recruitVersion || !recruit.show) return
    if (result.error) {
      recruit.error = result.error
      return
    }
    recruit.searchContext = result.search_context || ''
    setRecruitReference(result)
    recruit.result = { ...result }
    recruit.step = 'preview'
    if (recruit.referenceImage) openRecruitRefine(recruit.referenceImage)
  } catch (err) {
    if (version !== recruitVersion) return
    recruit.error = err.message || '生成失败，请重试'
  } finally {
    if (version === recruitVersion) {
      recruit.loading = false
      recruit.task = null
      stopLoadingTips()
    }
  }
}

async function regenerateFromSearchResult() {
  const desc = recruit.desc.trim()
  if (!desc || !recruit.searchContext || recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine.value) return
  const version = ++recruitVersion

  recruit.loading = true
  recruit.error = ''
  recruit.task = 'regenerate'
  startLoadingTips()

  try {
    const result = await streamRecruitPreview(desc, version, recruit.searchContext)
    if (version !== recruitVersion || !recruit.show) return
    if (result.error) {
      recruit.error = result.error
      return
    }
    if (result.search_context) recruit.searchContext = result.search_context
    recruit.result = { ...result }
    if (recruit.referenceImage) openRecruitRefine(recruit.referenceImage)
    showToast('已根据原搜索资料重新整理角色卡', 'success')
  } catch (err) {
    if (version !== recruitVersion) return
    recruit.error = err.message || '重新生成失败，请重试'
  } finally {
    if (version === recruitVersion) {
      recruit.loading = false
      recruit.task = null
      stopLoadingTips()
    }
  }
}

async function confirmRecruit() {
  if (!recruit.result || recruit.saving || recruit.loading || recruit.imageLoading || showRecruitRefine.value) return
  recruit.saving = true
  recruit.error = ''

  try {
    const r = await api.createCharacter({
      name: recruit.result.name,
      display_name: recruit.result.display_name,
      base_prompt: recruit.result.base_prompt,
      emotion_baseline: recruit.result.emotion_baseline,
    })
    if (r.error) {
      recruit.error = r.error
      return
    }
    // 成功：关闭弹窗，刷新角色列表
    closeRecruit()
    await chat.loadCharacters()
  } catch (err) {
    recruit.error = '入库失败: ' + (err.message || '网络错误')
  } finally {
    recruit.saving = false
  }
}

const cardPicker = ref(null)

async function onCardSelected(e) {
  const file = e.target.files?.[0]
  if (!file) return
  e.target.value = ''
  if (recruit.loading || recruit.imageLoading || recruit.saving || showRecruitRefine.value) return
  const version = ++recruitVersion
  if (file.size > 7 * 1024 * 1024) {
    recruit.error = '角色卡文件过大（>7MB），请使用更小的文件'
    return
  }
  recruit.loading = true
  recruit.error = ''
  startLoadingTips()
  try {
    const dataUrl = await new Promise((resolve, reject) => {
      const fr = new FileReader()
      fr.onload = () => resolve(fr.result)
      fr.onerror = () => reject(new Error('读取文件失败'))
      fr.readAsDataURL(file)
    })
    const result = await api.importCharacterCard({
      data: dataUrl,
      mimetype: file.type,
      filename: file.name,
    })
    if (version !== recruitVersion || !recruit.show) return
    if (result.error) {
      recruit.error = result.error
      return
    }
    recruit.result = { ...result }
    // 保留角色名作为描述，便于"重新搜索"用联网资料重写
    recruit.desc = result.display_name || ''
    recruit.step = 'preview'
    recruit.task = null
    recruit.searchContext = ''
    recruit.referenceImage = ''
    setRecruitReference({})
    showToast('角色卡已整理完成，请检查后确认招募', 'success')
  } catch (err) {
    if (version !== recruitVersion) return
    recruit.error = '导入失败: ' + (err.message || '网络错误')
  } finally {
    if (version === recruitVersion) {
      recruit.loading = false
      stopLoadingTips()
    }
  }
}

// ═══════════════════════════════════════
// 角色详情弹窗
// ═══════════════════════════════════════
const detailVisible = ref(false)
const detailChar = ref(null)

const showRelationGraph = ref(false)
const showUserRelationGraph = ref(false)
const MemorySky = defineAsyncComponent(() => import('../components/memorySky/MemorySky.vue'))
const showMemorySky = ref(false)
const showCohabitation = ref(false)
const cohabitationRoomCount = ref(null)
const cohabitationHint = computed(() => {
  if (cohabitationRoomCount.value === null) return '查看和安排宿舍'
  return cohabitationRoomCount.value === 0
    ? '还没有安排宿舍'
    : `已安排 ${cohabitationRoomCount.value} 间房`
})
onMounted(async () => {
  try {
    const data = await api.getCohabitation()
    // 弹窗可能已载入或完成修改，首屏请求不覆盖更新后的数量。
    if (cohabitationRoomCount.value === null) cohabitationRoomCount.value = data.rooms.length
  } catch (error) { console.warn('读取宿舍房间数量失败', error) }
})
const showDeductionModal = ref(false)
const deductionMode = ref('character')
const deductionUserName = ref('')
const detailModalRef = ref(null)

// 关闭关系图后刷新关系数据
watch(showRelationGraph, async (val) => {
  if (!val && detailChar.value) {
    await chat.loadCharacters()
    const updated = chat.characters.find(x => x.id === detailChar.value.id)
    if (updated) detailChar.value = updated
    detailModalRef.value?.refreshRelationships()
  }
})

// ═══════════════════════════════════════
// 世界观收藏（标签行 + textarea）
// ═══════════════════════════════════════
const showWorldModal = ref(false)
const showSystemRules = ref(false)
const showLorebook = ref(false)
const worldItems = ref([])
const showLanguageStyle = ref(false)
const selectedWorld = computed(() => worldItems.value.find(item => item.id === selectedWorldId.value))
const activeWorld = computed(() => worldItems.value.find(item => item.is_active))
const activeWorldName = computed(() => activeWorld.value?.name || '')
const selectedWorldId = ref(null)
const worldContent = ref('')
const worldDirty = ref(false)
const worldSaving = ref(false)
const worldSaved = ref(false)
const showNewInput = ref(false)
const worldNewName = ref('')
const newNameInput = ref(null)
const editingNameId = ref(null)
const editNameValue = ref('')
const editNameInput = ref(null)
const worldTextareaRef = ref(null)

function onLanguageStyleSaved(item) {
  const saved = worldItems.value.find(world => world.id === item.id)
  if (saved) saved.language_style = item.language_style
  showToast('语言风格已保存', 'success')
}

// 纯文本世界观 → 带层级标记的展示 HTML（不改变原始文本内容）
function toWorldHighlightHtml(text) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  return String(text ?? '')
    .split('\n')
    .map((line) => {
      const safe = esc(line)
      if (/^\s*【[^】]*】\s*$/.test(safe)) {
        return `<span class="world-sec-title">${safe}</span>`
      }
      if (/^\s*[-•·*]\s+/.test(safe) || /^\s*\d+[.、．]/.test(safe)) {
        return `<span class="world-sec-item">${safe}</span>`
      }
      return safe.replace(/^(\s*)(【[^】]*】)/, (m, indent, tag) => `${indent}<span class="world-sec-tag">${tag}</span>`)
    })
    .join('\n')
}
const polishHighlightHtml = computed(() => toWorldHighlightHtml(polishContent.value))

async function loadWorldSettings() {
  try {
    const data = await api.getWorldSettings()
    worldItems.value = data.list || []
    const active = activeWorld.value
    if (active) {
      selectedWorldId.value = active.id
      worldContent.value = active.content || ''
    }
  } catch {}
}

function openLorebook() {
  if (activeWorld.value) showLorebook.value = true
}

function openWorldSetting() {
  worldSaved.value = false
  worldDirty.value = false
  showNewInput.value = false
  worldNewName.value = ''
  showWorldModal.value = true
  loadWorldSettings()
}

function closeWorldSetting() {
  showWorldModal.value = false
}

function selectWorld(item) {
  if (selectedWorldId.value === item.id) return
  selectedWorldId.value = item.id
  worldContent.value = item.content || ''
  worldDirty.value = false
  activateWorld(item.id)
}

function startNew() {
  showNewInput.value = true
  worldNewName.value = ''
  nextTick(() => newNameInput.value?.focus())
}

async function confirmNew() {
  const name = worldNewName.value.trim()
  if (!name) return
  worldSaving.value = true
  try {
    const result = await api.createWorldSetting({ name, content: '' })
    if (!result?.ok) throw new Error(result?.error || '创建失败')
    showNewInput.value = false
    worldNewName.value = ''
    await loadWorldSettings()
    selectedWorldId.value = result.item.id
    worldContent.value = ''
    worldDirty.value = false
    activateWorld(result.item.id, { silent: true })
    showToast(`已创建世界观「${name}」`, 'success')
  } catch (err) {
    console.error('[world] create failed:', err)
    showToast(`创建世界观失败: ${err?.message || '未知错误'}`, 'error')
  } finally {
    worldSaving.value = false
  }
}

async function saveWorld() {
  if (worldSaving.value) return
  worldSaving.value = true
  try {
    let targetId = selectedWorldId.value
    if (!targetId) {
      // 兜底：没有任何世界观（如旧库空表）时，把当前内容存为新的一套并激活
      const created = await api.createWorldSetting({ name: '默认世界观', content: worldContent.value.trim() })
      if (!created?.ok) throw new Error(created?.error || '创建失败')
      targetId = created.item.id
      await api.activateWorldSetting(targetId)
    } else {
      const result = await api.updateWorldSetting(targetId, { content: worldContent.value.trim() })
      if (!result?.ok) throw new Error(result?.error || '保存失败')
    }
    selectedWorldId.value = targetId
    worldDirty.value = false
    worldSaved.value = true
    setTimeout(() => worldSaved.value = false, 2000)
    await loadWorldSettings()
    showToast('世界观已保存', 'success')
  } catch (err) {
    console.error('[world] save failed:', err)
    showToast(`世界观保存失败: ${err?.message || '未知错误'}`, 'error')
  } finally {
    worldSaving.value = false
  }
}

async function activateWorld(id, { silent = false } = {}) {
  try {
    const result = await api.activateWorldSetting(id)
    if (!result?.ok) throw new Error(result?.error || '切换失败')
    await loadWorldSettings()
    if (!silent) showToast(`已激活世界观「${result.item?.name || ''}」`, 'success')
  } catch (err) {
    console.error('[world] activate failed:', err)
    showToast(`切换世界观失败: ${err?.message || '未知错误'}`, 'error')
  }
}

async function handleDelete(item) {
  if (worldItems.value.length <= 1) {
    showToast('至少保留一套世界观')
    return
  }
  const ok = await confirmFn({
    title: '删除世界观',
    message: `确定要删除「${item.name}」吗？`,
    okText: '删除',
    danger: true,
  })
  if (!ok) return
  try {
    const result = await api.deleteWorldSetting(item.id)
    if (!result?.ok) throw new Error(result?.error || '删除失败')
    if (selectedWorldId.value === item.id) {
      selectedWorldId.value = null
      worldContent.value = ''
      worldDirty.value = false
    }
    await loadWorldSettings()
    if (!selectedWorldId.value) {
      const first = worldItems.value.find(w => w.id !== item.id)
      if (first) {
        selectedWorldId.value = first.id
        worldContent.value = first.content || ''
      }
    }
    showToast(`已删除世界观「${item.name}」`, 'success')
  } catch (err) {
    console.error('[world] delete failed:', err)
    showToast(`删除世界观失败: ${err?.message || '未知错误'}`, 'error')
  }
}

function startRename(item) {
  editingNameId.value = item.id
  editNameValue.value = item.name
  nextTick(() => {
    const el = editNameInput.value
    if (el) {
      if (Array.isArray(el)) el[0]?.focus?.()
      else el.focus?.()
    }
  })
}

async function renameWorld(item) {
  if (editingNameId.value !== item.id) return
  const name = editNameValue.value.trim()
  editingNameId.value = null
  if (!name || name === item.name) return
  try {
    const result = await api.updateWorldSetting(item.id, { name })
    if (!result?.ok) throw new Error(result?.error || '重命名失败')
    await loadWorldSettings()
    showToast(`已重命名为「${name}」`, 'success')
  } catch (err) {
    console.error('[world] rename failed:', err)
    showToast(`重命名失败: ${err?.message || '未知错误'}`, 'error')
  }
}

// ═══════════════════════════════════════
// 世界观 AI 一键润色（酒馆世界书风格扩写）
// ═══════════════════════════════════════
const showPolishModal = ref(false)
const polishLoading = ref(false)
const polishError = ref('')
const polishContent = ref('')

function openPolish() {
  const source = worldContent.value.trim()
  if (!source || polishLoading.value) return
  polishError.value = ''
  polishContent.value = ''
  showPolishModal.value = true
  runPolish()
}

function closePolishModal() {
  showPolishModal.value = false
  polishLoading.value = false
  polishError.value = ''
  polishContent.value = ''
}

async function runPolish() {
  if (polishLoading.value) return
  const source = worldContent.value.trim()
  if (!source) {
    polishError.value = '当前世界观内容为空，请先填写内容再润色'
    return
  }
  polishLoading.value = true
  polishError.value = ''
  polishContent.value = ''
  try {
    const item = worldItems.value.find(w => w.id === selectedWorldId.value)
    // 请求体带上系统破限词，保证扩写创作自由
    let jailbreak = ''
    try {
      const rules = await api.getSystemRules()
      jailbreak = rules?.content || ''
    } catch {}
    const result = await api.polishWorldSetting({
      name: item?.name || '',
      content: source,
      jailbreak,
    })
    if (!result?.ok || !result.content) {
      throw new Error(result?.error || '润色失败，请稍后重试')
    }
    polishContent.value = result.content
  } catch (err) {
    polishError.value = err?.message || '润色失败，请稍后重试'
  } finally {
    polishLoading.value = false
  }
}

async function confirmPolish() {
  if (!polishContent.value) return
  worldContent.value = polishContent.value
  worldDirty.value = true
  worldSaved.value = false
  closePolishModal()
  await saveWorld()
}

async function openCharDetail(c) {
  detailChar.value = c
  detailVisible.value = true
}

// ── 角色置顶 ──
const { burstKey, burst: burstPin } = useBurst()

// 首屏错峰入场：.stagger 的动画跑完就摘掉，不能常驻。
// 常驻有两个副作用：① 位移过渡前的自检会读到时长更长的入场动画，判定成 animation
// 后整段 FLIP 被跳过，卡片直接跳位；② DOM 位移会让入场动画重播，重排的卡片先「消失」
// 再淡回来。摘掉后两个问题都没有，入场动画仍照常播一次。
const gridStagger = ref(true)
let staggerTimer = null
onMounted(() => {
  // 最长一档错峰是 440ms 延迟 + 450ms 动画
  staggerTimer = setTimeout(() => { gridStagger.value = false }, 1000)
})
onUnmounted(() => {
  clearTimeout(staggerTimer)
  closeRecruit()
})

// 置顶按钮：先播一次爆心特效，再切状态（重排由 TransitionGroup 的 FLIP 兜住）
function onPinClick(c) {
  burstPin(c.id)
  chat.togglePin(c)
}

// 侧栏右键菜单用 ?char= / ?recruit= 直达角色详情和招募
watch(() => [route.query.char, chat.characters.length], ([id]) => {
  const c = id && chat.characters.find(x => String(x.id) === String(id))
  if (!c) return
  openCharDetail(c)
  router.replace({ query: {} })
}, { immediate: true })
watch(() => route.query.recruit, recruitQuery => {
  if (!recruitQuery) return
  openRecruit()
  router.replace({ query: {} })
}, { immediate: true })

function closeCharDetail() {
  detailVisible.value = false
  detailChar.value = null
}

async function onCharSaved(c) {
  await chat.loadCharacters()
  const updated = chat.characters.find(x => x.id === c.id)
  if (updated) detailChar.value = updated
}

function openRelationGraph(c) {
  showRelationGraph.value = true
}

function openDeduction(c) {
  detailChar.value = c
  deductionMode.value = 'character'
  deductionUserName.value = ''
  showDeductionModal.value = true
}

function onGraphAutoDeduce() {
  showUserRelationGraph.value = false
  deductionMode.value = 'user'
  deductionUserName.value = userNickname.value || 'User'
  showDeductionModal.value = true
}

async function onDeductionSaved() {
  await chat.loadCharacters()
  if (detailChar.value) {
    const updated = chat.characters.find(x => x.id === detailChar.value.id)
    if (updated) detailChar.value = updated
  }
}

// ── 角色头像 ──
const showCharAvatarPicker = ref(false)
const myImages = ref([]), myImagesLoading = ref(false)
async function loadMyImages() {
  myImagesLoading.value = true
  try {
    const { images } = await api.listGalleryImages(120, 0, '', 'user')
    myImages.value = images.map(image => image.url)
  } catch { myImages.value = [] }
  finally { myImagesLoading.value = false }
}

const recentImages = ref([])
const recentLoading = ref(false)

function openCharAvatarEditor() {
  recentImages.value = []
  showCharAvatarPicker.value = true
}

async function switchToRecent() {
  if (recentImages.value.length > 0) return
  if (!detailChar.value?.id) return
  recentLoading.value = true
  try {
    const d = await api.getRecentImages(detailChar.value.id)
    recentImages.value = d.images || []
  } catch {} finally { recentLoading.value = false }
}

async function onCharAvatarSave(base64) {
  if (!detailChar.value) return
  const id = detailChar.value.id
  const before = detailChar.value.avatar_path || ''
  await api.uploadAvatar(id, base64 || '')
  await chat.loadCharacters()
  const updated = chat.characters.find(x => x.id === id)
  if (updated) detailChar.value = updated
  emitCharacterAvatarChanged({ characterId: id, previousVersion: before, nextVersion: updated?.avatar_path || '', ok: true })
}

async function removeCharAvatar() {
  if (!detailChar.value) return
  const ok = await confirmFn({
    title: '移除头像',
    message: `确定要移除「${detailChar.value.display_name}」的头像吗？`,
    okText: '移除',
    danger: true,
  })
  if (!ok) return
  await api.uploadAvatar(detailChar.value.id, '')
  await chat.loadCharacters()
  const updated = chat.characters.find(x => x.id === detailChar.value.id)
  if (updated) detailChar.value = updated
}

// ── 初始化 ──
onMounted(async () => {
  await loadUserAvatar()
  await loadUserConfig()
  loadWorldSettings()
  if (chat.characters.length === 0) await chat.loadCharacters()
  // 文件夹列表（含各组成员数）与角色一起在首屏拉取
  folderStore.load()
  // 拉一次宝箱状态，驱动入口卡上的「可开启」小圆点
  backpackStore.fetchItems()
  // 拉今天的《邻舍日报》，驱动报纸入口卡的未读红点
  loadTodayPaper()
})
</script>

<style scoped>
.recruit-step-enter-active, .recruit-step-leave-active { transition: opacity 0.3s var(--ease-out); }
.recruit-step-enter-from, .recruit-step-leave-to { opacity: 0; }
.recruit-image-status { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin: 0 0 10px; color: var(--text-secondary); font-size: var(--fs-xs); line-height: 1.6; }
.recruit-image-status > span { flex: 1 1 200px; }
.tavern-view {
  padding: 32px;
  overflow-y: auto;
  height: 100vh; height: 100dvh;
  flex: 1;
}

.page-header {
  margin-bottom: 24px;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform, opacity;
}
.page-header.header-hidden { transform: translateY(-100%); margin-bottom: 0; opacity: 0; pointer-events: none; }
.page-header h2 { font-size: 24px; color: var(--text-bright); font-weight: 700; }
.is-clickable { cursor: pointer; }

/* ── 卡片共用：视觉样式走全局 .card，这里只保留布局 ── */
.card {
  padding: 20px 24px;
}

/* 横向资料条、酒馆生活与配置条。 */
.tavern-view { container-type: inline-size; }
.page-header h2 { display: flex; align-items: center; gap: 14px; font-family: inherit; font-size: 24px; }
.page-header h2::before { content: ''; width: 6px; height: 1em; border-radius: 6px; background: var(--tavern-coral); }
.tavern-lobby { display: grid; gap: 18px; margin-bottom: 12px; }
.lobby-identity, .tavern-life-group {
  border-radius: 24px;
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
  box-shadow: inset 0 1px 0 var(--glass-border), 0 4px 14px var(--tavern-paper-shadow);
}
.lobby-identity { display: grid; grid-template-columns: 72px minmax(0, 1fr); align-items: center; gap: 18px; min-height: 128px; padding: 20px 24px; }
.lobby-profile { display: grid; grid-template-columns: minmax(64px, auto) minmax(0, 1fr); align-items: center; gap: 18px; min-width: 0; min-height: 72px; cursor: pointer; border-radius: 12px; text-align: left; transition: color .3s; }
.lobby-profile:focus-visible { outline: 2px solid var(--accent); outline-offset: 6px; }
.lobby-profile:hover .lobby-name { color: var(--accent); }
.lobby-name-row { display: flex; align-items: center; gap: 6px; }
.lobby-participation { display: inline-flex; flex: none; color: var(--tavern-muted); }
.lobby-participation.is-active { color: var(--tavern-coral); }
.participation-slash { transition: opacity var(--dur-interaction) var(--ease-standard); }
.lobby-participation.is-active .participation-slash { opacity: 0; }
.lobby-name { transition: color .3s; }
.lobby-person { min-width: 0; display: flex; flex-direction: column; gap: 6px; max-width: 140px; }
.user-avatar { width: 72px; height: 72px; border-radius: 50%; border: 3px solid var(--tavern-paper-center); box-shadow: 0 3px 6px var(--tavern-paper-shadow); display: grid; place-items: center; color: var(--tavern-ink); font-size: var(--fs-2xl); cursor: pointer; transition: transform .3s; }
.user-avatar:hover { transform: translateY(-3px); }
.user-avatar:focus-visible { outline: 2px solid var(--tavern-coral); outline-offset: 4px; }
.lobby-name { margin: 0; font-family: inherit; font-weight: 700; font-size: 20px; line-height: 1.35; color: var(--tavern-ink); overflow-wrap: anywhere; }
.lobby-gender { color: var(--tavern-muted); font-family: inherit; font-weight: 500; font-size: 13px; line-height: 1.4; }
.lobby-appearance { margin: 0; min-width: 0; padding-left: 20px; border-left: 1px solid var(--tavern-button-line); font-family: inherit; font-weight: 500; font-size: 13px; line-height: 1.8; color: var(--tavern-muted); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; overflow-wrap: anywhere; }
.tavern-config-group { border: 1px solid color-mix(in srgb, var(--tavern-button-line) 60%, transparent); border-radius: 24px; background: linear-gradient(110deg, color-mix(in srgb, var(--tavern-paper-edge) 55%, transparent), color-mix(in srgb, var(--tavern-paper-center) 65%, transparent), color-mix(in srgb, var(--tavern-paper-edge) 55%, transparent)); backdrop-filter: var(--glass-blur); -webkit-backdrop-filter: var(--glass-blur); box-shadow: 0 5px 14px var(--tavern-paper-shadow); padding: 8px 5%; }
.tavern-config-group .relation-entry-text { flex-direction: row; align-items: baseline; flex-wrap: wrap; gap: 8px 16px; }
.tavern-config-group .relation-entry-title { white-space: nowrap; color: var(--tavern-ink); }
.tavern-life-group .relation-entry-title, .mailbox-label { font-family: inherit; font-weight: 700; font-size: 13px; line-height: 1.4; color: var(--tavern-ink); }
.tavern-life-group .relation-entry-icon svg { width: 24px; height: 24px; }
.tavern-life-group .relation-entry-text { min-height: 40px; }
.profile-edit-form { display: grid; gap: 16px; }
.profile-edit-field { display: grid; gap: 8px; font-size: var(--fs-base); color: var(--text-secondary); }
.profile-appearance-actions { display: flex; flex-wrap: wrap; gap: 10px 8px; }
.profile-participation { grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
.mailbox-badge { position: absolute; top: 12px; right: 20%; min-width: 18px; height: 18px; padding: 0 5px; border-radius: var(--radius-full); background: var(--accent); color: var(--bg-secondary); font-size: var(--fs-xs); display: grid; place-items: center; }
.backpack-dot { min-width: 9px; width: 9px; height: 9px; padding: 0; }
.life-badge { top: -5px; right: -7px; font-weight: 700; }
.life-badge-enter-active, .life-badge-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.life-badge-enter-from, .life-badge-leave-to { opacity: 0; }

/* ── 酒馆生活与创作配置 ── */
.relation-entry-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-bottom: 0;
}
.tavern-feature-group {
  min-width: 0;
  padding: 4px;
}
.tavern-life-group { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); min-height: 140px; padding: 12px; }
.tavern-life-group .relation-entry-icon { background: color-mix(in srgb, var(--tavern-coral) 12%, var(--tavern-surface)); border-radius: 14px; width: 44px; height: 44px; }
.tavern-config-group { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-bottom: 16px; }
.tavern-config-group .relation-entry.is-disabled { opacity: .5; cursor: not-allowed; }
.relation-entry {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  color: var(--text-primary);
  cursor: pointer;
  text-align: left;
  transition: background-color .3s, color .3s;
}
.relation-entry::after { content: ''; position: absolute; background: var(--tavern-button-line); opacity: .65; pointer-events: none; }
.tavern-life-group .relation-entry:not(:last-child)::after { width: 1px; right: 0; top: 18px; bottom: 18px; }
.tavern-config-group .relation-entry:not(:last-child)::after { width: 1px; right: 0; top: 12px; bottom: 12px; }
.tavern-life-group .relation-entry { flex-direction: column; justify-content: center; gap: 6px; padding: 8px; text-align: center; }
.relation-entry-icon {
  position: relative;
  isolation: isolate;
  width: 44px; height: 44px; border-radius: var(--radius-md);
  background: transparent;
  display: grid; place-items: center;
  color: var(--tavern-coral);
  flex-shrink: 0;
  pointer-events: none;
  transition: color var(--dur-interaction), transform var(--dur-base) var(--ease-out);
}
.relation-entry-icon::before {
  content: '';
  position: absolute;
  inset: -6px;
  z-index: -1;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(var(--accent-rgb), .2), rgba(var(--accent-rgb), .08) 48%, rgba(var(--accent-rgb), 0) 74%);
  opacity: 0;
  pointer-events: none;
  transition: opacity .3s ease;
}
.tavern-config-group .relation-entry-icon { width: 24px; height: 24px; background: transparent; }
.relation-entry-text { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.tavern-life-group .relation-entry-text { min-height: 40px; align-items: center; }
.tavern-config-group .relation-entry { justify-content: center; text-align: center; }
.tavern-config-group .relation-entry-text { flex: 0 1 auto; justify-content: center; align-items: center; }
.relation-entry-title { font-size: 13px; line-height: 1.4; font-weight: 600; overflow-wrap: anywhere; }
.relation-entry-hint { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--fs-sm); line-height: 1.4; color: var(--text-secondary); }
.relation-entry-arrow { flex-shrink: 0; color: var(--text-secondary); }
.relation-entry:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; background: rgba(var(--accent-rgb), .08); }
.relation-entry:focus-visible .relation-entry-icon { --entry-open: 1; }
@media (hover: hover) and (pointer: fine) {
  .relation-entry:hover { background: rgba(var(--accent-rgb), .06); }
  .relation-entry:hover .relation-entry-icon { color: var(--accent-hover); }
  .relation-entry:hover .relation-entry-icon::before { opacity: 1; }
  .tavern-config-group .relation-entry:hover .relation-entry-icon { --entry-open: 1; }
}
.relation-entry:is(:active, [data-pressed]) { background: rgba(var(--accent-rgb), .13); }
@media (prefers-reduced-motion: no-preference) {
  .tavern-life-group .relation-entry-icon {
    transform: translateY(calc(-2px * var(--entry-open, 0))) scale(calc(1 + .05 * var(--entry-open, 0)));
  }
  .relation-entry:is(:active, [data-pressed]) .relation-entry-icon {
    transform: translateY(1px) scale(.94);
    transition-duration: var(--dur-fast);
  }
}

/* ── 今日报纸入口卡片 ── */
.newspaper-icon {
  background: rgba(var(--accent-rgb), 0.08);
  color: #a8763e;
}
.newspaper-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-left: 7px;
  border-radius: 50%;
  background: var(--accent);
  vertical-align: 2px;
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.15);
}

/* ── 世界观标签行（档案页签导航） ── */
.world-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
  align-items: flex-end;
  padding: 2px 8px 0;
  border-bottom: 1px solid rgba(120, 90, 60, 0.14);
}

.world-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 8px 15px 9px;
  border-radius: 11px 11px 0 0;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  background: transparent;
  color: rgba(90, 70, 55, 0.62);
  border: 1px solid transparent;
  border-bottom: none;
  margin-bottom: -1px;
  opacity: 0.62;
  transition: all 0.18s ease;
  user-select: none;
  white-space: nowrap;
}
.world-tag:hover:not(.world-tag-selected) {
  opacity: 1;
  background: rgba(255, 255, 255, 0.5);
  color: #5a4638;
}
.world-tag-selected {
  background: linear-gradient(180deg, #fffdf8 0%, #fdfaf3 100%);
  color: var(--accent-hover);
  font-weight: 700;
  border-color: rgba(120, 90, 60, 0.16);
  border-bottom-color: #fdfaf3;
  border-radius: 12px 12px 0 0;
  opacity: 1;
  box-shadow: 0 -3px 10px rgba(90, 60, 40, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.85);
}

.world-tag-act {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px; height: 18px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.15s, background 0.15s, color 0.15s;
  flex-shrink: 0;
}
.world-tag:hover .world-tag-act {
  opacity: 0.6;
}
.world-tag-act:hover {
  opacity: 1 !important;
}

.world-tag-edit:hover {
  background: rgba(var(--accent-rgb), 0.12);
  color: var(--accent-hover);
}

.world-tag-del:hover {
  color: #dc3c3c !important;
  background: rgba(220, 60, 60, 0.16);
}

.world-tag-rename-input {
  width: 90px;
  padding: 3px 6px;
  font-size: 13px;
  color: var(--town-paper-ink);
  background: #fffdf8;
  border: 1px solid rgba(var(--accent-rgb), 0.4);
  border-radius: 6px;
  outline: none;
  font-family: inherit;
}

.world-tag-add {
  padding: 0;
  width: 26px; height: 26px;
  justify-content: center;
  align-self: flex-end;
  margin: 0 3px 9px;
  opacity: 0.4;
  font-weight: 300;
  font-size: 19px;
  line-height: 1;
  color: #8a6f5c;
  background: transparent;
  border: none;
  border-radius: 50%;
  transition: all 0.18s ease;
}
.world-tag-add:hover {
  opacity: 1;
  background: rgba(var(--accent-rgb), 0.1);
  color: var(--accent-hover);
}

/* ── 新建名称行 ── */
.world-new-row {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
  padding: 10px 12px;
  background: rgba(var(--accent-rgb), 0.05);
  border: 1px solid rgba(var(--accent-rgb), 0.12);
  border-radius: 12px;
  animation: world-new-pop 0.2s ease;
}
@keyframes world-new-pop {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}

.world-name-input {
  flex: 1;
}

/* ── 世界观编辑弹窗（档案面板） ── */
.world-modal-panel {
  position: relative;
  width: min(760px, 96vw);
  background: #f5f0e8;
  border-radius: 24px;
  box-shadow: 0 24px 70px rgba(58, 42, 30, 0.22), 0 3px 12px rgba(58, 42, 30, 0.06);
}
.world-modal-overlay.modal-fade-enter-active,
.world-modal-overlay.modal-fade-leave-active { transition-duration: 0.3s; }
.world-modal-overlay.modal-fade-enter-active .world-modal-panel { animation-duration: 0.3s; }
.world-modal-panel::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 150px;
  background: radial-gradient(120% 100% at 22% 0%, rgba(var(--accent-rgb), 0.11) 0%, rgba(var(--accent-rgb), 0.04) 55%, transparent 100%);
  pointer-events: none;
}
.world-modal-panel .world-modal-header {
  padding: 26px 30px 14px;
  border-bottom: none;
}
.world-modal-panel .world-modal-title {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.world-modal-panel .world-modal-title h3 {
  font-size: 21px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #3b2f26;
}
.world-modal-subtitle {
  font-size: 12px;
  letter-spacing: 0.5px;
  color: rgba(90, 70, 55, 0.55);
}
.world-header-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.world-active-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.4px;
  color: #c06a52;
  background: rgba(var(--accent-rgb), 0.08);
  border: 1px solid rgba(var(--accent-rgb), 0.18);
  max-width: 170px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.world-modal-panel .modal-body {
  display: flex;
  flex-direction: column;
  gap: 0;
  padding: 0 30px 24px;
}
.world-modal-panel .modal-body > * {
  flex-shrink: 0;
}

/* 文档编辑面板 */
.world-editor {
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
  background: #fdfaf3;
  border: 1px solid rgba(120, 90, 60, 0.1);
  border-top: none;
  border-radius: 0 0 16px 16px;
  box-shadow: 0 12px 28px rgba(90, 60, 40, 0.06);
  margin-bottom: 28px;
}
.world-editor-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 8px 0;
  background: transparent;
}
.world-editor-label {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 3px;
  color: rgba(120, 90, 60, 0.4);
}
.world-editor-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.btn-polish {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
}

.world-editor-body {
  position: relative;
}
.world-editor .world-textarea {
  position: relative;
  z-index: 1;
  min-height: 520px;
  resize: vertical;
  font-family: inherit;
  font-size: 14px;
  line-height: 2.1;
  letter-spacing: 0.2px;
  color: #4a4038;
  padding: 32px 42px 26px;
  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  white-space: pre-wrap;
  overflow-wrap: break-word;
  word-break: normal;
  scrollbar-width: thin;
  scrollbar-color: rgba(176, 130, 90, 0.3) transparent;
}
.world-editor .world-textarea::-webkit-scrollbar {
  width: 6px; height: 6px;
}
.world-editor .world-textarea::-webkit-scrollbar-track {
  background: transparent;
}
.world-editor .world-textarea::-webkit-scrollbar-thumb {
  background: rgba(176, 130, 90, 0.16);
  border-radius: 999px;
  transition: background 0.2s ease;
}
.world-editor-body:hover .world-textarea::-webkit-scrollbar-thumb {
  background: rgba(176, 130, 90, 0.34);
}
.world-editor-body:hover .world-textarea::-webkit-scrollbar-thumb:hover {
  background: rgba(176, 130, 90, 0.52);
}
.world-editor .world-textarea::placeholder {
  color: rgba(90, 70, 55, 0.35);
}
.world-editor .world-textarea::selection {
  background: rgba(var(--accent-rgb), 0.2);
}
.world-editor .world-textarea:focus {
  outline: none;
  box-shadow: none;
}
.world-editor-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 42px 12px;
  background: transparent;
}
.world-char-count {
  font-size: 12px;
  color: rgba(90, 70, 55, 0.55);
}
.world-saved-hint {
  font-size: 12.5px;
  color: #4caf84;
  font-weight: 500;
}

/* Footer 操作区 */
.world-rule-button {
  margin-right: auto;
}

.world-modal-panel .modal-actions {
  flex-shrink: 0;
  margin: 0;
  padding: 8px 30px 12px;
  border-top: 1px solid rgba(120, 90, 60, 0.08);
}

/* ── 世界观 AI 润色弹窗 ── */
.polish-modal-panel {
  width: min(720px, 96vw);
}
.polish-tip {
  padding: 14px 16px;
  border-radius: 12px;
  background: rgba(var(--accent-rgb), 0.05);
  border: 1px dashed rgba(var(--accent-rgb), 0.28);
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.7;
}
.polish-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 60px 0;
  color: var(--text-secondary);
  font-size: 14px;
}
.polish-spinner {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid rgba(var(--accent-rgb), 0.18);
  border-top-color: var(--accent);
  animation: polish-spin 0.8s linear infinite;
}
@keyframes polish-spin {
  to { transform: rotate(360deg); }
}
.polish-error {
  padding: 18px;
  border-radius: 12px;
  background: rgba(255, 77, 79, 0.07);
  border: 1px solid rgba(255, 77, 79, 0.18);
}
.polish-error-text {
  margin: 0 0 14px;
  color: var(--danger);
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
}
.polish-error-actions {
  margin-top: 0 !important;
}
.polish-preview-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.polish-preview-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-secondary);
}
.polish-preview {
  max-height: 48vh;
  overflow-y: auto;
  background: #fdfaf3;
  border: 1px solid rgba(120, 90, 60, 0.1);
  border-radius: 12px;
  padding: 24px 30px;
  scrollbar-width: none;
}
.polish-preview::-webkit-scrollbar { width: 6px; height: 6px; }
.polish-preview:hover { scrollbar-width: thin; }
.polish-preview::-webkit-scrollbar-track { background: transparent; }
.polish-preview::-webkit-scrollbar-thumb { background: transparent; border-radius: 999px; }
.polish-preview:hover::-webkit-scrollbar-thumb { background: rgba(176, 130, 90, 0.22); }
.polish-preview pre {
  margin: 0;
  font-family: inherit;
  font-size: 13.5px;
  line-height: 1.95;
  color: var(--text-primary);
  white-space: pre-wrap;
  word-break: break-word;
}
.polish-preview :deep(.world-sec-title) {
  display: block;
  margin: 22px 0 9px;
  font-size: 14.5px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #8f4a33;
  border-left: 3px solid rgba(var(--accent-rgb), 0.4);
  padding: 1px 0 1px 9px;
}
.polish-preview :deep(.world-sec-title:first-child) {
  margin-top: 0;
}
.polish-preview :deep(.world-sec-tag) {
  font-weight: 700;
  color: #a05740;
  background: rgba(var(--accent-rgb), 0.1);
  border-radius: 4px;
  padding: 1px 5px;
}
.polish-preview :deep(.world-sec-item) {
  display: block;
  margin: 4px 0;
  color: #4a4038;
}

.inline-input {
  background: var(--bg-secondary);
  border: 1px solid var(--accent);
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 13px;
  color: var(--text-bright);
  outline: none;
  font-family: inherit;
}
/* ── 角色网格 ── */
/* ── 文件夹筛选栏 ── */
.folder-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.folder-chip {
  user-select: none;
  max-width: 220px;
  /* 提示可拖动；实际拖拽用 HTML5 draggable，不依赖光标样式 */
  cursor: grab;
}
.folder-chip:active { cursor: grabbing; }
/* 正在被拖走的那一枚：淡出让位 */
.folder-chip.is-dragging {
  opacity: 0.35;
  cursor: grabbing;
}
/* 拖到谁头上，谁高亮成"将插到这里" */
.folder-chip.is-drop-target {
  outline: 2px dashed var(--accent);
  outline-offset: 2px;
}
.folder-chip-name {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.folder-chip-count {
  font-size: 10px;
  font-weight: 600;
  line-height: 1.5;
  padding: 0 6px;
  border-radius: var(--radius-full);
  background: rgba(0, 0, 0, 0.06);
  color: var(--text-secondary);
}
.folder-chip.active .folder-chip-count {
  background: rgba(var(--accent-rgb), 0.16);
  color: var(--accent);
}
.folder-manage-entry,
.folder-manage-entry:active { cursor: pointer; text-align: center; }

/* 空状态（文件夹为空），皮肤走全局 .empty */
.char-empty {
  margin-top: 8px;
}

.section-title {
  font-size: 15px; font-weight: 600; color: var(--text-secondary);
  margin-bottom: 14px;
}

.char-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 14px;
}

.char-card {
  position: relative;
  background: var(--glass-bg);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 20px 12px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* ── 状态标记 ── */
.char-card-badges {
  position: absolute;
  top: 6px;
  right: 6px;
  display: flex;
  gap: 3px;
  z-index: 1;
}

.char-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dot-moments { background: #b0a0d0; }
.dot-proactive { background: #e8a87c; }
.dot-events { background: #c0a0a0; }

/* ── 左上角置顶按钮（常驻半透明，悬停加深） ── */
.char-pin-btn {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  box-sizing: border-box;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  user-select: none;
  transition: all 0.2s ease;
  opacity: 0.5;
}

.char-pin-btn:hover {
  opacity: 1;
  background: rgba(var(--accent-rgb), 0.08);
  color: var(--accent);
}

.char-pin-btn.pinned {
  opacity: 1;
  color: var(--accent);
  background: rgba(var(--accent-rgb), 0.1);
}

.char-card:hover {
  background: rgba(255, 255, 255, 0.45);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transform: translateY(-2px);
}

/* ── 置顶 / 取消置顶后卡片重排：TransitionGroup 的 FLIP 位移过渡 ── */
.char-card.char-pin-move {
  transition: transform var(--dur-slow) var(--ease-out);
}
.char-pin-enter-active,
.char-pin-leave-active {
  transition: opacity 0.3s var(--ease-standard), transform 0.3s var(--ease-standard);
}
.char-pin-enter-from,
.char-pin-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

.char-card-avatar {
  width: 64px; height: 64px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 24px; font-weight: 700;
  flex-shrink: 0;
}

.char-card-name {
  font-size: 14px; font-weight: 600; color: var(--text-bright);
  text-align: center;
  line-height: 1.3;
  overflow: hidden; text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}



.char-card-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: center;
}

.char-card-status {
  font-size: 11px; color: var(--text-secondary);
}
.char-card-status.active { color: var(--accent); }
.char-card-status.idle { color: var(--text-secondary); }

.char-rel-badge {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(var(--accent-rgb), 0.1);
  color: var(--accent);
  font-size: 10px;
  font-weight: 600;
}

.char-card-edit-row {
  display: flex;
  justify-content: center;
  gap: 4px;
  margin-top: 2px;
}

.char-card-edit {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 3px 10px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.04);
  color: var(--text-secondary);
  font-size: 10px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
}
.char-card-edit:hover {
  background: rgba(var(--accent-rgb), 0.12);
  color: var(--accent);
}

/* ── 招募卡片 ── */
.recruit-card {
  border-style: dashed;
  border-color: rgba(var(--accent-rgb), 0.35);
  justify-content: center;
  min-height: 160px;
}
.recruit-card:hover {
  border-color: var(--accent);
  background: rgba(var(--accent-rgb), 0.06);
}

.recruit-plus {
  width: 48px; height: 48px;
  border-radius: 50%;
  background: rgba(var(--accent-rgb), 0.12);
  color: var(--accent);
  display: flex; align-items: center; justify-content: center;
  font-size: 28px; font-weight: 300;
}
.recruit-card span {
  font-size: 13px; color: var(--accent); font-weight: 500;
}

/* ── 表情包管理入口卡片 ── */
.emoji-manage-card {
  border-style: dashed;
  border-color: rgba(255, 184, 0, 0.35);
  justify-content: center;
  min-height: 160px;
}
.emoji-manage-card:hover {
  border-color: var(--accent);
  background: rgba(var(--accent-rgb), 0.06);
}
.standing-manage-card { border-color: var(--border-strong); text-align: center; cursor: pointer; }
.emoji-manage-icon {
  width: 34px; height: 34px;
  color: var(--accent);
  display: flex; align-items: center; justify-content: center;
}
.emoji-manage-icon svg {
  width: 100%; height: 100%;
  display: block;
}
.emoji-manage-card span {
  font-size: 13px;
  color: var(--accent);
  font-weight: 500;
}

/* ── 弹窗骨架已迁移至全局 .modal-*（styles/components.css）── */
.modal-wide { width: min(1100px, 97vw); }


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

.modal-hint { font-size: var(--fs-base); color: var(--text-secondary); margin: 0 0 14px; line-height: 1.5; }

.modal-actions {
  display: flex; justify-content: flex-end; gap: 10px; margin-top: 16px;
}
.modal-actions-between {
  justify-content: space-between;
}
.modal-actions-left {
  display: flex;
  gap: 10px;
}
.modal-actions-right {
  display: flex;
  gap: 10px;
}

.recruit-textarea { width: 100%; min-height: 80px; }
.recruit-actions {
  align-items: center;
  flex-wrap: wrap;
}
.recruit-import {
  display: flex;
  align-items: center;
  margin-right: auto;
  color: var(--text-secondary);
  font-size: var(--fs-sm);
}

.gen-error { margin-top: 10px; padding: 8px 12px; border-radius: 8px; background: rgba(255,77,79,0.06); color: var(--danger); font-size: 13px; white-space: pre-wrap; line-height: 1.5; }

/* ── 预览姓名可编辑 ── */
.preview-name-row {
  display: flex; gap: 10px;
}
.preview-name-input {
  font-size: 20px; font-weight: 700;
  flex: 1; min-width: 0;
}

/* ── 预览卡片 ── */
.preview-card {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 14px; padding: 18px;
}

.preview-name {
  font-size: 20px; font-weight: 700; color: var(--text-bright);
  margin-bottom: 8px;
}

.recruit-search-status {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 0;
  font-size: var(--fs-sm);
  line-height: 1.5;
  color: var(--text-primary);
}
.recruit-search-dot {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  border-radius: var(--radius-full);
  background: var(--text-secondary);
  transition: background-color var(--dur-interaction) var(--ease-standard);
}
.recruit-search-dot.is-found { background: var(--success); }
.recruit-live-status {
  position: relative;
  z-index: 11; /* 状态行位于扫描遮罩之上，智慧宫链接也可点击。 */
  margin: 0 0 10px;
  overflow-wrap: anywhere;
}
.preview-prompt {
  padding: 12px; border-radius: 10px;
  background: var(--bg-primary); border: 1px solid var(--glass-border);
  font-size: 12px; line-height: 1.7; white-space: pre-wrap; word-break: break-word;
  max-height: 500px; overflow-y: auto; color: var(--text-primary); font-family: inherit;
}

.recruit-appearance-hint {
  margin-top: 10px;
  font-size: 11px;
  color: var(--text-muted, #999);
  line-height: 1.5;
  text-align: center;
}
.recruit-appearance-hint a {
  color: var(--text-muted, #999);
  text-decoration: underline;
}

/* ── 角色详情弹窗 ── */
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
  background: rgba(255, 255, 255, 0.6);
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

/* 空状态——CTA 区域 */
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
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(0,0,0,0.06);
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
.float-card-btn {
  cursor: pointer;
  justify-content: space-between;
  gap: 0;
}
.float-card-btn:hover {
  border-color: var(--accent);
  box-shadow: 0 4px 20px rgba(var(--accent-rgb), 0.12);
}
.float-badge {
  font-size: 10px;
  padding: 2px 8px;
  border-radius: 10px;
  background: var(--bg-muted, #f0f0f0);
  color: var(--text-secondary);
}
.float-badge.active {
  background: rgba(var(--accent-rgb), 0.15);
  color: var(--accent);
}

/* override old layout styles */
.detail-layout { display: block; }
.detail-sidebar { display: none; }

.prompt-textarea { min-height: 500px; }

/* 角色详情 input/textarea — 与招募预览卡片统一 */
.modal-wide .prompt-textarea {
  padding: 12px;
  font-size: 12px;
  scrollbar-width: auto;
  scrollbar-color: var(--text-secondary) transparent;
}
.modal-wide .prompt-textarea::-webkit-scrollbar { width: 10px; }
.modal-wide .prompt-textarea::-webkit-scrollbar-track { background: transparent; }
.modal-wide .prompt-textarea::-webkit-scrollbar-thumb { background: var(--text-secondary); border-radius: 5px; }
.modal-wide .prompt-textarea::-webkit-scrollbar-thumb:hover { background: var(--text-primary); }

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

/* 弹窗动画已迁移至全局 animations.css */

/* ── 移动端 ── */
@container (max-width: 700px) {
  .tavern-config-group .relation-entry { flex-direction: column; gap: 5px; padding: 8px 2px; }
  .tavern-config-group .relation-entry-text { flex-direction: column; max-width: 100%; gap: 2px; }
  .tavern-config-group .relation-entry-arrow { display: none; }
  .tavern-config-group .relation-entry-title { display: flex; flex-direction: column-reverse; gap: 2px; }
  .config-brand { color: var(--text-secondary); font-size: var(--fs-sm); font-weight: 400; }
}
@container (max-width: 560px) {
  .tavern-life-group { grid-template-columns: repeat(8, minmax(0, 1fr)); padding: 8px; }
  .tavern-life-group .relation-entry { grid-column: span 2; padding-inline: 2px; }
  .tavern-life-group .relation-entry:nth-child(5) { grid-column: 2 / span 2; }
  .tavern-life-group .relation-entry::after { display: none; }
}
@media (max-width: 767px) {
  .tavern-view { padding: 16px; }
  .page-header {
    position: sticky; top: 0; z-index: 20;
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    padding: 8px 0; margin-bottom: 18px;
  }
  .char-grid {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: 10px;
  }
  .relation-entry-row { grid-template-columns: 1fr; gap: 12px; }
  .tavern-life-group .relation-entry { padding: 14px 4px; }
  .tavern-life-group .relation-entry-title { font-size: 13px; }
  .tavern-life-group .relation-entry-text { min-height: 30px; }
  .tavern-lobby { gap: 12px; }
  .lobby-identity { grid-template-columns: 52px minmax(0, 1fr); gap: 12px; min-height: 0; padding: 16px; }
  .user-avatar { width: 52px; height: 52px; }
  .lobby-person { max-width: none; }
  .lobby-profile { grid-template-columns: 1fr; gap: 10px; }
  .lobby-appearance { border-left: 0; border-top: 1px solid var(--tavern-button-line); padding: 10px 0 0; }
  .char-card { padding: 14px 8px 12px; }
  .char-card-avatar { width: 52px; height: 52px; font-size: 20px; }
  .char-card-name { font-size: 13px; }
  .char-card-edit { padding: 2px 8px; font-size: 10px; }
  .recruit-plus { width: 40px; height: 40px; font-size: 24px; }
  .recruit-card { min-height: 132px; }

  /* ── 弹窗移动端适配 ── */
  .modal-panel {
    width: 100vw;
    max-height: 100vh; max-height: 100dvh;
    border-radius: 0;
  }
  .modal-header {
    padding: 10px 16px;
    padding-top: calc(10px + env(safe-area-inset-top, 0px));
  }
  .modal-header h3 {
    font-size: 15px;
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-right: 8px;
  }
  .modal-close {
    flex-shrink: 0;
  }
  .modal-body {
    padding: 0 16px calc(16px + env(safe-area-inset-bottom, 0px));
  }
  .modal-actions {
    flex-wrap: wrap; gap: 8px;
  }
  .modal-actions-between {
    flex-direction: column; gap: 10px;
  }
  .modal-actions-left {
    flex-wrap: wrap; gap: 8px;
  }
  .modal-actions-right {
    flex-wrap: wrap; gap: 8px; justify-content: flex-end;
  }

  /* 世界观 / 润色弹窗移动端 */
  /* 世界观保留独立暖纸容器；安全区由遮罩统一留出。 */
  .world-modal-overlay {
    padding: calc(8px + env(safe-area-inset-top, 0px))
             calc(8px + env(safe-area-inset-right, 0px))
             calc(8px + env(safe-area-inset-bottom, 0px))
             calc(8px + env(safe-area-inset-left, 0px));
  }
  .world-modal-panel {
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    border-radius: 24px;
  }
  .world-modal-panel .world-modal-header { padding: 12px; gap: 8px; }
  .world-modal-panel .world-modal-title { flex-shrink: 0; }
  .world-modal-panel .world-modal-title h3 { font-size: var(--fs-lg); letter-spacing: 1px; margin: 0; }
  .world-modal-subtitle { display: none; }
  .world-header-right { min-width: 0; flex-shrink: 1; gap: 6px; }
  .world-active-badge { display: block; min-width: 0; max-width: 110px; padding: 3px 9px; }
  .world-modal-panel .modal-body { padding: 0 12px 12px; overscroll-behavior: contain; }
  .world-tags { flex-wrap: nowrap; overflow-x: auto; padding: 2px 0 0; gap: 2px; scrollbar-width: thin; }
  .world-tag { flex-shrink: 0; max-width: 100%; min-height: 44px; padding: 0 8px; gap: 2px; }
  .world-tag-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .world-tag-act { width: 44px; height: 44px; opacity: 0.7; }
  .world-tag-add { width: 44px; height: 44px; margin: 0; }
  .world-new-row { flex-wrap: wrap; padding: 8px; }
  .world-name-input { flex-basis: 100%; min-width: 0; }
  .world-editor { border-radius: 0 0 12px 12px; margin-bottom: 0; }
  .world-modal-panel .modal-body > .world-editor { flex: 1 0 260px; }
  .world-editor-body { display: flex; flex: 1; min-height: 0; }
  .world-editor-bar, .world-editor-meta { flex-shrink: 0; }
  .world-editor-bar { padding: 10px 12px 0; gap: 8px; }
  .world-editor-tools { width: 100%; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .world-editor .world-textarea { flex: 1; min-height: 160px; height: auto; resize: none; padding: 16px 12px; font-size: 16px; line-height: 1.8; }
  .world-editor-meta { padding: 4px 12px 10px; }
  .world-modal-panel .modal-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 0; padding: 10px 12px 12px; }
  .world-rule-button { grid-column: 1 / -1; margin-right: 0; }
  .polish-preview { max-height: 55vh; }

  /* 招募预览卡片 */
  .preview-card {
    padding: 14px;
  }
  .preview-name-row {
    flex-direction: column; gap: 6px;
  }
  .preview-name-input {
    font-size: 18px;
    padding: 4px 8px;
  }
  .preview-prompt {
    font-size: 14px;
    max-height: 350px;
  }

  /* 角色详情 */
  .detail-avatar-row {
    gap: 10px; margin-bottom: 12px;
  }
  .detail-rel-section {
    padding: 12px;
    margin-bottom: 14px;
  }
  /* .detail-rel-btn 移动端覆写已在全局 components.css */
  .detail-layout { flex-direction: column; }

  /* 移动端详情工具栏 */
  .mobile-detail-toolbar {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px;
    border-bottom: 1px solid var(--glass-border);
    background: rgba(0, 0, 0, 0.02);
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
    background: rgba(0, 0, 0, 0.04);
    color: var(--text-secondary);
    font-weight: 500;
  }
  .toolbar-badge {
    font-size: 10px;
    padding: 1px 6px;
    border-radius: 8px;
    background: var(--bg-muted, #f0f0f0);
    color: var(--text-secondary);
    flex-shrink: 0;
  }
  .toolbar-badge.active {
    background: rgba(var(--accent-rgb), 0.15);
    color: var(--accent);
  }

  .detail-avatar {
    width: 52px; height: 52px; font-size: 22px;
  }
  .detail-actions {
    flex-wrap: wrap; gap: 8px;
  }
  .detail-actions-right {
    margin-left: 0; flex-wrap: wrap; gap: 8px;
  }
  .modal-footer {
    padding: 8px 16px calc(12px + env(safe-area-inset-bottom, 0px));
  }
  .prompt-textarea {
    min-height: 350px; font-size: 16px;
  }
  .modal-wide .prompt-textarea {
    font-size: 16px;
  }
  .modal-wide .recruit-textarea {
    font-size: 16px;
  }
}

</style>
