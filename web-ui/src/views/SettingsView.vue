<template>
  <div ref="scrollEl" class="settings-view" @scroll="onSettingsScroll">
    <div class="page-header" :class="{ 'header-hidden': isMobile && !headerVisible }">
      <h2 @click="isMobile && toggleMobileSidebar()" :class="{ 'is-clickable': isMobile }">系统参数</h2>
      <div class="header-meta">
        <span class="hint">修改即时生效，无需重启</span>
        <update-tag />
      </div>
    </div>

    <div class="settings-grid">
      <!-- ComfyUI params: 对话配图 / 朋友圈配图 / 奇遇配图（Tab 切换） -->
      <div class="card comfy-params-card">
        <h3>画师串 & 分辨率</h3>
        <p class="fd">直接描述画面风格 或者 选择0~2个画风，英文逗号分隔，参考来源：<a href="https://anima.mooshieblob.com/" target="_blank" rel="noopener" class="ext-link">https://anima.mooshieblob.com/</a> · 分辨率越高出图越精细，代价是变慢。参考：5070ti 768×512 base约 7s/图|turbo 约2.5s/图</p>

        <linshe-tabs
          v-model="comfyTab"
          :options="comfyTabs"
          class="comfy-tabs"
        />

        <div class="comfy-form-stage">
          <Transition name="comfy-tab" mode="out-in">
            <div :key="comfyTab" class="comfy-form-inner">
              <div class="fav-input-row">
                <linshe-input
                  v-model="form[activeFields.artist]"
                  class="fi fav-input"
                  placeholder="画师串"
                  aria-label="画师串"
                  @input="markDirty"
                />
                <linshe-button
                  class="fav-star-btn"
                  variant="link"
                  tone="muted"
                  :disabled="!currentArtist"
                  :aria-pressed="isArtistFavorited"
                  aria-label="收藏当前画师串"
                  :title="isArtistFavorited ? '已收藏' : '收藏当前画师串'"
                  @click="addToFavorites"
                >
                  <svg :class="{ 'fav-star-filled': isArtistFavorited }" width="18" height="18" viewBox="0 0 24 24" :fill="isArtistFavorited ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z" />
                  </svg>
                </linshe-button>
              </div>
              <template v-if="artistFavorites.length">
                <div class="fav-section-title">收藏的画师 / 风格</div>
                <div ref="favoriteRow" class="fav-collection">
                  <div class="fav-viewport" :class="{ 'is-expanded': favoritesExpanded }">
                    <div id="comfy-artist-favorites" ref="favoriteChips" class="fav-chips">
                      <div
                        v-for="(fav, index) in artistFavorites"
                        :key="fav.id"
                        class="fav-chip-item"
                        :inert="!favoritesExpanded && index >= visibleFavoriteCount"
                      >
                        <linshe-button
                          class="fav-chip"
                          variant="chip"
                          :active="fav.artist === currentArtist"
                          :aria-pressed="fav.artist === currentArtist"
                          :title="fav.artist"
                          @click="applyFavorite(fav)"
                        >
                          <span class="fav-chip-label">{{ fav.label }}</span>
                        </linshe-button>
                        <linshe-button class="fav-chip-remove" variant="link" tone="muted" size="sm" :aria-label="`取消收藏 ${fav.label}`" @click="removeFavorite(fav.id)">×</linshe-button>
                      </div>
                    </div>
                  </div>
                  <linshe-button
                    v-if="favoritesOverflow"
                    class="fav-more"
                    variant="link"
                    size="sm"
                    :aria-expanded="favoritesExpanded"
                    aria-controls="comfy-artist-favorites"
                    @click="favoritesExpanded = !favoritesExpanded"
                  >
                    {{ favoritesExpanded ? '收起' : '更多' }}
                  </linshe-button>
                </div>
              </template>
              <div class="fr">
                <div class="fh"><label class="fl">宽度</label><linshe-input v-model.number="form[activeFields.width]" type="number" min="256" max="4096" @input="markDirty" /></div>
                <div class="fh"><label class="fl">高度</label><linshe-input v-model.number="form[activeFields.height]" type="number" min="256" max="4096" @input="markDirty" /></div>
              </div>
              <div class="fpresets-head">
                <span class="resolution-title">分辨率</span>
                <span class="resolution-hint">不建议超过 1536×1536 个像素，人体崩坏概率会上升</span>
              </div>
              <div class="fpresets">
                <span class="pl">预设：</span>
                <linshe-button v-for="p in presets" :key="p.label" class="pbtn" variant="chip" :active="isPresetActive(p)" @click="applyPreset(p, comfyTab)">{{ p.label }}</linshe-button>
              </div>
            </div>
          </Transition>
        </div>

        <div class="comfy-advanced">
          <div class="settings-advanced-heading">
            <linshe-button variant="link" size="sm" :aria-expanded="comfyAdvancedOpen" aria-controls="comfy-advanced-body" @click="comfyAdvancedOpen = !comfyAdvancedOpen">
              高级设置
              <svg class="settings-advanced-chevron" :class="{ open: comfyAdvancedOpen }" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
            </linshe-button>
          </div>
          <div id="comfy-advanced-body" :inert="!comfyAdvancedOpen">
            <CollapseTransition :show="comfyAdvancedOpen">
              <div class="comfy-advanced-body">
                <div v-if="imageProvider !== 'novelai'" class="comfy-advanced-row">
                  <span class="comfy-advanced-label">HiresFix 细化</span>
                  <span class="comfy-advanced-summary">{{ hiresWorkflowMode === 'advanced' ? '进阶版' : '基础版' }} · 最长边 {{ hiresMaxSize }} · {{ hiresWorkflowMode === 'advanced' && hiresSamplingMode === 'source' ? '采样跟随原图' : `${hiresSteps} 步 · CFG ${hiresCfg}` }} · 重绘 {{ hiresDenoise }}{{ hiresLoraCount > 0 ? ` · LoRA ${hiresLoraCount}` : '' }}</span>
                  <linshe-button variant="link" size="sm" aria-label="设置 HiresFix 细化" @click="openHiresFixSettings">设置 →</linshe-button>
                </div>
                <div class="comfy-advanced-row">
                  <span class="comfy-advanced-label">质量提示词</span>
                  <span class="comfy-advanced-summary is-prompt" :title="qualityPrompt || '使用工作流内置的质量提示词'">{{ qualityPrompt || '系统默认' }}</span>
                  <linshe-button variant="link" size="sm" aria-label="更改质量提示词" @click="openQualityDialog">更改 →</linshe-button>
                </div>
                <div class="comfy-advanced-row">
                  <span class="comfy-advanced-label">负面提示词</span>
                  <span class="comfy-advanced-summary is-prompt" :title="negativePrompt || '使用工作流内置的负面提示词'">{{ negativePrompt || '工作流默认' }}</span>
                  <linshe-button variant="link" size="sm" aria-label="更改负面提示词" @click="openNegativeDialog">更改 →</linshe-button>
                </div>
              </div>
            </CollapseTransition>
          </div>
        </div>
        <div class="sa">
          <linshe-button variant="primary" :disabled="!dirty" @click="saveComfy">保存</linshe-button>
          <span v-if="saved" class="smsg">已保存</span>
          <div class="sa-spacer"></div>
          <linshe-button class="wf-action-btn wf-lora-btn" variant="secondary" @click="openGlobalLora">
            全局LoRA
            <span v-if="globalLoraCount > 0" class="float-badge active">已生效 {{ globalLoraCount }}</span>
          </linshe-button>
          <linshe-button class="wf-action-btn wf-mode-btn" variant="secondary" aria-haspopup="dialog" @click="openWfModeDialog">
            当前工作流：{{ currentWorkflowModeLabel }}
          </linshe-button>
        </div>
      </div>

      <GlobalLoraModal v-model="globalLoraModalVisible" @applied="onGlobalLoraApplied" />
      <HiresFixModal v-if="imageProvider !== 'novelai'" v-model="hiresFixModalVisible" :initial-sampling-mode="hiresSamplingMode" :initial-global-lora-scale="hiresGlobalLoraScale" :initial-source-blend="hiresSourceBlend" :initial-upscale-model="hiresUpscaleModel" :initial-workflow-mode="hiresWorkflowMode" :initial-loras="hiresLoras" :initial-steps="hiresSteps" :initial-cfg="hiresCfg" :initial-denoise="hiresDenoise" :initial-max-size="hiresMaxSize" :initial-artist-mode="hiresArtistMode" :initial-artist="hiresArtist" @saved="onHiresFixSaved" />


      <!-- 测试画风：自由画面描述（LLM 完善提示词）或固定提示词测试 -->
      <div class="card">
        <h3>图片实验室</h3>
        <p class="fd">可测试当前生图服务，使用对应画师串和分辨率发送生图请求，图片仅作预览不保存</p>
        <p class="fd">Anima文生图模型的数据库大约在2025年9月，过新的角色不识别，越久的角色特征越稳定</p>
        <p class="fd">切换模型之后首次生图需要加载模型所以会慢一点</p>

        <div class="free-scene-row">
          <div class="free-scene-input-wrap">
            <linshe-auto-textarea
              ref="sceneDescRef"
              v-model="freeSceneDesc"
              class="free-scene-textarea"
              collapsible
              placeholder="（置空使用默认）自由描述任意画面"
              @focus="onSceneDescFocus"
              @blur="onSceneDescBlur"
              @enter="submitOnEnter($event, runFreeSceneTest)"
            />
</div>
          <!-- 有输入内容时才出现，渐入渐出 -->
          <Transition name="gen-btn-fade">
            <linshe-button
              v-if="freeSceneDesc.trim() || styleTesting"
              class="free-scene-btn"
              variant="primary"
              :disabled="styleTesting || !freeSceneDesc.trim()"
              @click="runFreeSceneTest"
            >
              {{ styleTesting ? '生成中...' : generatedPrompt ? '重新生成提示词' : '生成提示词' }}
            </linshe-button>
          </Transition>
        </div>

        <Transition name="prompt-reveal">
          <div v-if="promptRevealed || generatedPrompt">
            <div
              v-if="generatedPrompt && !promptEditing"
              class="generated-prompt-box editable"
              :title="styleTesting ? '正在生成，提示词可选中复制' : '点击编辑提示词'"
              @click="startPromptEdit"
            >
{{ generatedPrompt }}
            </div>
            <linshe-auto-textarea
              v-else
              ref="promptEditRef"
              v-model="generatedPrompt"
              :disabled="styleTesting"
              class="generated-prompt-box generated-prompt-editor"
              placeholder="直接输入或粘贴生图提示词，留空使用默认提示词"
              @focus="promptEditing = true"
              @blur="promptEditing = false"
              @enter="submitOnEnter($event, runGeneratedPromptTest)"
              @escape="promptEditing = false"
            />
          </div>
        </Transition>
        <div v-if="styleError" class="style-error">{{ styleError }}</div>

        <div v-if="styleTesting" class="style-loading">
          <span class="style-spinner"></span>
          <Transition name="prompt-reveal" mode="out-in">
            <span :key="styleStage" aria-live="polite">{{ styleStage === 'prompt' ? '正在生成提示词，请稍候...' : styleStage === 'preparing' ? '正在完善提示词，准备生成图片...' : imageProvider === 'novelai' ? 'NovelAI 正在生成图片，请耐心等待...' : 'ComfyUI 正在生成图片，请耐心等待...' }}</span>
          </Transition>
        </div>

        <div v-if="styleImages.length > 0" class="style-result">
          <div v-if="styleElapsed != null" class="style-elapsed">
            ⏱ 生成耗时 {{ formatElapsed(styleElapsed) }}
            <span v-if="styleTiming" class="style-timing-breakdown">
              · {{ imageProvider === 'novelai' ? 'NovelAI' : 'ComfyUI' }} {{ formatElapsed(styleTiming.comfyui_ms) }}
              · 下载 {{ formatElapsed(styleTiming.download_ms) }}
              <span v-if="styleTiming.ws_setup_ms != null" title="WebSocket 建连 + ComfyUI 预热">
                · 连接预热 {{ formatElapsed(styleTiming.ws_setup_ms) }}
              </span>
            </span>
          </div>
          <img
            v-for="(img, i) in styleImages"
            :key="i"
            :src="img.base64"
            class="style-preview-img"
            @click="openLightbox(i)"
            alt="测试画风结果"
          />
        </div>

        <div class="style-test-row">
          <linshe-button
            class="style-test-btn"
            variant="primary"
            :disabled="styleTesting"
            @click="runStyleTest"
          >
            {{ styleTesting ? '生成中...' : '🎨 生成画面' }}
          </linshe-button>
          <linshe-tabs
            v-model="testMode"
            :options="testModes"
            :disabled="styleTesting"
            size="sm"
            class="test-mode-segmented"
          />
          <linshe-button
            v-if="imageProvider !== 'novelai'"
            class="style-test-btn hires-test-btn"
            variant="primary"
            :disabled="hireTesting"
            @click="runHiresTest"
          >
            {{ hireTesting ? '细化中...' : '测试HiresFix细化' }}
          </linshe-button>
          <linshe-button class="test-prompt-btn" variant="link" @click="openPromptEditor">默认测试提示词</linshe-button>
        </div>

        <div v-if="imageProvider !== 'novelai' && hiresError" class="style-error">{{ hiresError }}</div>

        <div v-if="imageProvider !== 'novelai' && hireTesting" class="style-loading">
          <span class="style-spinner"></span>
          <span>正在按 HiresFix 参数细化最近一张图...</span>
        </div>

        <div v-if="imageProvider !== 'novelai' && hiresCompare" class="style-result">
          <div class="style-elapsed">细化耗时 {{ formatElapsed(hiresCompare.elapsed) }}</div>
          <BeforeAfterSlider :before="hiresCompare.original" :after="hiresCompare.refined" />
        </div>

        <!-- 全屏预览复用图片实验室的重新生成请求，不产生相册记录。 -->
        <Teleport to="body">
          <ImageLightbox
            :visible="lightboxVisible"
            :imgs="lightboxImgs"
            :index="lightboxIndex"
            :preview-prompt="styleResultPrompt"
            :regenerate-preview="rerunStylePreview"
            :show-delete="false"
            :show-regenerate="false"
            :show-upscale="false"
            @hide="lightboxVisible = false"
          />
        </Teleport>
      </div>

      <!-- 测试提示词编辑弹窗 -->
      <linshe-modal v-model="showPromptEditor" title="编辑测试提示词" wide>
        <div class="prompt-editor-field">
          <label class="fl">对话配图提示词</label>
          <linshe-input v-model="testPrompts.chat" class="fi prompt-textarea" type="textarea" rows="5" />
        </div>
        <div class="prompt-editor-field">
          <label class="fl">朋友圈配图提示词</label>
          <linshe-input v-model="testPrompts.moments" class="fi prompt-textarea" type="textarea" rows="5" />
        </div>
        <div class="prompt-editor-field">
          <label class="fl">奇遇配图提示词</label>
          <linshe-input v-model="testPrompts.event" class="fi prompt-textarea" type="textarea" rows="5" />
        </div>
        <template #footer>
          <linshe-button variant="secondary" @click="resetTestPrompts">恢复默认</linshe-button>
          <linshe-button variant="primary" @click="saveTestPrompts">保存</linshe-button>
        </template>
      </linshe-modal>
      <!-- LLM API 设置 -->
      <div class="card llm-card" :class="{ 'llm-card-first': llmCardFirst }">
        <div class="llm-card-header">
          <h3>LLM API 设置</h3>
          <!-- 每日免费鸡蛋：点击开启/关闭，免 Key 走 opencode zen 免费端点 -->
          <div
            v-if="llmSetupMode === 'full' || freeEgg"
            ref="freeEggBtn"
            role="button"
            tabindex="0"
            :class="['free-egg-btn', { active: freeEgg, 'is-disabled': freeEggBusy }]"
            :aria-disabled="freeEggBusy"
            :title="freeEgg ? '点击关闭，恢复自有 LLM 配置' : '点击开启：免 Key 使用 opencode 免费模型，每5小时每IP限200次'"
            @click="onFreeEggClick"
            @keydown.enter.prevent="onFreeEggClick"
            @keydown.space.prevent="onFreeEggClick"
          >
            <span class="free-egg-label">{{ freeEgg ? '🥚 免费鸡蛋享用中' : '🥚 每日免费鸡蛋' }}</span>
            <span v-if="eggSplash" :key="eggSplash.id" class="egg-splash" aria-hidden="true">
              <i v-for="drop in eggSplash.drops" :key="drop.id" class="egg-drop" :style="drop.style"></i>
              <i v-for="shard in eggSplash.shards" :key="shard.id" class="egg-shard" :style="shard.style"></i>
            </span>
          </div>
        </div>

        <Transition name="llm-connection" mode="out-in">
        <p v-if="llmSetupMode === 'loading'" key="llm-loading" class="llm-help-copy" role="status">正在读取接口设置…</p>
        <p v-else-if="llmSetupMode === 'error'" key="llm-error" class="llm-help-copy" role="alert">暂时无法读取接口设置，请刷新页面重试。</p>
        <DeepseekSetup
          v-else-if="!freeEgg && llmSetupMode === 'guided'"
          key="llm-guided"
          :has-api-key="llmPreview.hasApiKey"
          :preview="llmPreview.preview"
          @connected="onGuidedLlmConnected"
          @configure="openFullLlmSetup"
          @start-chat="router.push('/chat')"
        />
        <div v-else-if="!freeEgg" key="llm-custom" class="llm-api-switch-body" :inert="llmProfileBusy || undefined" :aria-busy="llmProfileBusy">
        <div class="llm-full-intro">
          <p class="llm-intro">配置 AI 对话和角色生成使用的模型接口</p>
          <linshe-button v-if="canReturnToGuidedSetup" variant="link" size="sm" @click="returnToGuidedSetup">返回 DeepSeek 简易设置</linshe-button>
        </div>

        <div class="llm-profile-toolbar" role="group" aria-label="已保存的 LLM 配置">
          <div v-for="profile in llmProfiles" :key="profile.id" class="llm-profile-item">
            <linshe-button
              variant="chip"
              size="sm"
              :active="profile.id === editingLlmProfileId"
              :aria-pressed="profile.id === editingLlmProfileId"
              :title="profile.connectionType === 'magpie' ? profile.name : `${profile.name} · ${profile.model || '未选择模型'}`"
              @click="switchProfile(profile.id)"
            >
              <span class="llm-profile-label">{{ profile.name }}</span>
              <span v-if="profile.id === editingLlmProfileId" aria-hidden="true">●</span>
            </linshe-button>
            <linshe-button
              v-if="profile.id === editingLlmProfileId && profile.id !== activeLlmProfileId"
              variant="link" size="sm"
              :disabled="llmProfileBusy || routingLoading || freeEggBusy"
              :aria-label="`将「${profile.name}」设为默认`"
              title="仅切换全局默认，保留单独分配的模型"
              @click="setDefaultProfile(profile)"
            >设为默认</linshe-button>
            <linshe-button
              v-if="llmProfiles.length > 1 && assignedProfileIds.has(profile.id)"
              variant="link" size="sm"
              :aria-label="`${profile.id === activeLlmProfileId ? '全局默认' : '使用中'}，查看 ${profile.name} 的使用位置`"
              @click="showProfileUsage(profile)"
            >{{ profile.id === activeLlmProfileId ? '全局默认' : '使用中' }}</linshe-button>
            <linshe-button v-else-if="llmProfiles.length > 1" variant="link" tone="danger" size="sm" :aria-label="`删除配置 ${profile.name}`" :title="`删除配置 ${profile.name}`" @click="removeProfile(profile.id)">×</linshe-button>
          </div>
          <linshe-button size="sm" variant="chip" @click="showAddProfile = true">+ 新增配置</linshe-button>
        </div>

        <linshe-modal v-model="showAddProfile" title="新增配置">
          <p class="llm-help-copy">将当前已保存的 LLM 配置保存为一个新的配置快照（不含 API Key 或服务账号 JSON）。</p>
          <linshe-input
            v-model="newProfileName"
            placeholder="输入配置名称，如：我的 OpenAI、本地 LLM"
            aria-label="配置名称"
            @keyup.enter="addProfile"
            ref="newProfileInput"
          />
          <template #footer>
            <linshe-button variant="secondary" @click="showAddProfile = false">取消</linshe-button>
            <linshe-button variant="primary" :disabled="!newProfileName.trim()" @click="addProfile">确定</linshe-button>
          </template>
        </linshe-modal>

        <Transition name="llm-connection" mode="out-in" @before-leave="el => { el.inert = true }">
        <div :key="editingLlmProfileId">
        <section class="llm-section" aria-labelledby="llm-connection-heading">
          <div class="llm-section-heading">
            <h4 id="llm-connection-heading">连接信息</h4>
            <linshe-button v-if="!isMagpie" variant="link" size="sm" @click="showLlmHelp = true">接入说明</linshe-button>
          </div>
          <div class="llm-field">
            <label class="llm-label" for="llm-connection-type">接入方式</label>
            <linshe-select id="llm-connection-type" v-model="llmConnectionType" :options="llmConnectionOptions" aria-label="接入方式" @update:model-value="onLlmConnectionChange" />
          </div>
          <Transition name="llm-connection" mode="out-in">
            <div v-if="isMagpie" key="magpie" class="llm-credentials llm-magpie">
              <div class="llm-magpie-thinking">
                <span class="llm-label">思考模式</span>
                <linshe-tabs v-model="llmThinkingMode" class="llm-magpie-tabs" :options="thinkingModeOptions" size="sm" aria-label="思考模式" aria-describedby="magpie-thinking-hint" @update:model-value="markLlmDirty" />
                <p id="magpie-thinking-hint" class="llm-field-hint">{{ llmThinkingHint }}</p>
              </div>
              <div class="llm-magpie-help">
                <div class="llm-magpie-guide">
                  <a href="https://usemagpie.ai/download/windows-amd64" target="_blank" rel="noopener" class="ext-link llm-magpie-download">下载 Magpie <span class="llm-magpie-platform">Windows x64 <span aria-hidden="true">↗</span></span></a>
                  <p>下载后运行 <code>magpie.exe</code>，在 Magpie 左侧栏打开<strong>「路由组 → 永不卡住」</strong>，配置多个 Token 来源。</p>
                </div>
                <div class="llm-magpie-preset">
                  <h5>邻舍已默认配置</h5>
                  <dl class="llm-magpie-values">
                    <div><dt>API 地址</dt><dd><code>{{ MAGPIE_PRESET.baseURL }}</code></dd></div>
                    <div><dt>Key</dt><dd><code>{{ MAGPIE_PRESET.apiKey }}</code></dd></div>
                    <div><dt>模型</dt><dd><code>{{ MAGPIE_PRESET.model }}</code></dd></div>
                    <div><dt>最大输出</dt><dd><code>{{ MAGPIE_PRESET.maxTokens }} tokens</code></dd></div>
                  </dl>
                </div>
              </div>
            </div>
            <div v-else-if="llmConnectionType === 'openai'" key="openai" class="llm-credentials">
              <div class="llm-inline-help">
                <p class="llm-help-copy">选择 API 地址并填写服务商提供的 Key，再获取或手动输入模型 ID。DeepSeek 官方接口建议选择 deepseek-flash。<a href="https://platform.deepseek.com/api_keys" target="_blank" rel="noopener" class="ext-link">获取 DeepSeek API Key ↗</a></p>
              </div>
              <div class="llm-field">
                <label class="llm-label" for="llm-endpoint-preset">API 地址</label>
                <div class="llm-endpoint-row">
                  <linshe-select id="llm-endpoint-preset" v-model="llmBaseURLSelectVal" :options="llmBaseURLOptions" aria-label="API 地址预设" />
                  <linshe-input v-if="isCustomBaseURL" v-model="llmBaseURL" placeholder="https://your-api-endpoint/v1" aria-label="自定义 API 地址" @input="onLlmEndpointInput" />
                </div>
              </div>
              <div class="llm-field">
                <div class="llm-field-heading">
                  <label class="llm-label" for="llm-api-key">API Key</label>
                  <span v-if="llmPreview.connectionType !== 'magpie' || llmApiKeyTouched" class="llm-credential-status" aria-live="polite">{{ llmApiKeyTouched ? '待保存' : llmPreview.hasApiKey ? `已保存 · ${llmPreview.preview}` : '尚未设置' }}</span>
                </div>
                <div class="llm-key-row">
                  <linshe-input
                    id="llm-api-key"
                    v-model="llmApiKey"
                    :type="showApiKey ? 'text' : 'password'"
                    name="linshe-llm-key"
                    autocomplete="new-password"
                    :placeholder="llmPreview.connectionType !== 'magpie' && llmPreview.hasApiKey ? '已保存密钥，输入新密钥可替换' : '输入 API Key'"
                    @input="onLlmKeyInput"
                  />
                  <div class="llm-inline-actions">
                    <linshe-button v-if="llmPreview.connectionType !== 'magpie' || llmApiKeyTouched" variant="ghost" size="sm" title="复制完整 API Key" @click="copyLlmApiKey">复制</linshe-button>
                    <linshe-button variant="ghost" size="sm" @click="showApiKey = !showApiKey">{{ showApiKey ? '隐藏' : '显示' }}</linshe-button>
                  </div>
                </div>
              </div>
            </div>
            <div v-else key="vertexai" class="llm-credentials">
              <div class="llm-field">
                <label class="llm-label" for="vertex-account">服务账号 JSON</label>
                <linshe-input id="vertex-account" v-model="vertexServiceAccount" type="textarea" :rows="4" autocomplete="off" spellcheck="false" :placeholder="hasVertexServiceAccount ? '已保存服务账号；留空保留，粘贴新 JSON 可替换' : '粘贴完整 service_account JSON（包括最外层大括号）'" @input="onVertexAccountInput" />
                <div class="vertex-status-row">
                  <linshe-button variant="secondary" size="sm" :loading="vertexValidating" :disabled="vertexValidating || (!vertexServiceAccount.trim() && !hasVertexServiceAccount)" @click="validateVertexAccount">验证 JSON</linshe-button>
                  <span class="vertex-status" aria-live="polite">{{ vertexValidation || (vertexServiceAccount.trim() ? '新 JSON 尚未验证 / 保存' : hasVertexServiceAccount ? '服务账号已配置' : '缺少服务账号') }}</span>
                </div>
              </div>
              <div class="llm-field">
                <label class="llm-label" for="vertex-region">地区</label>
                <linshe-select id="vertex-region" v-model="vertexRegion" :options="vertexRegionOptions" aria-label="地区" searchable allow-free-input @update:model-value="onLlmEndpointInput" />
                <p class="llm-field-hint">默认 global，模型可用性取决于项目权限和地区。</p>
              </div>
            </div>
          </Transition>
        </section>

        <Transition name="llm-connection">
        <div v-if="!isMagpie">
        <section class="llm-section" aria-labelledby="llm-model-heading">
          <div class="llm-section-heading"><h4 id="llm-model-heading">模型参数</h4></div>
          <div class="llm-field">
            <label class="llm-label">模型</label>
            <div class="llm-model-row">
              <linshe-select
                ref="llmModelSelect"
                v-model="llmModelSelectVal"
                class="llm-model-select"
                :options="llmModelOptions"
                searchable
                allow-free-input
                :placeholder="llmConnectionType === 'vertexai' ? '如 gemini-2.5-pro' : '选择或输入模型 ID'"
                aria-label="模型"
              />
              <linshe-button variant="secondary" :loading="llmModelsLoading" :disabled="llmModelsLoading || (llmConnectionType === 'openai' && !llmBaseURL.trim())" @click="loadAvailableModels">获取模型</linshe-button>
            </div>
            <p v-if="llmModelsError" class="model-fetch-error" role="alert">{{ llmModelsError }}</p>
          </div>
          <div class="llm-parameter-grid">
            <div class="llm-field">
              <label class="llm-label" for="llm-max-tokens">最大输出 tokens</label>
              <linshe-input id="llm-max-tokens" v-model.number="llmMaxTokens" type="number" min="1" step="1" :invalid="!llmMaxTokensValid" aria-describedby="llm-max-tokens-hint" @input="onLlmMaxTokensInput" />
              <p id="llm-max-tokens-hint" class="llm-token-hint" :class="{ 'is-invalid': !llmMaxTokensValid }" aria-live="polite">{{ llmMaxTokensHint }}</p>
            </div>
            <div class="llm-field">
              <span class="llm-label">思考模式</span>
              <linshe-tabs v-model="llmThinkingMode" :options="thinkingModeOptions" size="sm" aria-label="思考模式" @update:model-value="markLlmDirty" />
              <p class="llm-field-hint">{{ llmConnectionType === 'vertexai' ? '「不传」使用 Google 默认；Pro 无法完全关闭思考。' : llmThinkingHint }}</p>
            </div>
          </div>
        </section>

        <linshe-modal v-model="showLlmHelp" title="LLM 接入说明">
          <div class="llm-help-section">
            <h4>Google Vertex AI / Agent Platform</h4>
            <p class="llm-help-copy">使用完整版 Service Account：粘贴下载的完整 JSON，点击「验证 JSON」。项目 ID 会自动读取，无需 API Key 或 API 地址；地区默认 global。保存后隐藏 JSON，仅显示配置状态。</p>
            <p class="llm-help-copy">可获取模型目录或手动填写模型 ID（如 gemini-2.5-pro）。目录不代表项目已获授权，请用「测试连接」验证。Gemini Pro 选择关闭思考时，会使用模型允许的最低档位或自动预算。</p>
          </div>
          <template #footer><linshe-button variant="secondary" @click="showLlmHelp = false">知道了</linshe-button></template>
        </linshe-modal>

        <template v-if="isCustomBaseURL">
          <div class="settings-advanced-heading">
            <linshe-button variant="link" size="sm" :aria-expanded="llmAdvancedOpen" aria-controls="llm-advanced-body" @click="toggleLlmAdvanced">
              高级设置
              <svg class="settings-advanced-chevron" :class="{ open: llmAdvancedOpen }" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
            </linshe-button>
            <span class="llm-field-hint">请求参数与兼容选项</span>
          </div>
          <CollapseTransition :show="llmAdvancedOpen">
            <div id="llm-advanced-body" class="llm-advanced-body">
              <!-- 自定义请求头（仅自定义API时显示，部分中转站如 OpenRouter 需要） -->
          <div class="toggle-row llm-custom-toggle">
            <div>
              <div class="tl">自定义请求头</div>
              <div class="td">{{ llmConnectionType === 'vertexai' ? '附加 HTTP 请求头；认证头由服务账号自动生成' : '为 OpenRouter 等中转服务附加 HTTP 请求头' }}</div>
            </div>
            <linshe-switch v-model="llmHeadersEnabled" title="启用自定义请求头" aria-label="启用自定义请求头" @change="markLlmDirty" />
          </div>
          <div v-if="llmHeadersEnabled" class="llm-custom-editor">
            <label class="fl" for="llm-custom-headers">请求头 JSON</label>
            <linshe-input
              id="llm-custom-headers"
              v-model="llmHeadersText"
              class="fi llm-json-textarea"
              type="textarea"
              :invalid="!llmHeadersValid"
              placeholder="{&quot;HTTP-Referer&quot;:&quot;https://example.com&quot;,&quot;X-Title&quot;:&quot;MyApp&quot;}"
              @input="markLlmDirty"
            />
            <p v-if="!llmHeadersValid" class="gen-error" role="alert">JSON 格式无效</p>
          </div>

          <!-- 自定义请求体参数（仅自定义API时显示，用于注入 body 级参数如 thinking / agent 等） -->
          <div class="toggle-row llm-custom-toggle">
            <div>
              <div class="tl">自定义请求体</div>
              <div class="td">{{ llmConnectionType === 'vertexai' ? '支持 generationConfig、safetySettings 等 Google 原生参数；输出额度以 MAX_tokens 为准' : '注入 agent 等额外 body 参数；输出额度以 MAX_tokens 为准，其余同名字段覆盖内置参数' }}</div>
            </div>
            <linshe-switch v-model="llmExtraBodyEnabled" title="启用自定义请求体" aria-label="启用自定义请求体" @change="markLlmDirty" />
          </div>
          <div v-if="llmExtraBodyEnabled" class="llm-custom-editor">
            <label class="fl" for="llm-custom-body">请求体 JSON</label>
            <linshe-input
              id="llm-custom-body"
              v-model="llmExtraBodyText"
              class="fi llm-json-textarea"
              type="textarea"
              :invalid="!llmExtraBodyValid"
              :placeholder="llmExtraBodyPlaceholder"
              @input="markLlmDirty"
            />
            <p v-if="!llmExtraBodyValid" class="gen-error" role="alert">JSON 格式无效</p>
          </div>

          <!-- 后台 LLM 任务队列（仅自定义 API 时显示） -->
          <div v-if="editingLlmProfileId === activeLlmProfileId" class="toggle-row llm-option-row" style="padding-top:14px">
            <div>
              <div class="tl">全局后台 LLM 任务队列</div>
              <div class="td">限制LLM并发数量，避免本地 LLM 过载导致雪崩</div>
            </div>
            <linshe-switch v-model="features.serializeBackgroundLLM" @change="markLlmDirty()" />
          </div>
          <div v-if="editingLlmProfileId === activeLlmProfileId && features.serializeBackgroundLLM" class="toggle-row freq-row llm-option-row" style="margin-top:8px">
            <div>
              <div class="tl">最大并发后台请求数</div>
              <div class="td">同时运行的后台 LLM 任务数上限</div>
            </div>
            <div class="freq-control">
              <linshe-slider v-model="backgroundConcurrency" :min="1" :max="10" :step="1" aria-label="最大并发后台请求数" @change="markLlmDirty()" />
              <span class="freq-val">{{ backgroundConcurrency }}</span>
            </div>
          </div>

          <div class="toggle-row llm-option-row" style="padding-bottom:4px">
            <div>
              <div class="tl">合并消息兼容更多llm模板</div>
              <div class="td">合并连续Assistant或User消息，解决 LM Studio本地模型或其他llm的模板冲突</div>
            </div>
            <linshe-switch v-model="features.mergeMessages" @change="markLlmDirty()" />
          </div>
            </div>
          </CollapseTransition>
        </template>
        </div>
        </Transition>

        </div>
        </Transition>

        <div class="llm-footer">
          <div class="llm-footer-actions">
            <linshe-button variant="primary" :disabled="!llmDirty || !llmHeadersValid || !llmExtraBodyValid || !llmMaxTokensValid" @click="saveLlmConfig">保存</linshe-button>
            <linshe-button variant="secondary" :loading="llmTesting" :disabled="llmTesting || !llmHeadersValid || !llmExtraBodyValid" @click="runLlmConnectionTest">测试连接</linshe-button>
            <span class="llm-save-status" aria-live="polite">{{ llmDirty ? '有未保存的修改' : llmSaved ? '已保存' : '' }}</span>
          </div>
          <div class="llm-footer-actions llm-footer-links">
            <linshe-button variant="secondary" aria-haspopup="dialog" :loading="routingLoading" @click="openLlmRouting">按功能分配模型</linshe-button>
            <linshe-button variant="link" size="sm" @click="showRelayModal = true">推荐中转站</linshe-button>
          </div>
        </div>
        </div>

        <!-- 免费鸡蛋模式：隐藏全部 LLM 配置项，仅显示说明 -->
        <div v-else key="llm-free" class="free-egg-notice">
          <span class="free-egg-icon" aria-hidden="true">🥚</span>
          <div class="free-egg-copy">
            <div class="free-egg-title">正在使用 opencode go 免费模型</div>
            <div class="free-egg-desc">每5小时每个IP限额200次请求</div>
            <div class="free-egg-hint">开启期间所有功能暂用免费模型。免费模型全部失败时自动关闭鸡蛋，按该功能原有的配置重试。</div>
            <div class="free-egg-hint">（哈哈你被骗了，ocg现在压根没有鸡蛋了，看看特效图一乐吧。羊毛到处有，想办法打野吧</div>
          </div>
        </div>
        </Transition>
      </div>

      <LlmRoutingModal v-model="showLlmRouting" :routing="llmRouting" :profiles="llmProfiles" @saved="onRoutingSaved" />
      <linshe-modal v-model="profileUsageOpen" :title="`「${profileUsage.name}」的使用位置`">
        <p class="llm-help-copy">在「按功能分配模型」中更换以下分配后，即可删除这套配置。</p>
        <ul class="llm-profile-references">
          <li v-for="reference in profileUsage.references" :key="reference">{{ reference }}</li>
        </ul>
      </linshe-modal>

      <!-- 推荐中转站弹窗 -->
      <linshe-modal v-model="showRelayModal" title="推荐中转站" wide>
        <p class="relay-modal-tip">以下为第三方 LLM 中转站，API Key 请在其官网获取</p>
        <div v-for="station in relayStations" :key="station.name" class="relay-station">
          <div class="relay-station-head">
            <span class="relay-station-name">{{ station.name }}</span>
            <linshe-button class="relay-quick-btn" variant="secondary" :disabled="relayConfigBusy" @click="applyRelayConfig(station)">
              <svg class="relay-quick-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              <span>{{ relayConfigBusy ? '新增中…' : '快速配置' }}</span>
            </linshe-button>
          </div>
          <p class="relay-station-desc llm-relay-desc">{{ station.desc }}</p>
          <p class="relay-station-line"><a :href="station.keysUrl" target="_blank" rel="noopener" class="ext-link relay-station-link">跳转官网→</a></p>
        </div>
        <p class="relay-sponsor-note">可以注意到以上中转均未支付赞助费，看到请及时支付 <strong>**广告位招租**</strong></p>
      </linshe-modal>

      <linshe-modal v-model="showNovelaiRelayModal" title="NovelAI 推荐中转站" wide>
        <p class="relay-modal-tip">以下为 NovelAI 图像生成兼容中转服务，API Key 请在其官网获取。</p>
        <div class="relay-station">
          <div class="relay-station-head">
            <span class="relay-station-name">NAI.Rinko</span>
            <linshe-button class="relay-quick-btn" variant="secondary" :loading="novelaiRelayConfigBusy" @click="applyNovelaiRelayConfig">
              <svg class="relay-quick-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              <span>{{ novelaiRelayConfigBusy ? '配置中…' : '快速配置' }}</span>
            </linshe-button>
          </div>
          <p class="relay-station-desc">点击快速配置会保存接口地址 https://nai.rinko.ai；API Key 需在官网获取后自行填写。</p>
          <p class="relay-station-line"><a href="https://nai.rinko.ai/sign-up?aff=gOkj" target="_blank" rel="noopener" class="ext-link relay-station-link">跳转官网→</a></p>
        </div>
      </linshe-modal>

      <!-- 功能开关 -->
      <div class="card">
        <h3>功能开关</h3>

        <div class="toggle-row theme-mode-row">
          <div>
            <div class="tl">界面主题</div>
            <div class="td">暖色、暗夜，或按时间自动切换</div>
          </div>
          <div class="theme-mode-options" role="group" aria-label="界面主题">
            <linshe-button
              v-for="t in themeModes"
              :key="t.id"
              size="sm"
              variant="chip"
              :active="settingsStore.themeMode === t.id"
              @click="settingsStore.setThemeMode(t.id)"
            >
{{ t.name }}
</linshe-button>
          </div>
        </div>

        <div class="toggle-row">
          <div>
            <div class="tl">私聊三段式</div>
            <div class="td">开启后，角色会在台词前后描写动作与场景。关闭后只显示台词，历史消息也同步切换。</div>
          </div>
          <linshe-switch :model-value="settingsStore.privateChatNarration === true" :disabled="savingNarration || settingsStore.privateChatNarration === null" aria-label="私聊三段式" @change="saveNarration" />
        </div>

        <div class="toggle-row freq-row">
          <div>
            <div class="tl">主动聊天频率</div>
            <Transition name="freq-hint" mode="out-in">
              <div :key="proactiveFreqHint" id="proactive-freq-hint" class="td">{{ proactiveFreqHint }}</div>
            </Transition>
          </div>
          <div class="freq-control">
            <linshe-slider
              v-model="proactiveStepIndex" :min="0" :max="PROACTIVE_FREQ_STEPS.length - 1"
              :disabled="savingProactiveFreq" aria-label="主动聊天频率" :aria-valuetext="proactiveStep.label"
              aria-describedby="proactive-freq-hint" @change="saveProactiveFrequency"
            />
            <span class="freq-val">{{ proactiveStep.label }}</span>
          </div>
        </div>

        <div class="toggle-row freq-row">
          <div>
            <div class="tl">奇遇触发频率</div>
            <div class="td">{{ eventFreqSlider <= 0 ? '关闭自动触发。' : `约每 ${eventFreqLabel} 检查一次，满足条件时触发奇遇。` }}</div>
          </div>
          <div class="freq-control">
            <input
type="range" min="0" max="1" step="0.1"
              v-model.number="eventFreqSlider"
              @change="onEventFreqChange"
            />
            <span class="freq-val">{{ eventFreqLabel }}</span>
          </div>
        </div>

        <div class="toggle-row freq-row">
          <div>
            <div class="tl">朋友圈发帖频率</div>
            <div class="td">{{ momentFreqHint }}</div>
          </div>
          <div class="freq-control">
            <input
type="range" min="0" :max="MOMENT_FREQ_STEPS.length - 1" step="1"
              v-model.number="momentFreqStepIdx"
              @change="onMomentFreqChange"
            />
            <span class="freq-val">{{ momentFreqLabel }}</span>
          </div>
        </div>

        <!-- 防打扰模式 -->
        <div class="toggle-row">
          <div style="flex:1">
            <div class="tl">防打扰模式</div>
            <div class="td">在指定时间段内自动禁用勾选角色的朋友圈、主动聊天和奇遇</div>
          </div>
          <div
            v-if="disturbMode"
            class="disturb-setup-btn"
            title="防打扰设置"
            @click="openDisturbDialog"
          >
<gear-icon :size="17" />
</div>
          <linshe-switch v-model="disturbMode" @change="onDisturbModeToggle" />
        </div>

        <!-- 实时天气 -->
        <div class="toggle-row">
          <div style="flex:1">
            <div class="tl">实时天气</div>
            <div class="td">你将和角色共享天气</div>
          </div>
          <div
            v-if="features.weather"
            class="disturb-setup-btn"
            title="设置城市"
            @click="openWeatherCityDialog"
          >
<gear-icon :size="17" />
</div>
          <linshe-switch v-model="features.weather" @change="saveFeature('weather', features.weather)" />
        </div>
      </div>

      <!-- 生图服务连接 -->
      <div class="card image-connection-card">
        <h3>图片生成服务</h3>
        <linshe-tabs
          v-model="imageProvider"
          :options="imageProviderOptions"
          size="sm"
          class="image-provider-tabs"
          @update:model-value="onImageProviderChange"
        />
        <Transition name="expand" mode="out-in">
          <div v-if="imageProvider === 'comfyui'" key="comfyui" class="image-connection-fields">
            <p class="fd">ComfyUI 服务地址，默认 http://localhost:8188</p>
            <linshe-input v-model="comfyUrl" class="fi" placeholder="http://localhost:8188" @input="markConnDirty" />
            <div class="conn-switch-row">
              <span>跳过 TLS 证书验证（仅在连接云端 HTTPS ComfyUI 失败时开启）</span>
              <linshe-switch v-model="comfySkipTls" @change="markConnDirty" />
            </div>
          </div>
          <div v-else key="novelai" class="image-connection-fields">
            <div class="llm-profile-toolbar" role="group" aria-label="已保存的 NovelAI 配置">
              <div v-for="profile in novelaiProfiles" :key="profile.id" class="llm-profile-item">
                <linshe-button
                  variant="chip"
                  size="sm"
                  :active="profile.id === activeNovelaiProfileId"
                  :aria-pressed="profile.id === activeNovelaiProfileId"
                  :title="`${profile.name} · ${profile.model || '未选择模型'}`"
                  @click="switchNovelaiProfile(profile.id)"
                >
                  <span class="llm-profile-label">{{ profile.name }}</span>
                  <span v-if="profile.id === activeNovelaiProfileId" aria-hidden="true">●</span>
                </linshe-button>
                <linshe-button v-if="novelaiProfiles.length > 1 && profile.id !== activeNovelaiProfileId" variant="link" tone="danger" size="sm" :aria-label="`删除配置 ${profile.name}`" :title="`删除配置 ${profile.name}`" @click="removeNovelaiProfile(profile.id)">×</linshe-button>
              </div>
              <linshe-button size="sm" variant="chip" @click="showAddNovelaiProfile = true">+ 新增配置</linshe-button>
            </div>
            <p class="novelai-model-hint">切换配置会整组替换下面的接口、模型、参数与提示词；新增配置以当前这套为底复制一份。</p>
            <p class="fd">NovelAI 生图固定单张，使用这里设置的分辨率和参数，不跟随系统分辨率。免费标准档适用尺寸：512×512、832×1216、1216×832、1024×1024，步数上限为 28。</p>
            <label class="novelai-setting-label" for="novelai-protocol">连接方式</label>
            <linshe-select id="novelai-protocol" v-model="novelaiApiFormat" aria-label="NovelAI 连接方式" :options="novelaiApiFormatOptions" @update:model-value="changeNovelaiFormat" />
            <div class="novelai-api-mode-row">
              <linshe-input
                id="novelai-url"
                :model-value="novelaiApiFormat === 'official' ? 'https://image.novelai.net' : novelaiUrl"
                :disabled="novelaiApiFormat === 'official'"
                class="novelai-api-url"
                placeholder="接口地址（支持域名、版本路径或完整生图地址）"
                aria-label="NovelAI 接口地址"
                @update:model-value="novelaiUrl = $event; markConnDirty()"
              />
            </div>
            <Transition name="novelai-hint" mode="out-in">
              <p :key="novelaiApiFormat" class="novelai-model-hint">{{ novelaiApiFormat === 'relay' ? 'OpenAI 兼容中转使用 /v1/images/generations。' : novelaiApiFormat === 'native' ? '原生中转使用 /ai/generate-image，请填写该站点发放的 Key。' : '官方直连使用 NovelAI 账户设置中的 Persistent API Token。' }}保存后生效。</p>
            </Transition>
            <div class="novelai-proxy-heading">
              <linshe-button variant="link" size="sm" :aria-expanded="novelaiProxyOpen" aria-controls="novelai-proxy-body" @click="novelaiProxyOpen = !novelaiProxyOpen">
                网络代理
                <svg class="llm-advanced-chevron" :class="{ open: novelaiProxyOpen }" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>
              </linshe-button>
            </div>
            <CollapseTransition :show="novelaiProxyOpen">
              <div id="novelai-proxy-body">
                <label class="novelai-setting-label" for="novelai-proxy">代理地址（可选）</label>
                <linshe-input id="novelai-proxy" v-model="novelaiProxyUrl" placeholder="例如 http://127.0.0.1:7890" @input="markConnDirty" />
                <p class="novelai-model-hint">代理须能从运行邻舍后端的电脑访问；留空读取后端 HTTP_PROXY / HTTPS_PROXY / NO_PROXY，未设置则直连。支持 HTTP/HTTPS 代理。</p>
              </div>
            </CollapseTransition>
            <div class="novelai-model-row">
              <linshe-select v-model="novelaiModel" class="novelai-model-select" :options="novelaiModels" searchable allow-free-input placeholder="选择或输入绘图模型" @update:model-value="markConnDirty" />
              <linshe-button variant="secondary" size="md" :loading="novelaiModelsLoading" @click="fetchNovelaiModels">{{ novelaiApiFormat === 'relay' ? '获取模型' : '验证连接' }}</linshe-button>
            </div>
            <p class="novelai-model-hint">{{ novelaiApiFormat === 'relay' ? '模型列表可能不对外开放；获取失败时可手动填写模型，再用画风测试验证生图。' : '显示内置绘图模型，也可手动输入；连接验证检查订阅鉴权，实际可用模型取决于账户或中转站。' }}</p>
            <label class="novelai-setting-label" for="novelai-quality-prompt">质量提示词</label>
            <linshe-input
              id="novelai-quality-prompt"
              v-model="novelaiQualityPrompt"
              class="novelai-quality-prompt"
              placeholder="masterpiece, best quality, score_9, score_8, highres, absurdres, year 2025"
              @input="markConnDirty"
            />
            <label class="novelai-setting-label" for="novelai-artist">画师串</label>
            <linshe-input
              id="novelai-artist"
              v-model="novelaiArtist"
              placeholder="例如：@ebora"
              @input="markConnDirty"
            />
            <label class="novelai-setting-label" for="novelai-negative-prompt">反向提示词</label>
            <linshe-input
              id="novelai-negative-prompt"
              v-model="novelaiNegativePrompt"
              placeholder="输入希望避免出现的内容，留空表示不额外限制"
              @input="markConnDirty"
            />
            <div class="novelai-resolution-field">
              <div class="fpresets-head">
                <span class="resolution-title">分辨率</span>
                <span class="resolution-hint">输入宽高，或选用预设</span>
              </div>
              <div class="fr novelai-dimensions-row">
                <div class="fh"><label class="fl" for="novelai-width">宽度</label><linshe-input id="novelai-width" v-model.number="novelaiWidth" type="number" min="64" max="4096" step="64" @input="onNovelaiDimensionInput('width', $event)" /></div>
                <div class="fh"><label class="fl" for="novelai-height">高度</label><linshe-input id="novelai-height" v-model.number="novelaiHeight" type="number" min="64" max="4096" step="64" @input="onNovelaiDimensionInput('height', $event)" /></div>
              </div>
              <div class="fpresets novelai-resolution-presets">
                <span class="pl">预设：</span>
                <linshe-button v-for="preset in novelaiResolutionPresets" :key="preset.label" class="pbtn" variant="chip" :active="novelaiWidth === preset.width && novelaiHeight === preset.height" @click="applyNovelaiResolutionPreset(preset)">{{ preset.label }}</linshe-button>
              </div>
            </div>
            <div class="novelai-param-row">
              <div class="novelai-param-field">
                <label class="fl" for="novelai-sampler">采样器</label>
                <linshe-select id="novelai-sampler" v-model="novelaiSampler" :options="novelaiSamplerOptions" @update:model-value="markConnDirty" />
              </div>
              <div class="novelai-param-field">
                <label class="fl" for="novelai-noise-schedule">噪声调度</label>
                <linshe-select id="novelai-noise-schedule" v-model="novelaiNoiseSchedule" :options="novelaiNoiseScheduleOptions" @update:model-value="markConnDirty" />
              </div>
            </div>
            <div class="novelai-steps-field">
              <div class="novelai-slider-heading">
                <label class="fl" for="novelai-steps">步数（1–50）</label>
                <span>{{ novelaiSteps }}</span>
              </div>
              <linshe-slider id="novelai-steps" v-model="novelaiSteps" :min="1" :max="50" :step="1" aria-label="NovelAI 步数" @update:model-value="markConnDirty" />
            </div>
            <div class="novelai-steps-field">
              <div class="novelai-slider-heading">
                <label class="fl" for="novelai-guidance">引导强度</label>
                <span>{{ Number(novelaiGuidance).toFixed(1) }}</span>
              </div>
              <linshe-slider id="novelai-guidance" v-model="novelaiGuidance" :min="0" :max="10" :step="0.1" aria-label="NovelAI 引导强度" @update:model-value="markConnDirty" />
            </div>
            <label class="novelai-setting-label" for="novelai-api-key">NovelAI API Key（按当前接口格式发送）</label>
            <linshe-input
              id="novelai-api-key"
              v-model="novelaiApiKey"
              class="fi"
              type="password"
              autocomplete="new-password"
              :placeholder="novelaiApiKeySaved ? '已保存，留空保持不变' : '输入 NovelAI API Key'"
              @input="onNovelaiKeyInput"
            />
            <div class="conn-key-hint">
              <span v-if="novelaiApiKeySaved && !novelaiApiKeyCleared">API Key 已保存；留空会继续使用已保存的密钥。</span>
              <span v-else>填写对应接口使用的 API Key，保存后可测试连接。</span>
              <linshe-button
                v-if="novelaiApiKeySaved && !novelaiApiKey && !novelaiApiKeyCleared"
                variant="link"
                size="sm"
                @click="clearNovelaiKey"
              >
清除密钥
</linshe-button>
            </div>
          </div>
        </Transition>
        <div class="sr">
          <span :class="['sd', health?.connected ? 'on' : 'off']"></span>
          <span>{{ health?.connected ? '已连接' : health?.connected === false ? '未连接' : '尚未验证' }}</span>
          <span v-if="health?.provider === 'novelai' && health?.modelAvailable === false" class="conn-health-hint">当前模型未在服务端模型列表中</span>
          <span v-else-if="health?.error || health?.message" class="conn-health-hint">{{ health.error || health.message }}</span>
        </div>
        <div class="sa" style="margin-top:12px">
          <linshe-button variant="primary" :disabled="!connDirty" @click="saveComfyUrl">保存</linshe-button>
          <span v-if="connSaved" class="smsg">已保存</span>
          <linshe-button variant="secondary" @click="checkHealth">测试连接</linshe-button>
        </div>
        <div v-if="imageProvider === 'novelai'" class="sa novelai-relay-entry-row">
          <div
            role="button"
            tabindex="0"
            class="relay-intro-btn relay-intro-footer"
            @click="showNovelaiRelayModal = true"
            @keydown.enter.prevent="showNovelaiRelayModal = true"
            @keydown.space.prevent="showNovelaiRelayModal = true"
          >
推荐中转站
</div>
        </div>

        <linshe-modal v-model="showAddNovelaiProfile" title="新增 NovelAI 配置">
          <p class="llm-help-copy">会以当前生效的这套配置为底复制一份（含接口、模型、参数、提示词与 API Key），之后可分别修改，保存后互不影响。</p>
          <linshe-input
            v-model="newNovelaiProfileName"
            placeholder="输入配置名称，如：官方直连、中转 A"
            aria-label="NovelAI 配置名称"
            @keyup.enter="addNovelaiProfileDraft"
            ref="newNovelaiProfileInput"
          />
          <template #footer>
            <linshe-button variant="secondary" @click="showAddNovelaiProfile = false">取消</linshe-button>
            <linshe-button variant="primary" :disabled="!newNovelaiProfileName.trim() || novelaiProfileBusy" :loading="novelaiProfileBusy" @click="addNovelaiProfileDraft">确定</linshe-button>
          </template>
        </linshe-modal>
      </div>

      <!-- 聊天记忆 -->
      <div class="card memory-settings-card">
        <div class="memory-settings-header">
          <div>
            <h3>聊天记忆</h3>
            <p>PAI风格记忆整理：让角色记住你们聊过的重要事情，并在之后的聊天中自然想起来</p>
          </div>
        </div>

        <!-- 状态与配置提示：记忆"记不住 / 搜不到 / 整理没动静"的原因分散在多个开关里，
             这里把结论直接摆在卡片最上面，并明确这一块是可以配置的 -->
        <memory-health-panel mode="compact" class="memory-settings-health" />

        <div class="toggle-row memory-settings-row">
          <div class="memory-settings-copy">
            <div class="tl">启用聊天记忆</div>
          </div>
          <linshe-switch v-model="features.memory" title="启用聊天记忆" aria-label="启用聊天记忆" @change="saveFeature('memory', features.memory)" />
        </div>

        <div
          role="button"
          tabindex="0"
          class="memory-settings-entry sheen"
          aria-label="打开记忆设置：调整智能匹配模型、整理节奏、记忆条数与归档管理"
          @click="router.push('/settings/memory')"
          @keydown.enter.prevent="router.push('/settings/memory')"
          @keydown.space.prevent="router.push('/settings/memory')"
        >
          <span class="memory-entry-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 7h10M18 7h2M4 17h2M10 17h10M9 4v6M15 14v6" />
            </svg>
          </span>
          <span class="memory-entry-copy">
            <span class="memory-entry-title">打开记忆设置</span>
            <span class="memory-entry-desc">智能匹配模型、整理节奏、记忆条数与归档，都在这里调</span>
            <span class="memory-entry-tags">
              <span class="memory-entry-tag">智能匹配模型</span>
              <span class="memory-entry-tag">整理节奏</span>
              <span class="memory-entry-tag">记忆条数</span>
              <span class="memory-entry-tag">归档管理</span>
            </span>
          </span>
          <span class="memory-entry-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
        </div>
      </div>

      <!-- MaiBot 桥接：入口卡片（复用「聊天记忆」入口样式） -->
      <div class="card memory-settings-card maibot-settings-card">
        <div class="memory-settings-header">
          <div>
            <h3>MaiBot 桥接（需要邻舍v3.0.0以上支持）</h3>
            <p>管理注入到 MaiBot 主聊天流的人格信息（角色卡 / 风格 / 记忆）与全部插件参数</p>
          </div>
        </div>

        <div
          role="button"
          tabindex="0"
          class="memory-settings-entry sheen"
          aria-label="管理 MaiBot 桥接：连接设置、插件配置、人格信息与记忆整理"
          @click="router.push('/settings/maibot')"
          @keydown.enter.prevent="router.push('/settings/maibot')"
          @keydown.space.prevent="router.push('/settings/maibot')"
        >
          <span class="memory-entry-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 6h16v14H4zM9 3h6M10 3v3M14 3v3M7 11h2M7 14h4M15 11h2M15 14h2" />
            </svg>
          </span>
          <span class="memory-entry-copy">
            <span class="memory-entry-title">人格管理</span>
            <span class="memory-entry-desc">连接设置 · 插件配置 · 人格信息 · 最新记忆整理</span>
          </span>
          <span class="memory-entry-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
        </div>
      </div>

      <!-- 更新说明：重新查看历次更新内容（平时只在版本变化后自动弹一次） -->
      <div class="card memory-settings-card">
        <div class="memory-settings-header">
          <div>
            <h3>更新说明</h3>
            <p>查看历次版本都改了什么，内容随版本一同发布</p>
          </div>
        </div>

        <div
          role="button"
          tabindex="0"
          class="memory-settings-entry sheen"
          aria-label="打开更新说明"
          @click="openChangelog"
          @keydown.enter.prevent="openChangelog"
          @keydown.space.prevent="openChangelog"
        >
          <span class="memory-entry-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h5" />
            </svg>
          </span>
          <span class="memory-entry-copy">
            <span class="memory-entry-title">
              {{ changelogLatest ? `最新 ${changelogLatest.version}` : '更新说明' }}
            </span>
            <span class="memory-entry-desc">
              {{ changelogTotal ? `共 ${changelogTotal} 个版本 · 点击查看全文` : '暂无更新条目' }}
            </span>
          </span>
          <span class="memory-entry-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </span>
        </div>
      </div>
</div>

    <!-- 收藏画师串弹窗 -->
    <linshe-modal v-model="favDialog.show" title="收藏画师串">
      <p class="form-dialog-desc">为当前画师串起个名字，方便以后快速识别：</p>
      <linshe-input
        ref="favDialogInput"
        v-model="favDialog.label"
        placeholder="输入收藏名称"
        maxlength="30"
        @keyup.enter="confirmAddFavorite"
      />
      <template #footer>
        <linshe-button variant="secondary" @click="cancelAddFavorite">取消</linshe-button>
        <linshe-button variant="primary" :disabled="!favDialog.label.trim()" @click="confirmAddFavorite">确认收藏</linshe-button>
      </template>
    </linshe-modal>

    <!-- 质量提示词弹窗 -->
    <linshe-modal v-model="qualityDialog.show" title="质量提示词" wide :transition-ms="300">
      <p class="form-dialog-desc">填写英文质量提示词覆盖工作流默认值，留空则使用系统默认</p>
      <linshe-input
        v-model="qualityDialog.text"
        type="textarea"
        rows="8"
        placeholder="masterpiece, best quality, score_9, score_8，highres, absurdres, year 2025"
      />
      <template #footer>
        <linshe-button variant="secondary" @click="qualityDialog.show = false">取消</linshe-button>
        <linshe-button variant="primary" :disabled="qualitySaving" @click="saveQualityPrompt">{{ qualitySaving ? '保存中…' : '保存' }}</linshe-button>
      </template>
    </linshe-modal>

    <!-- 负面提示词弹窗 -->
    <linshe-modal v-model="negativeDialog.show" title="负面提示词" wide :transition-ms="300">
      <p class="form-dialog-desc">填写英文负面提示词覆盖工作流默认值，留空则使用工作流内置默认</p>
      <linshe-input
        v-model="negativeDialog.text"
        type="textarea"
        rows="8"
        placeholder="score_1, score_2, score_3, bad anatomy, bad proportions, deformed anatomy, deformed face, deformed eyes, multiple fingers, text, watermark, artist name, censor, mosaic, signature, logo, twitter username, patreon username, username, shadows, highlights, strong lighting, dramatic lighting, rim light, backlighting, high contrast, volumetric lighting"
      />
      <template #footer>
        <linshe-button variant="secondary" @click="negativeDialog.show = false">取消</linshe-button>
        <linshe-button variant="primary" :disabled="negativeSaving" @click="saveNegativePrompt">{{ negativeSaving ? '保存中…' : '保存' }}</linshe-button>
      </template>
    </linshe-modal>

    <!-- 防打扰模式设置弹窗 -->
    <linshe-modal v-model="disturbDialog.show" title="防打扰设置" wide>
      <div class="disturb-dialog-section">
        <span class="disturb-dialog-label">⏰ 静默时段</span>
        <p class="disturb-dialog-hint">在此时段内自动禁用所选角色的朋友圈、主动聊天和奇遇。支持跨午夜（如 22:00 ~ 08:00）。</p>
        <div class="disturb-time-row">
          <linshe-input type="time" v-model="disturbDialog.startTime" class="disturb-time-input" />
          <span class="disturb-time-sep">—</span>
          <linshe-input type="time" v-model="disturbDialog.endTime" class="disturb-time-input" />
        </div>
      </div>
      <div class="disturb-dialog-section">
        <span class="disturb-dialog-label">👤 适用角色</span>
        <p class="disturb-dialog-hint">勾选需要在静默时段内暂停互动通知的角色</p>
        <div v-if="allCharacters.length === 0" class="disturb-no-chars">暂无角色，请先创建角色</div>
        <div v-else class="disturb-char-grid">
          <label
            v-for="ch in allCharacters"
            :key="ch.id"
            class="disturb-char-chip"
            :class="{ selected: disturbDialog.characterIds.includes(ch.id) }"
            @click="toggleDisturbDialogChar(ch.id)"
          >
            <div
              class="disturb-char-avatar"
              :style="ch.avatar_path
                ? { backgroundImage: `url(${ch.avatar_path})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                : { background: 'var(--accent)' }"
            >{{ ch.avatar_path ? '' : ch.display_name.charAt(0) }}</div>
            <span class="disturb-char-name">{{ ch.display_name }}</span>
          </label>
        </div>
      </div>
      <div class="disturb-dialog-section disturb-dialog-toggles">
        <label class="disturb-option-row">
          <span class="disturb-option-label">隐藏世界观</span>
          <span class="disturb-option-hint">时段内暂时不向角色注入世界背景设定</span>
          <linshe-switch v-model="disturbDialog.hideWorld" aria-label="隐藏世界观" />
        </label>
        <label class="disturb-option-row">
          <span class="disturb-option-label">跳过周末</span>
          <span class="disturb-option-hint">周六周日不执行防打扰，恢复全部互动</span>
          <linshe-switch v-model="disturbDialog.skipWeekends" aria-label="跳过周末" />
        </label>
      </div>
      <template #footer>
        <linshe-button variant="secondary" @click="cancelDisturbDialog">取消</linshe-button>
        <linshe-button variant="primary" @click="confirmDisturbDialog">保存设置</linshe-button>
      </template>
    </linshe-modal>

    <!-- 天气城市设置弹窗 -->
    <linshe-modal v-model="weatherCityDialog.show" title="天气城市设置">
      <p class="disturb-dialog-hint">输入城市名（中文），留空则自动根据 IP 定位</p>
      <linshe-input type="text" v-model="weatherCityDialog.city" class="fi" placeholder="如：北京、上海、杭州" @keyup.enter="confirmWeatherCity" />
      <template #footer>
        <linshe-button variant="primary" @click="confirmWeatherCity">保存</linshe-button>
      </template>
    </linshe-modal>

    <!-- 工作流模式弹窗 -->
    <linshe-modal v-model="showWfModeDialog" title="工作流模式" wide :close-disabled="wfSaving || wfResetting">
      <div class="wf-mode-options">
        <div
v-for="m in workflowModeOptions" :key="m.value"
          role="button"
          tabindex="0"
          :class="['wf-mode-option', { active: wfModeDraft === m.value }]"
          @click="wfModeDraft = m.value"
          @keydown.enter.prevent="wfModeDraft = m.value"
          @keydown.space.prevent="wfModeDraft = m.value"
>
          <span class="wf-mo-title">{{ m.label }}</span>
          <span class="wf-mo-desc" v-html="m.desc"></span>
        </div>
      </div>
      <Transition name="expand">
        <div v-if="wfModeDraft === 'custom'" class="wf-mode-custom">
          <p class="wf-mode-hint">从 workflow 目录中选择工作流，所有生图场景统一使用</p>
          <linshe-select
v-model="wfCustomDraft" :options="customWorkflowOptions"
            :disabled="customWorkflowLoading" placeholder="请选择自定义工作流"
/>
          <p v-if="!customWorkflowLoading && customWorkflowOptions.length === 0" class="wf-mode-custom-empty">
            未找到可选工作流，请把 .json 文件放入 workflow 目录
          </p>
          <div class="wf-inject-note">
            <div class="wf-inject-title">生图时会自动往这些节点注入内容</div>
            <ul class="wf-inject-list">
              <li v-for="row in workflowInjectRows" :key="row.node" class="wf-inject-row">
                <span class="wf-inject-node">{{ row.node }}</span>
                <span class="wf-inject-type">{{ row.type }}</span>
                <span class="wf-inject-desc">{{ row.desc }}</span>
              </li>
            </ul>
            <p class="wf-inject-tip">按节点标题匹配：工作流里节点标题与上表一致才会写入，其余节点保持原样。全局 LoRA 与角色 LoRA 不受标题限制，会自动串入 LoraLoaderModelOnly 节点链；KSampler 的 seed 为 randomize 时会自动随机。</p>
          </div>
        </div>
      </Transition>
      <div v-if="wfModeDraft !== 'custom'" class="wf-mode-downloads">
        <p class="wf-mode-dl-hint">邻舍需要Anima base或者turbo中的至少一个，如需额外下载：</p>
        <div class="wf-dl-item">
          <span class="wf-dl-label">Anima-turbo：</span>
          <a href="https://civitai.com/api/download/models/3108589?fileId=2988553" target="_blank" rel="noopener">Civitai 下载</a>
          <span class="wf-dl-sep">|</span>
          <a href="https://pan.quark.cn/s/8ee40c22ccc6?pwd=SWwE" target="_blank" rel="noopener">网盘下载</a>
        </div>
        <div class="wf-dl-item">
          <span class="wf-dl-label">Anima-base：</span>
          <a href="https://civitai.com/api/download/models/2945208?fileId=2824391" target="_blank" rel="noopener">Civitai 下载</a>
          <span class="wf-dl-sep">|</span>
          <a href="https://pan.quark.cn/s/8ee40c22ccc6?pwd=SWwE" target="_blank" rel="noopener">网盘下载</a>
        </div>
      </div>
      <Transition name="expand">
        <div v-if="wfModeDraft === 'hybrid'" class="wf-mode-scenes">
          <p class="wf-mode-hint">hybrid 模式下可为不同场景分配不同工作流，默认生图用 turbo</p>
          <div v-for="s in sceneOptions" :key="s.key" class="wf-scene-row-h">
            <span class="wf-scene-name">{{ s.label }}</span>
            <div class="wf-scene-toggle">
              <linshe-button
class="wf-toggle-btn" variant="chip" size="sm"
                :active="wfSceneDraft[s.key] === 'turbo'"
                @click="wfSceneDraft[s.key] = 'turbo'"
>
turbo
</linshe-button>
              <linshe-button
class="wf-toggle-btn" variant="chip" size="sm"
                :active="wfSceneDraft[s.key] === 'base'"
                @click="wfSceneDraft[s.key] = 'base'"
>
base
</linshe-button>
            </div>
          </div>
        </div>
      </Transition>
      <template #footer>
        <div class="wf-mode-footer">
          <linshe-button variant="link" tone="danger" size="lg" touch-target :disabled="wfSaving || wfResetting" @click="showWfResetDialog = true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 12a9 9 0 1 0 3-6.7" /><polyline points="3 4 3 9 8 9" />
            </svg>
            <strong>重置工作流</strong>
          </linshe-button>
          <div class="wf-mode-footer-actions">
            <linshe-button variant="secondary" :disabled="wfSaving || wfResetting" @click="showWfModeDialog = false">取消</linshe-button>
            <linshe-button variant="primary" :loading="wfSaving" :disabled="wfResetting" @click="saveWfModeDialog">保存</linshe-button>
          </div>
        </div>
      </template>
    </linshe-modal>

    <linshe-modal v-model="showWfResetDialog" title="重置工作流" :close-disabled="wfResetting">
      <p class="form-dialog-desc">将用内置模板覆盖现有的「制图工作流.json」和「制图工作流-pro.json」。</p>
      <template #footer>
        <linshe-button variant="secondary" :disabled="wfResetting" @click="showWfResetDialog = false">取消</linshe-button>
        <linshe-button variant="danger" :loading="wfResetting" @click="resetWorkflow">重置</linshe-button>
      </template>
    </linshe-modal>
</div>
</template>

<script setup>
import { defaultMaxTokens, isValidMaxTokens, MAGPIE_PRESET } from '../../../agent-core/src/llm/modelCapabilities.js'
import { validateVertexServiceAccount } from '../api/index.js'
import { ref, reactive, computed, onMounted, inject, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import DeepseekSetup from '../components/DeepseekSetup.vue'
import LlmRoutingModal from '../components/LlmRoutingModal.vue'
import { canUseDeepseekSetup, initialLlmSetupMode, readLlmSetupPreference, writeLlmSetupPreference } from '../utils/llmSetup.js'
import { getConfig, updateComfyConfig, updateLlmConfig, testLlmConnection, setLlmFreeEgg, fetchLlmModels, fetchLlmApiKey, updateFeatureFlag, imageProviderHealth, testStyle, testHires, updateProactiveFreq, updateEventFreq, updateMomentFreq, updateDisturbMode, updateDisturbSettings, updateWeatherCity, getArtistFavorites, addArtistFavorite, deleteArtistFavorite, listCharacters, restoreWorkflow, getWorkflows, updateWorkflowMode, updateWorkflowScene, getLlmProfiles, addLlmProfile, deleteLlmProfile, getLlmProfileConfig, getLlmRouting, setLlmRouting, getNovelaiProfiles, addNovelaiProfile, deleteNovelaiProfile, activateNovelaiProfile } from '../api/index.js'
import { useSettingsStore } from '../stores/settings.js'
import { useImageServiceStatus } from '../stores/imageService.js'
import ImageLightbox from '../components/ImageLightbox.vue'
import LinsheModal from '../components/ui/LinsheModal.vue'
import BeforeAfterSlider from '../components/BeforeAfterSlider.vue'
import LinsheSelect from '../components/ui/LinsheSelect.vue'
import LinsheTabs from '../components/ui/LinsheTabs.vue'
import LinsheAutoTextarea from '../components/ui/LinsheAutoTextarea.vue'
import CollapseTransition from '../components/CollapseTransition.vue'
import GlobalLoraModal from '../components/GlobalLoraModal.vue'
import HiresFixModal from '../components/HiresFixModal.vue'
import { THEME_MODES } from '../theme.js'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheInput from '../components/ui/LinsheInput.vue'
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
import LinsheSlider from '../components/ui/LinsheSlider.vue'
import GearIcon from '../components/GearIcon.vue'
import MemoryHealthPanel from '../components/MemoryHealthPanel.vue'
import UpdateTag from '../components/UpdateTag.vue'
import { CHANGELOG_ENTRIES } from '../data/changelog.js'

const settingsStore = useSettingsStore()
const themeModes = THEME_MODES
const router = useRouter()
const isMobile = inject('isMobile')
const toggleMobileSidebar = inject('toggleMobileSidebar')
const toastFn = inject('toast')
const confirmFn = inject('confirm')
const showChangelogFn = inject('showChangelog', null)

// ── 更新说明入口：显示最新版本号与条目数，点击重新打开弹窗 ──
const changelogLatest = computed(() => CHANGELOG_ENTRIES[0] || null)
const changelogTotal = computed(() => CHANGELOG_ENTRIES.length)
function openChangelog() {
  if (showChangelogFn) showChangelogFn()
  else toastFn?.('更新说明弹窗未就绪，请刷新页面重试', 'info')
}

// ── 移动端滚动方向感知：下滑隐藏标题，上滑显示 ──
const scrollEl = ref(null)
const headerVisible = ref(true)
let settingsLastScroll = 0
function onSettingsScroll() {
  if (!isMobile) return
  const el = scrollEl.value
  if (!el) return
  const delta = el.scrollTop - settingsLastScroll
  if (el.scrollTop > 40 && delta > 8) {
    headerVisible.value = false
  } else if (delta < -4) {
    headerVisible.value = true
  }
  settingsLastScroll = el.scrollTop
}

const form = ref({ artist: '', width: 1600, height: 1200, momentsArtist: '', momentsWidth: 1600, momentsHeight: 1200, eventArtist: '', eventWidth: 1600, eventHeight: 1200 })
const globalLoras = ref([])
const globalLoraModalVisible = ref(false)
const hiresFixModalVisible = ref(false)
const globalLoraCount = computed(() => (globalLoras.value || []).filter(l => l.path && l.enabled !== false).length)
const hiresSamplingMode = ref('source')
const hiresGlobalLoraScale = ref(1)
const hiresSourceBlend = ref(0)
const hiresWorkflowMode = ref('basic')
const hiresUpscaleModel = ref('RealESRGAN_x4plus_anime_6B.pth')
const hiresLoras = ref([])
const hiresSteps = ref(35)
const hiresCfg = ref(5)
const hiresDenoise = ref(0.2)
const hiresMaxSize = ref(2000)
const hiresArtistMode = ref('empty')
const hiresArtist = ref('')
const hiresLoraCount = computed(() => (hiresLoras.value || []).filter(l => l.path && l.enabled !== false).length)
// ── 质量提示词（非空覆盖工作流默认，留空不改） ──
const qualityPrompt = ref('')
const qualityDialog = reactive({ show: false, text: '' })
const qualitySaving = ref(false)
// ── 负面提示词（非空覆盖工作流默认，留空不改） ──
const negativePrompt = ref('')
const negativeDialog = reactive({ show: false, text: '' })
const negativeSaving = ref(false)
const comfyTab = ref('chat')
const comfyAdvancedOpen = ref(false)
const comfyTabs = [
  { value: 'chat', label: '对话配图' },
  { value: 'moments', label: '朋友圈&信件配图' },
  { value: 'event', label: '奇遇&日程配图' },
]
const activeFields = computed(() => {
  if (comfyTab.value === 'moments') return { artist: 'momentsArtist', width: 'momentsWidth', height: 'momentsHeight' }
  if (comfyTab.value === 'event') return { artist: 'eventArtist', width: 'eventWidth', height: 'eventHeight' }
  return { artist: 'artist', width: 'width', height: 'height' }
})
const comfyUrl = ref('')
const comfySkipTls = ref(false)
const imageProvider = ref('comfyui')
const imageProviderOptions = [
  { value: 'comfyui', label: 'ComfyUI' },
  { value: 'novelai', label: 'NovelAI' },
]
const novelaiUrl = ref('')
const novelaiApiFormat = ref('relay')
const novelaiProxyUrl = ref('')
const novelaiProxyOpen = ref(false)
const novelaiApiFormatOptions = [
  { value: 'official', label: 'NovelAI 官方' },
  { value: 'native', label: 'NovelAI 原生协议中转' },
  { value: 'relay', label: 'OpenAI 兼容中转' },
]
const novelaiBuiltinModels = ['nai-diffusion-5-full', 'nai-diffusion-4-5-full', 'nai-diffusion-4-5-curated', 'nai-diffusion-4-full', 'nai-diffusion-4-curated-preview', 'nai-diffusion-3', 'nai-diffusion-furry-3'].map(value => ({ value, label: value }))
function changeNovelaiFormat() {
  novelaiModels.value = novelaiApiFormat.value === 'relay' ? [] : novelaiBuiltinModels
  markConnDirty()
}
const novelaiModel = ref('nai-diffusion-4-5-full')
const novelaiArtist = ref('@ebora')
const novelaiModels = ref([])
const novelaiWidth = ref(1216)
const novelaiHeight = ref(832)
const novelaiResolutionPresets = [
  { label: '512×512', width: 512, height: 512 },
  { label: '832×1216', width: 832, height: 1216 },
  { label: '1216×832', width: 1216, height: 832 },
  { label: '1024×1024', width: 1024, height: 1024 },
  { label: '1024×1536', width: 1024, height: 1536 },
  { label: '1536×1024', width: 1536, height: 1024 },
]
const novelaiSteps = ref(28)
const novelaiSampler = ref('k_euler_ancestral')
const novelaiSamplerOptions = [
  { value: 'k_euler', label: 'Euler' },
  { value: 'k_euler_ancestral', label: 'Euler Ancestral' },
  { value: 'k_dpm_2', label: 'DPM 2' },
  { value: 'k_dpm_2_ancestral', label: 'DPM 2 Ancestral' },
  { value: 'k_dpmpp_2m', label: 'DPM++ 2M' },
  { value: 'k_dpmpp_2m_sde', label: 'DPM++ 2M SDE' },
  { value: 'k_dpmpp_2s_ancestral', label: 'DPM++ 2S Ancestral' },
  { value: 'k_dpmpp_sde', label: 'DPM++ SDE' },
  { value: 'ddim', label: 'DDIM' },
  { value: 'ddim_v3', label: 'DDIM V3' },
]
const novelaiNoiseSchedule = ref('karras')
const novelaiNoiseScheduleOptions = [
  { value: 'native', label: 'Native' },
  { value: 'karras', label: 'Karras' },
  { value: 'exponential', label: 'Exponential' },
  { value: 'polyexponential', label: 'Polyexponential' },
]
const novelaiGuidance = ref(5)
const novelaiQualityPrompt = ref('masterpiece, best quality, score_9, score_8, highres, absurdres, year 2025')
const novelaiDefaultNegativePrompt = 'lowres, bad_anatomy, bad_hands, text, error, missing_fingers, extra_digit, fewer_digits, cropped, worst_quality, low_quality, normal_quality, jpeg_artifacts, signature, watermark, username, blurry, bad_feet, fused_fingers, too_many_fingers, long_neck, cross-eyed, mutated_hands, polar_lowres, bad_body, bad_proportions, gross_proportions, text, error, missing_fingers, missing_arms, missing_legs, extra_digit, extra_arms, extra_leg, extra_foot'
const novelaiNegativePrompt = ref(novelaiDefaultNegativePrompt)
const novelaiModelsLoading = ref(false)
const novelaiApiKey = ref('')
const novelaiApiKeySaved = ref(false)
const novelaiApiKeyCleared = ref(false)
// NovelAI 多套配置：与 LLM 配置胶囊同一套交互（切换 / 新增快照 / 删除）
const novelaiProfiles = ref([])
const activeNovelaiProfileId = ref('')
const showAddNovelaiProfile = ref(false)
const newNovelaiProfileName = ref('')
const novelaiProfileBusy = ref(false)
const newNovelaiProfileInput = ref(null)
watch(() => showAddNovelaiProfile.value, async (visible) => {
  if (visible) {
    newNovelaiProfileName.value = ''
    await nextTick()
    newNovelaiProfileInput.value?.focus?.()
  }
})
const connDirty = ref(false)
const connSaved = ref(false)
const features = reactive({ memory: false, serializeBackgroundLLM: false, backgroundLLMMaxConcurrency: 3, mergeMessages: false, weather: true })
const savingNarration = ref(false)
const eventFreqSlider = ref(1)
function frequencyTimeLabel(minutes) {
  return minutes % 60 === 0 ? `${minutes / 60} 小时` : `${minutes} 分钟`
}
const PROACTIVE_FREQ_STEPS = [
  { value: 0, label: '关闭' },
  ...[1440, 720, 480, 240, 120, 60, 30, 15].map(minutes => ({
    value: 120 / minutes, label: frequencyTimeLabel(minutes),
  })),
  { value: 1, mode: 'smart', label: '默认' },
]
const proactiveStepIndex = ref(PROACTIVE_FREQ_STEPS.length - 1)
const proactiveStep = computed(() => PROACTIVE_FREQ_STEPS[proactiveStepIndex.value])
const savingProactiveFreq = ref(false)
const proactiveFreqHint = computed(() => {
  if (!proactiveStep.value.value) return '角色不会自动发起对话。'
  if (proactiveStep.value.mode === 'smart') return '按好感度、情绪与互动间隔自动调整节奏。'
  return `全局约每 ${proactiveStep.value.label} 由一位清醒且空闲的角色发起对话。`
})
function savedProactiveStep() {
  const { proactiveChatFreq: value = 1, proactiveChatMode: mode } = features
  if (value <= 0) return 0
  if (mode !== 'interval') return PROACTIVE_FREQ_STEPS.length - 1
  // 旧客户端允许任意系数，展示最接近的有效间隔。
  const intervals = PROACTIVE_FREQ_STEPS.slice(1, -1)
  const target = 120 / value
  const nearest = intervals.reduce((best, step) =>
    Math.abs(120 / step.value - target) < Math.abs(120 / best.value - target) ? step : best)
  return PROACTIVE_FREQ_STEPS.indexOf(nearest)
}
const eventFreqLabel = computed(() => eventFreqSlider.value <= 0
  ? '关闭' : frequencyTimeLabel(Math.round(30 / eventFreqSlider.value)))
// 具体时间档控制角色的统一间隔；镇民保留默认排期，关闭档同时关闭两者。
// 时间档从慢到快排列，最右侧额外提供沿用原有频率的「默认」档。
const MOMENT_FREQ_STEPS = [
  { value: 0,    label: '关闭',    hint: '不自动发帖。' },
  { value: 1 / 18, label: '36 小时', hint: '每 36 小时发一条。' },
  { value: 1 / 12, label: '24 小时', hint: '每 24 小时发一条。' },
  { value: 1 / 8, label: '16 小时', hint: '每 16 小时发一条。' },
  { value: 1 / 6, label: '12 小时', hint: '每 12 小时发一条。' },
  { value: 0.25, label: '8 小时',  hint: '每 8 小时发一条。' },
  { value: 0.5,  label: '4 小时',  hint: '每 4 小时发一条。' },
  { value: 1,    label: '2 小时',  hint: '每 2 小时发一条。' },
  { value: 2,    label: '1 小时',  hint: '每 1 小时发一条。' },
  { value: 4,    label: '30 分钟', hint: '每 30 分钟发一条。' },
  { value: 8,    label: '15 分钟', hint: '每 15 分钟发一条。' },
  { value: 24,   label: '5 分钟',  hint: '每 5 分钟发一条。' },
  { value: 1, mode: 'default', label: '默认', hint: '每个角色约 2～8 小时发一条。' },
]
const DEFAULT_MOMENT_STEP = MOMENT_FREQ_STEPS.length - 1
const momentFreqStepIdx = ref(DEFAULT_MOMENT_STEP)
const momentFreqHint = computed(() => {
  const step = MOMENT_FREQ_STEPS[momentFreqStepIdx.value]
  if (!step) return ''
  return step.hint
})
const momentFreqLabel = computed(() => MOMENT_FREQ_STEPS[momentFreqStepIdx.value]?.label || '')
/** 库里存的 momentFreq → 最接近的档位下标（老值可能是任意数） */
function momentStepFromValue(v, mode) {
  if (v == null) return DEFAULT_MOMENT_STEP
  if (Number(v) === 1 && mode !== 'interval') return DEFAULT_MOMENT_STEP
  let best = 0
  let bestDiff = Infinity
  MOMENT_FREQ_STEPS.forEach((s, i) => {
    const d = Math.abs(s.value - v)
    if (d < bestDiff) { bestDiff = d; best = i }
  })
  return best
}
const backgroundConcurrency = ref(3)

// ── 防打扰模式 ──
const disturbMode = ref(false)
const disturbStartTime = ref('22:00')
const disturbEndTime = ref('08:00')
const disturbCharacterIds = ref([])
const disturbHideWorld = ref(false)
const disturbSkipWeekends = ref(false)
const allCharacters = ref([]) // 全部角色列表（含头像）

// ── 天气 ──
const weatherCity = ref('')
const weatherCityDialog = reactive({ show: false, city: '' })

// 弹窗状态（编辑期间使用独立副本，确认后才同步）
const disturbDialog = reactive({
  show: false,
  startTime: '22:00',
  endTime: '08:00',
  characterIds: [],
  hideWorld: false,
  skipWeekends: false,
})
const dirty = ref(false)
const saved = ref(false)
const manualHealth = ref(null)
const imageService = useImageServiceStatus()
const health = computed(() => {
  if (manualHealth.value) return manualHealth.value
  if (connDirty.value || imageProvider.value !== imageService.provider) return null
  return { connected: imageService.connected, message: imageService.message }
})

const presets = [
  { label: '768×512', width: 768, height: 512 },
  { label: '768×768', width: 768, height: 768 },
  { label: '1024×1024', width: 1024, height: 1024 },
  { label: '1280×720', width: 1280, height: 720 },
  { label: '1200×900', width: 1200, height: 900 },
  { label: '1600×1200', width: 1600, height: 1200 },
]

// ── 画师串收藏夹 ──
const artistFavorites = ref([])
const currentArtist = computed(() => form.value[activeFields.value.artist].trim())
const isArtistFavorited = computed(() => artistFavorites.value.some(fav => fav.artist === currentArtist.value))
const favoriteRow = ref(null)
const favoriteChips = ref(null)
const visibleFavoriteCount = ref(0)
const favoritesOverflow = ref(false)
const favoritesExpanded = ref(false)
const favDialog = reactive({
  show: false,
  artist: '',
  label: '',
})

watch([favoriteRow, favoriteChips, artistFavorites], ([row, chips], _, onCleanup) => {
  if (!row || !chips) return
  const items = Array.from(chips.children)
  const measure = () => {
    const { columnGap, paddingLeft, paddingRight } = getComputedStyle(chips)
    const occupiedWidth = items.reduce((sum, item) => sum + item.getBoundingClientRect().width, 0)
      + (items.length - 1) * parseFloat(columnGap) + parseFloat(paddingLeft) + parseFloat(paddingRight)
    // 测整行可用宽度，避免「更多」本身占用空间后阻止按钮消失。
    favoritesOverflow.value = occupiedWidth > row.clientWidth
    visibleFavoriteCount.value = items.filter(item => item.offsetTop === items[0].offsetTop).length
    if (!favoritesOverflow.value) favoritesExpanded.value = false
  }
  const observer = new ResizeObserver(measure)
  observer.observe(row)
  observer.observe(chips)
  items.forEach(item => observer.observe(item))
  onCleanup(() => observer.disconnect())
  measure()
}, { flush: 'post' })

async function loadArtistFavorites() {
  try {
    const data = await getArtistFavorites()
    artistFavorites.value = data.favorites || []
  } catch {}
}

function addToFavorites() {
  const artist = currentArtist.value
  if (!artist) return
  if (isArtistFavorited.value) {
    toastFn('已收藏过该画师串', 'warning')
    return
  }
  favDialog.artist = artist
  favDialog.label = artist.length > 20 ? artist.slice(0, 20) + '…' : artist
  favDialog.show = true
}

async function confirmAddFavorite() {
  const artist = favDialog.artist
  const label = favDialog.label.trim() || artist
  try {
    const result = await addArtistFavorite({ label, artist })
    if (result.ok) {
      artistFavorites.value = [...artistFavorites.value, result.favorite]
    }
  } catch (err) {
    console.error('[favorites] add failed:', err)
  }
  favDialog.show = false
}

function cancelAddFavorite() {
  favDialog.show = false
}

const favDialogInput = ref(null)
watch(() => favDialog.show, async (v) => {
  if (v) {
    await nextTick()
    favDialogInput.value?.focus()
    favDialogInput.value?.select()
  }
})

function applyFavorite(fav) {
  form.value[activeFields.value.artist] = fav.artist === currentArtist.value ? '' : fav.artist
  markDirty()
}

async function removeFavorite(id) {
  try {
    await deleteArtistFavorite(id)
    artistFavorites.value = artistFavorites.value.filter(f => f.id !== id)
  } catch {}
}

// ── LLM API ──
const llmPreview = ref({ provider: 'deepseek', hasApiKey: false, preview: '', model: 'deepseek-chat' })
const freeEgg = ref(false)
const llmApiKey = ref('')
/**
 * 用户是否**手动输入过** API Key。
 *
 * 这个字段是「只写」的：后端只回脱敏 preview、从不回填真实值，所以正常情况下输入框
 * 应该是空的，只有用户主动输入才提交。但输入框是 type=password，浏览器会把它当密码框
 * 记住并自动填充旧值 —— 一保存就把浏览器里的旧 key 写回库，覆盖掉正确的那个。
 * 所以提交时以这个标志为准：没手动输入过就**不提交 apiKey**，浏览器填什么都不影响。
 */
const llmApiKeyTouched = ref(false)
function onLlmKeyInput() {
  llmApiKeyTouched.value = true
  clearLlmModels()
  markLlmDirty()
}
const llmBaseURL = ref('https://api.deepseek.com')
const llmConnectionType = ref('openai')
const isMagpie = computed(() => llmConnectionType.value === 'magpie')
const llmConnectionOptions = [
  { value: 'magpie', label: '【推荐】Magpie 统一管理' },
  { value: 'openai', label: 'OpenAI 兼容接口（DeepSeek / 自定义）' },
  { value: 'vertexai', label: 'Google Vertex AI（服务账号）' },
]
const vertexServiceAccount = ref('')
const hasVertexServiceAccount = ref(false)
const vertexRegion = ref('global')
const vertexRegionOptions = ['global', 'us-central1', 'europe-west1', 'asia-northeast1'].map(value => ({ value, label: value }))
const vertexValidating = ref(false)
const vertexValidation = ref('')
let vertexValidationVersion = 0
function onVertexAccountInput() {
  vertexValidationVersion++
  vertexValidation.value = ''
  vertexValidating.value = false
  clearLlmModels()
  markLlmDirty()
}
function restoreLlmConnection(saved) {
  llmConnectionType.value = llmConnectionOptions.some(option => option.value === saved.connectionType) ? saved.connectionType : 'openai'
  vertexRegion.value = saved.vertexRegion || 'global'
  hasVertexServiceAccount.value = Boolean(saved.hasVertexServiceAccount)
  vertexServiceAccount.value = ''
  vertexValidation.value = ''
  vertexValidationVersion++
  vertexValidating.value = false
}
function onLlmConnectionChange() {
  if (isMagpie.value) {
    clearLlmModels()
    markLlmDirty()
    return
  }
  if (llmConnectionType.value === 'vertexai') {
    llmBaseURL.value = 'https://aiplatform.googleapis.com'
    llmModel.value = 'gemini-2.5-pro'
    llmThinkingMode.value = 'omit'
    isCustomBaseURL.value = true
  } else {
    llmBaseURL.value = 'https://api.deepseek.com'
    llmModel.value = 'deepseek-flash'
    llmThinkingMode.value = 'disabled'
    isCustomBaseURL.value = false
  }
  llmHeadersEnabled.value = false
  llmExtraBodyEnabled.value = false
  clearLlmModels()
  fillLlmMaxTokens()
  markLlmDirty()
}
async function validateVertexAccount() {
  if (vertexValidating.value) return
  const version = ++vertexValidationVersion
  vertexValidating.value = true
  vertexValidation.value = ''
  try {
    const result = await validateVertexServiceAccount({ vertexServiceAccount: vertexServiceAccount.value.trim() || undefined }, editingLlmProfileId.value)
    if (version !== vertexValidationVersion) return
    vertexValidation.value = `认证通过 · ${result.projectId}${vertexServiceAccount.value.trim() ? ' · 请保存配置' : ''}`
  } catch (error) {
    if (version !== vertexValidationVersion) return
    vertexValidation.value = error.message || '服务账号验证失败'
  } finally {
    if (version === vertexValidationVersion) vertexValidating.value = false
  }
}
const llmModel = ref('deepseek-chat')
const llmModels = ref([])
const llmModelsLoading = ref(false)
const llmModelsError = ref('')
const llmModelSelect = ref(null)
const llmModelOptions = computed(() => (llmModels.value.length ? llmModels.value : llmConnectionType.value === 'vertexai' ? ['gemini-2.5-pro', 'gemini-2.5-flash'] : []).map(model => ({ value: model, label: model })))
const llmModelSelectVal = computed({
  get: () => llmModel.value,
  set: (val) => {
    if (llmModel.value === val) return
    llmModel.value = val
    fillLlmMaxTokens()
    markLlmDirty()
  },
})
const llmMaxTokens = ref(defaultMaxTokens(llmBaseURL.value, llmModel.value))
const llmMaxTokensValid = computed(() => isMagpie.value || isValidMaxTokens(llmMaxTokens.value))
const llmTokenSource = ref('default')
const llmModelCapabilities = ref({})
let llmModelsVersion = 0
let llmTokenEditVersion = 0
const llmMaxTokensHint = computed(() => {
  if (!llmMaxTokensValid.value) return '请输入大于 0 的整数。'
  const amount = Number(llmMaxTokens.value).toLocaleString()
  if (llmTokenSource.value === 'model') return '已从模型能力自动填入 ' + amount + ' tokens，可手动调整。'
  if (llmTokenSource.value === 'manual' || llmTokenSource.value === 'saved') return '当前额度 ' + amount + ' tokens，仍受服务商上限约束。'
  return '默认额度 ' + amount + ' tokens；自动获取模型后优先使用接口上限，也可手动调整。'
})
function clearLlmModels() {
  llmModelsVersion++
  llmModelsLoading.value = false
  llmModels.value = []
  llmModelCapabilities.value = {}
  llmModelsError.value = ''
}
function fillLlmMaxTokens() {
  const capability = llmModelCapabilities.value[llmModel.value]
  llmMaxTokens.value = isValidMaxTokens(capability?.maxTokens) ? capability.maxTokens : defaultMaxTokens(llmBaseURL.value, llmModel.value)
  llmTokenSource.value = isValidMaxTokens(capability?.maxTokens) ? 'model' : 'default'
}
function restoreLlmMaxTokens(saved) {
  restoreLlmConnection(saved)
  clearLlmModels()
  llmTokenEditVersion++
  llmMaxTokens.value = isValidMaxTokens(saved.maxTokens) ? saved.maxTokens : defaultMaxTokens(llmBaseURL.value, llmModel.value)
  llmTokenSource.value = isValidMaxTokens(saved.maxTokens) ? 'saved' : 'default'
}
function onLlmMaxTokensInput() {
  llmTokenEditVersion++
  llmTokenSource.value = 'manual'
  markLlmDirty()
}
function onLlmEndpointInput() {
  clearLlmModels()
  fillLlmMaxTokens()
  markLlmDirty()
}
const llmThinkingMode = ref('disabled')
const llmThinkingHint = '思考模式开启后默认使用低思考强度（神说/跑团等高逻辑场景会自动提升），日志会很有意思。「不传」使用服务商默认设置，一般不选。'
const thinkingModeOptions = [
  { value: 'enabled', label: '开' },
  { value: 'disabled', label: '关' },
  { value: 'omit', label: '不传' },
]
const isCustomBaseURL = ref(false)
// 目前只内置 DeepSeek 一个官方地址，其余服务统一走「自定义…」手填
const presetURLs = ['https://api.deepseek.com']
const llmBaseURLOptions = [
  { value: 'https://api.deepseek.com', label: 'DeepSeek' },
  { value: '', label: '自定义…' },
]
const llmBaseURLSelectVal = computed({
  get: () => isCustomBaseURL.value ? '' : llmBaseURL.value,
  set: (val) => {
    if (val === '') {
      isCustomBaseURL.value = true
      llmBaseURL.value = ''
    } else {
      isCustomBaseURL.value = false
      llmBaseURL.value = val
      llmThinkingMode.value = 'disabled'
      llmHeadersEnabled.value = false
      llmExtraBodyEnabled.value = false
      llmHeadersText.value = '{}'
      llmExtraBodyText.value = '{}'
      features.serializeBackgroundLLM = false
      backgroundConcurrency.value = 3
      features.mergeMessages = false
    }
    clearLlmModels()
    fillLlmMaxTokens()
    markLlmDirty()
  }
})
const llmHeadersEnabled = ref(false)
const llmHeadersText = ref('{}')
const llmHeadersValid = computed(() => {
  if (isMagpie.value || !llmHeadersEnabled.value) return true
  try { JSON.parse(llmHeadersText.value); return true } catch { return false }
})
const llmExtraBodyEnabled = ref(false)
const llmExtraBodyText = ref('{}')
const llmExtraBodyPlaceholder = computed(() => JSON.stringify(llmConnectionType.value === 'vertexai' ? { generationConfig: { topK: 40 } } : { agent: 'my-agent', agentName: 'Nova' }))
const llmExtraBodyValid = computed(() => {
  if (isMagpie.value || !llmExtraBodyEnabled.value) return true
  try { JSON.parse(llmExtraBodyText.value); return true } catch { return false }
})
const showApiKey = ref(false)
const llmDirty = ref(false)
const llmSaved = ref(false)
const llmTesting = ref(false)
function markLlmDirty() { llmDirty.value = true; llmSaved.value = false }

// 高级设置抽屉
const llmAdvancedOpen = ref(false)
function toggleLlmAdvanced() { llmAdvancedOpen.value = !llmAdvancedOpen.value }

// 推荐第三方 LLM 中转站
const showRelayModal = ref(false)
const showNovelaiRelayModal = ref(false)
const relayStations = [
  {
    name: '硅基流动',
    keysUrl: 'https://cloud.siliconflow.cn/i/L6YTJmLk',
    url: 'https://api.siliconflow.cn/v1',
    model: 'deepseek-ai/DeepSeek-V4-Flash',
    desc: '首选是DeepSeek V4 Flash或者deepseek-ai/DeepSeek-V3.2，相较于1017活人感强化很多。缺点是无法读图，推荐magpie创建路由用1017兜底识图',
  },
  {
    name: 'EazyData',
    keysUrl: 'https://cn.eazydata.org/sign-up?aff=VONp',
    url: 'https://eazydata.org/v1',
    model: 'deepseek-v4.1-flash',
    desc: '注册即送100刀，充值双倍，包含破甲ds 4.1和3.2',
  },
]

const relayConfigBusy = ref(false)
const novelaiRelayConfigBusy = ref(false)

async function applyNovelaiRelayConfig() {
  if (novelaiRelayConfigBusy.value) return
  novelaiRelayConfigBusy.value = true
  try {
    const url = 'https://nai.rinko.ai'
    const result = await updateComfyConfig({ novelaiUrl: url, novelaiApiFormat: 'relay' })
    novelaiApiFormat.value = 'relay'
    novelaiModels.value = []
    novelaiUrl.value = result.novelaiUrl || url
    manualHealth.value = null
    connSaved.value = true
    setTimeout(() => { connSaved.value = false }, 2000)
    showNovelaiRelayModal.value = false
    toastFn?.('已配置 NAI.Rinko 接口地址；请填写 API Key 后测试连接', 'success')
  } catch (err) {
    toastFn?.('快速配置失败: ' + (err.message || '未知错误'), 'error')
  } finally {
    novelaiRelayConfigBusy.value = false
  }
}

function uniqueProfileName(baseName) {
  const names = new Set(llmProfiles.value.map(p => p.name))
  if (!names.has(baseName)) return baseName
  const now = new Date()
  const pad = n => String(n).padStart(2, '0')
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  let candidate = `${baseName}-${date}`
  let index = 2
  while (names.has(candidate)) {
    candidate = `${baseName}-${date}-${index}`
    index += 1
  }
  return candidate
}

async function applyRelayConfig(station) {
  if (relayConfigBusy.value) return
  relayConfigBusy.value = true
  try {
    const name = uniqueProfileName(station.name)
    const result = await addLlmProfile(name, {
      connectionType: 'openai',
      apiKey: '',
      baseURL: station.url,
      model: station.model,
      thinkingMode: 'disabled',
      headers: {},
      extraBody: {},
      serializeBackgroundLLM: false,
      mergeMessages: false,
      backgroundConcurrency: 3,
    })
    if (!result.ok) throw new Error(result.error || '新增配置失败')
    const profiles = result.profiles || []
    llmProfiles.value = profiles
    const created = profiles.find(p => p.name === name)
    if (!created) throw new Error('未找到新增配置')
    await switchProfile(created.id)
    if (editingLlmProfileId.value !== created.id) return
    showRelayModal.value = false
    toastFn?.(`已新增「${name}」`, 'success')
  } catch (err) {
    toastFn?.('快速配置失败: ' + (err.message || '未知错误'), 'error')
  } finally {
    relayConfigBusy.value = false
  }
}

// 每日免费鸡蛋：点击按钮开/关；开 = 走 opencode zen 免费端点（免 Key、强制关思考），关 = 恢复自有配置
const freeEggBusy = ref(false)
const freeEggBtn = ref(null)
const eggSplash = ref(null)
let eggSplashSeq = 0

function burstEggSplash() {
  const btn = freeEggBtn.value
  if (btn) {
    btn.animate(
      [
        { transform: 'scale(1.02, 0.8) rotate(-2deg)', boxShadow: 'inset 0 0 0 5px rgba(255, 214, 70, 0.95)', filter: 'brightness(1.5)' },
        { transform: 'scale(1.12, 1.24) rotate(2deg)', boxShadow: 'inset 0 0 0 2px rgba(255, 214, 70, 0.45)', filter: 'brightness(1.2)', offset: 0.35 },
        { transform: 'scale(0.96, 1.04) rotate(0deg)', boxShadow: 'inset 0 0 0 0 rgba(255, 214, 70, 0)', filter: 'brightness(1.02)', offset: 0.68 },
        { transform: 'scale(1, 1) rotate(0deg)', boxShadow: 'inset 0 0 0 0 rgba(255, 214, 70, 0)', filter: 'brightness(1)' }
      ],
      { duration: 460, easing: 'cubic-bezier(0.22, 0.9, 0.3, 1.35)' }
    )
  }

  const drops = []
  const dropColors = ['#ffd83d', '#ffc61a', '#fff3c4', '#ffb02e', '#ffe38a']
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.55
    const dist = 52 + Math.random() * 88
    const x = Math.cos(angle) * dist
    const y = Math.sin(angle) * dist
    const size = 4 + Math.random() * 7
    drops.push({
      id: i,
      style: {
        '--x': `${x.toFixed(1)}px`,
        '--y': `${y.toFixed(1)}px`,
        '--mx': `${(x * 0.6).toFixed(1)}px`,
        '--my': `${(y * 0.6).toFixed(1)}px`,
        '--fall': `${(16 + Math.random() * 44).toFixed(1)}px`,
        '--size': `${size.toFixed(1)}px`,
        '--rot': `${(angle * 180 / Math.PI + 90).toFixed(1)}deg`,
        '--dur': `${(540 + Math.random() * 340).toFixed(0)}ms`,
        '--delay': `${(Math.random() * 40).toFixed(0)}ms`,
        '--color': dropColors[i % dropColors.length]
      }
    })
  }

  const shards = []
  for (let i = 0; i < 7; i++) {
    const angle = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.7
    const dist = 66 + Math.random() * 60
    const x = Math.cos(angle) * dist
    const y = Math.sin(angle) * dist
    const size = 7 + Math.random() * 6
    shards.push({
      id: i,
      style: {
        '--x': `${x.toFixed(1)}px`,
        '--y': `${y.toFixed(1)}px`,
        '--mx': `${(x * 0.55).toFixed(1)}px`,
        '--my': `${(y * 0.55).toFixed(1)}px`,
        '--size': `${size.toFixed(1)}px`,
        '--rot': `${(angle * 180 / Math.PI).toFixed(1)}deg`,
        '--dur': `${(620 + Math.random() * 260).toFixed(0)}ms`,
        '--delay': `${(Math.random() * 35).toFixed(0)}ms`
      }
    })
  }

  eggSplash.value = { id: ++eggSplashSeq, drops, shards }
}

function onFreeEggClick() {
  if (freeEggBusy.value || llmProfileBusy.value) return
  burstEggSplash()
  toggleFreeEgg()
}
async function toggleFreeEgg() {
  if (freeEggBusy.value || llmProfileBusy.value) return
  freeEggBusy.value = true
  freeEgg.value = !freeEgg.value
  try {
    const result = await setLlmFreeEgg(freeEgg.value)
    if (result.ok) {
      settingsStore.setHasApiKey(result.hasApiKey)
      if (!freeEgg.value && editingLlmProfileId.value === activeLlmProfileId.value && !llmDirty.value) {
        showLlmProfile(activeLlmProfileId.value, result)
      }
      toastFn?.(freeEgg.value ? '已开启每日免费鸡蛋 🥚' : '已恢复自有 LLM 配置', 'success')
    }
  } catch (err) {
    freeEgg.value = !freeEgg.value
    toastFn?.('切换免费鸡蛋失败: ' + (err.message || '未知错误'), 'error')
  } finally {
    freeEggBusy.value = false
  }
}

function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text)
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
  return Promise.resolve()
}

async function copyLlmApiKey() {
  let key = llmApiKey.value.trim()
  if (!key) {
    try {
      const data = await fetchLlmApiKey(editingLlmProfileId.value)
      key = data.apiKey || ''
    } catch (err) {
      const msg = err.message || '未知错误'
      toastFn?.(msg === '未设置 API Key' ? '暂无 API Key 可复制' : '获取 API Key 失败: ' + msg, msg === '未设置 API Key' ? 'warning' : 'error')
      return
    }
  }
  if (!key) {
    toastFn?.('暂无 API Key 可复制', 'warning')
    return
  }
  try {
    await copyTextToClipboard(key)
    toastFn?.('API Key 已复制', 'success')
  } catch (err) {
    toastFn?.('复制失败: ' + (err.message || '未知错误'), 'error')
  }
}

async function loadAvailableModels() {
  if (llmModelsLoading.value || (llmConnectionType.value === 'openai' && !llmBaseURL.value.trim())) return
  if (llmHeadersEnabled.value && !llmHeadersValid.value) {
    llmModelsError.value = '请先修正自定义请求头 JSON'
    return
  }

  const requestVersion = ++llmModelsVersion
  const editVersion = llmTokenEditVersion
  llmModelsLoading.value = true
  llmModelsError.value = ''
  llmModels.value = []
  try {
    const headers = llmHeadersEnabled.value ? JSON.parse(llmHeadersText.value) : {}
    const result = await fetchLlmModels({
      connectionType: llmConnectionType.value,
      vertexRegion: vertexRegion.value,
      vertexServiceAccount: llmConnectionType.value === 'vertexai' ? vertexServiceAccount.value.trim() || undefined : undefined,
      baseURL: llmBaseURL.value.trim(),
      // 未手动输入时不传 key，由后端回落到库里存的那个（避免用浏览器自动填充的旧值去请求）
      apiKey: llmApiKeyTouched.value ? (llmApiKey.value.trim() || undefined) : undefined,
      headers,
    }, editingLlmProfileId.value)
    if (requestVersion !== llmModelsVersion) return
    llmModels.value = result.models || []
    llmModelCapabilities.value = result.capabilities || {}
    if (editVersion === llmTokenEditVersion) {
      fillLlmMaxTokens()
      markLlmDirty()
    }
    if (llmModels.value.length) llmModelSelect.value?.open()
  } catch (error) {
    if (requestVersion !== llmModelsVersion) return
    llmModelsError.value = error.message || '获取模型失败'
    toastFn?.(llmModelsError.value, 'error')
  } finally {
    if (requestVersion === llmModelsVersion) llmModelsLoading.value = false
  }
}

// ── LLM Profile 切换 ──
const showLlmHelp = ref(false)
const showLlmRouting = ref(false)
const routingLoading = ref(false)
const llmProfiles = ref([])
const llmRouting = ref({ defaultProfileId: '', moduleProfiles: {}, featureProfiles: {}, modules: [] })
const activeLlmProfileId = computed(() => llmRouting.value.defaultProfileId)
const assignedProfileIds = computed(() => new Set([
  activeLlmProfileId.value,
  ...Object.values(llmRouting.value.moduleProfiles),
  ...Object.values(llmRouting.value.featureProfiles),
]))
const profileUsageOpen = ref(false)
const profileUsage = ref({ name: '', references: [] })
function showProfileUsage(profile) {
  const { defaultProfileId, moduleProfiles, featureProfiles, modules } = llmRouting.value
  const references = defaultProfileId === profile.id ? ['全局默认'] : []
  for (const group of modules) {
    if (moduleProfiles[group.id] === profile.id) references.push(group.features.length ? group.name + '默认' : group.name)
    for (const feature of group.features) {
      if (featureProfiles[feature.id] === profile.id) references.push(group.name + ' · ' + feature.name)
    }
  }
  profileUsage.value = { name: profile.name, references }
  profileUsageOpen.value = true
}
const editingLlmProfileId = ref('')
const llmProfileBusy = ref(false)
const llmSetupMode = ref('loading')
const llmCardFirst = ref(false)
const canReturnToGuidedSetup = computed(() => !llmDirty.value && !freeEgg.value && canUseDeepseekSetup({
  llm: llmPreview.value, llmProfiles: llmProfiles.value, llmRouting: llmRouting.value, features,
}))
function openFullLlmSetup() {
  writeLlmSetupPreference(localStorage, 'full')
  llmSetupMode.value = 'full'
}
function returnToGuidedSetup() {
  if (!canReturnToGuidedSetup.value) return
  writeLlmSetupPreference(localStorage, 'guided')
  llmSetupMode.value = 'guided'
}
function onGuidedLlmConnected(result) {
  settingsStore.setHasApiKey(result.hasApiKey)
  llmPreview.value = { ...result }
  llmBaseURL.value = result.baseURL
  llmModel.value = result.model
  llmThinkingMode.value = result.thinkingMode
  restoreLlmMaxTokens(result)
  llmApiKey.value = ''
  llmApiKeyTouched.value = false
  llmDirty.value = false
  llmSaved.value = true
  llmProfiles.value = llmProfiles.value.map(profile => profile.id === activeLlmProfileId.value
    ? { ...profile, hasApiKey: result.hasApiKey, preview: result.preview, model: result.model, baseURL: result.baseURL }
    : profile)
  writeLlmSetupPreference(localStorage, 'guided')
}

const showAddProfile = ref(false)
const newProfileName = ref('')
const newProfileInput = ref(null)
watch(() => showAddProfile.value, async (v) => {
  if (v) {
    newProfileName.value = ''
    await nextTick()
    newProfileInput.value?.focus()
  }
})

function applyRouting(routing) {
  llmRouting.value = routing
  const profile = llmProfiles.value.find(item => item.id === routing.defaultProfileId)
  if (profile) settingsStore.setHasApiKey(freeEgg.value || (profile.connectionType === 'vertexai' ? profile.hasVertexServiceAccount : profile.hasApiKey))
}

async function openLlmRouting() {
  if (routingLoading.value || llmProfileBusy.value || freeEggBusy.value) return
  routingLoading.value = true
  try {
    const [routing, { profiles }] = await Promise.all([getLlmRouting(), getLlmProfiles()])
    llmProfiles.value = profiles
    applyRouting(routing)
    if (!freeEgg.value) showLlmRouting.value = true
  } catch (error) {
    toastFn?.(error.message || '读取模型分配失败', 'error')
  } finally {
    routingLoading.value = false
  }
}

function onRoutingSaved(routing) {
  applyRouting(routing)
  toastFn?.('模型分配已保存', 'success')
}

async function setDefaultProfile(profile) {
  if (llmProfileBusy.value || routingLoading.value || freeEggBusy.value || freeEgg.value
    || profile.id !== editingLlmProfileId.value || profile.id === activeLlmProfileId.value) return
  if (llmDirty.value) {
    toastFn?.('请先保存当前配置的修改，再设为默认', 'info')
    return
  }
  llmProfileBusy.value = true
  try {
    // 只更新全局默认，模块和功能分配由后端保留。
    const routing = await setLlmRouting({ defaultProfileId: profile.id, revision: llmRouting.value.revision })
    applyRouting(routing)
    toastFn?.(`已将「${profile.name}」设为全局默认`, 'success')
  } catch (error) {
    toastFn?.(error.message || '设置全局默认模型失败', 'error')
  } finally {
    llmProfileBusy.value = false
  }
}

function showLlmProfile(id, savedConfig) {
  editingLlmProfileId.value = id
  llmPreview.value = { ...savedConfig }
  llmBaseURL.value = savedConfig.baseURL || 'https://api.deepseek.com'
  llmModel.value = savedConfig.model || 'deepseek-chat'
  llmThinkingMode.value = savedConfig.thinkingMode || 'disabled'
  restoreLlmMaxTokens(savedConfig)
  llmHeadersEnabled.value = Boolean(Object.keys(savedConfig.headers || {}).length)
  llmExtraBodyEnabled.value = Boolean(Object.keys(savedConfig.extraBody || {}).length)
  isCustomBaseURL.value = !presetURLs.includes(llmBaseURL.value) || llmHeadersEnabled.value || llmExtraBodyEnabled.value || Boolean(savedConfig.mergeMessages)
  llmHeadersText.value = JSON.stringify(savedConfig.headers || {}, null, 2)
  llmExtraBodyText.value = JSON.stringify(savedConfig.extraBody || {}, null, 2)
  features.mergeMessages = Boolean(savedConfig.mergeMessages)
  features.serializeBackgroundLLM = Boolean(savedConfig.serializeBackgroundLLM)
  backgroundConcurrency.value = savedConfig.backgroundConcurrency ?? 3
  if (id === activeLlmProfileId.value) settingsStore.setHasApiKey(savedConfig.hasApiKey)
  llmApiKey.value = ''
  showApiKey.value = false
  llmApiKeyTouched.value = false
  llmDirty.value = false
  llmSaved.value = false
}

async function changeProfile(action) {
  if (llmProfileBusy.value || freeEggBusy.value) return
  llmProfileBusy.value = true
  try {
    if (llmDirty.value) {
      const message = '当前配置有未保存的修改，放弃修改并切换吗？'
      const discard = confirmFn ? await confirmFn({ title: '切换配置', message, okText: '放弃修改' }) : window.confirm(message)
      if (!discard) return
    }
    await action()
  } catch (error) {
    toastFn?.(error.message || '切换 LLM 配置失败', 'error')
  } finally {
    llmProfileBusy.value = false
  }
}

function switchProfile(id) {
  if (id === editingLlmProfileId.value) return
  return changeProfile(async () => showLlmProfile(id, await getLlmProfileConfig(id)))
}

async function addProfile() {
  const name = newProfileName.value.trim()
  if (!name) return
  try {
    const result = await addLlmProfile(name, {}, editingLlmProfileId.value)
    showAddProfile.value = false
    newProfileName.value = ''
    llmProfiles.value = result.profiles
    await switchProfile(result.createdId)
  } catch (err) {
    toastFn?.(err.message || '新增配置失败', 'error')
  }
}

async function removeProfile(id) {
  const profile = llmProfiles.value.find(p => p.id === id)
  const name = profile?.name || '该配置'
  const title = `删除「${name}」`
  const body = llmProfiles.value.length <= 1
    ? '这是最后一套配置，不可删除'
    : `将删除该配置快照，当前正在使用的配置不受影响，此操作不可撤销`

  if (!confirmFn) {
    if (!window.confirm(`${title}\n\n${body}`)) return
  } else {
    const ok = await confirmFn({ title, message: body, danger: true, okText: '删除' })
    if (!ok) return
  }
  if (llmProfiles.value.length <= 1) return
  try {
    const result = await deleteLlmProfile(id)
    if (result.ok) {
      llmProfiles.value = result.profiles || []
      if (editingLlmProfileId.value === id) {
        showLlmProfile(activeLlmProfileId.value, await getLlmProfileConfig(activeLlmProfileId.value))
      }
    }
  } catch (err) {
    toastFn?.(err.message || '删除配置失败', 'error')
  }
}

onMounted(async () => {
  try {
    const data = await getConfig()
    form.value = {
      artist: data.comfy.artist, width: data.comfy.width, height: data.comfy.height,
      // 空字符串表示明确不注入画师串；只有缺失字段才回退。
      momentsArtist: data.comfy.momentsArtist ?? data.comfy.artist,
      momentsWidth: data.comfy.momentsWidth || 1600,
      momentsHeight: data.comfy.momentsHeight || 1200,
      eventArtist: data.comfy.eventArtist ?? data.comfy.momentsArtist ?? data.comfy.artist,
      eventWidth: data.comfy.eventWidth || 1600,
      eventHeight: data.comfy.eventHeight || 1200,
    }
    globalLoras.value = data.comfy.globalLora || []
    hiresSamplingMode.value = data.comfy.hiresSamplingMode ?? 'source'
    hiresGlobalLoraScale.value = data.comfy.hiresGlobalLoraScale ?? 1
    hiresSourceBlend.value = data.comfy.hiresSourceBlend ?? 0
    hiresWorkflowMode.value = data.comfy.hiresWorkflowMode === 'advanced' ? 'advanced' : 'basic'
    hiresUpscaleModel.value = data.comfy.hiresUpscaleModel ?? 'RealESRGAN_x4plus_anime_6B.pth'
    hiresLoras.value = data.comfy.hiresLora || []
    hiresSteps.value = data.comfy.hiresSteps ?? 35
    hiresCfg.value = data.comfy.hiresCfg ?? 5
    hiresDenoise.value = data.comfy.hiresDenoise ?? 0.2
    hiresMaxSize.value = data.comfy.hiresMaxSize ?? 2000
    hiresArtistMode.value = data.comfy.hiresArtistMode ?? 'empty'
    hiresArtist.value = data.comfy.hiresArtist ?? ''
    qualityPrompt.value = data.comfy.qualityPrompt ?? ''
    negativePrompt.value = data.comfy.negativePrompt ?? ''
    comfyUrl.value = data.comfy.url || 'http://localhost:8188'
    comfySkipTls.value = data.comfy.tlsVerify === false
    imageProvider.value = data.comfy.imageProvider === 'novelai' ? 'novelai' : 'comfyui'
    applyNovelaiConfig(data.comfy)
    settingsStore.setComfySize(data.comfy.width, data.comfy.height)
    settingsStore.privateChatNarration ??= data.features?.privateChatNarration ?? false
    Object.assign(features, data.features)
    proactiveStepIndex.value = savedProactiveStep()
    eventFreqSlider.value = features.eventFreq ?? 1
    momentFreqStepIdx.value = momentStepFromValue(features.momentFreq, features.momentFreqMode)
    backgroundConcurrency.value = features.backgroundLLMMaxConcurrency ?? 3
    // 防打扰模式
    if (data.disturb) {
      disturbMode.value = features.disturbMode ?? false
      disturbStartTime.value = data.disturb.startTime || '22:00'
      disturbEndTime.value = data.disturb.endTime || '08:00'
      disturbCharacterIds.value = data.disturb.characterIds || []
      disturbHideWorld.value = data.disturb.hideWorld ?? false
      disturbSkipWeekends.value = data.disturb.skipWeekends ?? false
    }
    weatherCity.value = data.weather?.city || ''
    llmProfiles.value = data.llmProfiles || []
    llmRouting.value = data.llmRouting || await getLlmRouting()
    freeEgg.value = data.llm?.freeEgg === true
    showLlmProfile(activeLlmProfileId.value, data.llm)
    if (data.workflow) {
      workflowMode.value = data.workflow.mode || 'turbo'
      workflowCustomTemplate.value = data.workflow.customTemplate || ''
      workflowScene.value = { chat: 'turbo', group: 'base', moments: 'base', events: 'base', schedule: 'base', mailbox: 'base', ...data.workflow.scene }
    }
    loadNovelaiProfiles(data)
    llmSetupMode.value = initialLlmSetupMode(data, readLlmSetupPreference(localStorage))
    llmCardFirst.value = llmSetupMode.value === 'guided' || !data.llm.hasApiKey
  } catch {
    llmSetupMode.value = 'error'
  }
  await loadArtistFavorites()
})

function markDirty() { dirty.value = true; saved.value = false }
function markConnDirty() { connDirty.value = true; connSaved.value = false; manualHealth.value = null }
async function onImageProviderChange(provider) {
  manualHealth.value = null
  try {
    const result = await updateComfyConfig({ imageProvider: provider })
    settingsStore.setImageProvider(result.imageProvider)
    connSaved.value = true
    setTimeout(() => { connSaved.value = false }, 2000)
  } catch (err) {
    imageProvider.value = settingsStore.imageProvider
    toastFn?.(err.message || '切换生图服务失败', 'error')
  }
}
function applyNovelaiResolutionPreset(preset) {
  novelaiWidth.value = preset.width
  novelaiHeight.value = preset.height
  markConnDirty()
}
function onNovelaiDimensionInput(axis, event) {
  const value = Number(event?.target?.value)
  if (axis === 'width') novelaiWidth.value = value
  else novelaiHeight.value = value
  markConnDirty()
}
function onNovelaiKeyInput() {
  novelaiApiKeyCleared.value = false
  markConnDirty()
}
function clearNovelaiKey() {
  novelaiApiKeyCleared.value = true
  markConnDirty()
}

/** 把后端返回的 NovelAI 生效配置铺回表单（切换配置 / 删除激活配置后复用） */
function applyNovelaiConfig(data) {
  if (!data) return
  novelaiApiFormat.value = data.novelaiApiFormat || 'relay'
  novelaiProxyUrl.value = data.novelaiProxyUrl || ''
  novelaiModels.value = novelaiApiFormat.value === 'relay' ? [] : novelaiBuiltinModels
  novelaiUrl.value = data.novelaiUrl ?? ''
  novelaiModel.value = data.novelaiModel || 'nai-diffusion-4-5-full'
  novelaiArtist.value = data.novelaiArtist ?? '@ebora'
  novelaiWidth.value = data.novelaiWidth || 1216
  novelaiHeight.value = data.novelaiHeight || 832
  novelaiSteps.value = data.novelaiSteps || 28
  novelaiSampler.value = data.novelaiSampler || 'k_euler_ancestral'
  novelaiNoiseSchedule.value = data.novelaiNoiseSchedule || 'karras'
  novelaiGuidance.value = data.novelaiGuidance ?? 5
  novelaiQualityPrompt.value = data.novelaiQualityPrompt ?? 'masterpiece, best quality, score_9, score_8, highres, absurdres, year 2025'
  novelaiNegativePrompt.value = data.novelaiNegativePrompt ?? novelaiDefaultNegativePrompt
  novelaiApiKeySaved.value = data.novelaiApiKeySet === true
  novelaiApiKey.value = ''
  novelaiApiKeyCleared.value = false
  connDirty.value = false
  connSaved.value = false
  manualHealth.value = null
}

async function loadNovelaiProfiles(data) {
  if (data) {
    novelaiProfiles.value = data.novelaiProfiles || []
    activeNovelaiProfileId.value = data.activeNovelaiProfileId || ''
  } else {
    const res = await getNovelaiProfiles()
    novelaiProfiles.value = res.profiles || []
    activeNovelaiProfileId.value = res.activeProfileId || ''
  }
}

async function switchNovelaiProfile(id) {
  if (id === activeNovelaiProfileId.value) return
  try {
    const result = await activateNovelaiProfile(id)
    if (!result.ok) return
    novelaiProfiles.value = result.profiles || []
    activeNovelaiProfileId.value = result.activeProfileId || ''
    applyNovelaiConfig(result)
    const name = novelaiProfiles.value.find(p => p.id === activeNovelaiProfileId.value)?.name || ''
    toastFn?.(name ? `已切换到配置「${name}」` : '已切换 NovelAI 配置', 'success')
  } catch (err) {
    console.error('[novelai] switch profile failed:', err)
    toastFn?.(err.message || '切换 NovelAI 配置失败', 'error')
  }
}

async function addNovelaiProfileDraft() {
  const name = newNovelaiProfileName.value.trim()
  if (!name || novelaiProfileBusy.value) return
  novelaiProfileBusy.value = true
  try {
    const result = await addNovelaiProfile(name)
    novelaiProfiles.value = result.profiles || []
    activeNovelaiProfileId.value = result.activeProfileId || novelaiProfiles.value[0]?.id || ''
    showAddNovelaiProfile.value = false
    newNovelaiProfileName.value = ''
    toastFn?.(`已复制当前配置为「${name}」，改完保存后可用上方胶囊切换`, 'success')
  } catch (err) {
    console.error('[novelai] add profile failed:', err)
    toastFn?.(err.message || '新增配置失败', 'error')
  } finally {
    novelaiProfileBusy.value = false
  }
}

async function removeNovelaiProfile(id) {
  if (novelaiProfiles.value.length <= 1) return
  const name = novelaiProfiles.value.find(p => p.id === id)?.name || '该配置'
  const title = `删除「${name}」`
  const body = '将删除该配置快照，当前正在使用的配置不受影响，此操作不可撤销'
  if (!confirmFn) {
    if (!window.confirm(`${title}\n\n${body}`)) return
  } else {
    const ok = await confirmFn({ title, message: body, danger: true, okText: '删除' })
    if (!ok) return
  }
  try {
    const result = await deleteNovelaiProfile(id)
    if (!result.ok) return
    novelaiProfiles.value = result.profiles || []
    activeNovelaiProfileId.value = result.activeProfileId || ''
    applyNovelaiConfig(result)
    toastFn?.(`已删除配置「${name}」`, 'success')
  } catch (err) {
    console.error('[novelai] delete profile failed:', err)
    toastFn?.(err.message || '删除配置失败', 'error')
  }
}

async function saveComfy() {
  await updateComfyConfig({
    artist: form.value.artist, width: form.value.width, height: form.value.height,
    momentsArtist: form.value.momentsArtist, momentsWidth: form.value.momentsWidth, momentsHeight: form.value.momentsHeight,
    eventArtist: form.value.eventArtist, eventWidth: form.value.eventWidth, eventHeight: form.value.eventHeight,
  })
  settingsStore.setComfySize(form.value.width, form.value.height)
  settingsStore.setEventSize(form.value.eventWidth, form.value.eventHeight)
  dirty.value = false; saved.value = true
  setTimeout(() => saved.value = false, 2000)
}

function onGlobalLoraApplied(globalList) {
  if (Array.isArray(globalList)) globalLoras.value = globalList
}

function onHiresFixSaved({ loras, steps, cfg, denoise, maxSize, artistMode, artist, samplingMode, globalLoraScale, sourceBlend, upscaleModel, workflowMode }) {
  if (samplingMode !== undefined) hiresSamplingMode.value = samplingMode
  if (globalLoraScale !== undefined) hiresGlobalLoraScale.value = globalLoraScale
  if (sourceBlend !== undefined) hiresSourceBlend.value = sourceBlend
  if (workflowMode !== undefined) hiresWorkflowMode.value = workflowMode
  if (upscaleModel !== undefined) hiresUpscaleModel.value = upscaleModel
  if (Array.isArray(loras)) hiresLoras.value = loras
  if (steps !== undefined) hiresSteps.value = steps
  if (cfg !== undefined) hiresCfg.value = cfg
  if (denoise !== undefined) hiresDenoise.value = denoise
  if (maxSize !== undefined) hiresMaxSize.value = maxSize
  if (artistMode !== undefined) hiresArtistMode.value = artistMode
  if (artist !== undefined) hiresArtist.value = artist
}

function openGlobalLora() {
  globalLoraModalVisible.value = true
}

function openHiresFixSettings() {
  hiresFixModalVisible.value = true
}

function openQualityDialog() {
  qualityDialog.text = qualityPrompt.value
  qualityDialog.show = true
}

async function saveQualityPrompt() {
  qualitySaving.value = true
  try {
    const text = qualityDialog.text.trim()
    await updateComfyConfig({ qualityPrompt: text })
    qualityPrompt.value = text
    qualityDialog.show = false
    toastFn(text ? '质量提示词已更新，下张图生效' : '已恢复系统默认质量提示词', 'success')
  } catch (e) {
    console.error('saveQualityPrompt failed:', e)
    toastFn(e.message || '保存失败', 'error')
  } finally {
    qualitySaving.value = false
  }
}

function openNegativeDialog() {
  negativeDialog.text = negativePrompt.value
  negativeDialog.show = true
}

async function saveNegativePrompt() {
  negativeSaving.value = true
  try {
    const text = negativeDialog.text.trim()
    await updateComfyConfig({ negativePrompt: text })
    negativePrompt.value = text
    negativeDialog.show = false
    toastFn(text ? '负面提示词已更新，下张图生效' : '已恢复工作流默认负面提示词', 'success')
  } catch (e) {
    console.error('saveNegativePrompt failed:', e)
    toastFn(e.message || '保存失败', 'error')
  } finally {
    negativeSaving.value = false
  }
}

async function saveComfyUrl() {
  try {
    if (imageProvider.value === 'novelai' && (!Number.isInteger(Number(novelaiWidth.value)) || !Number.isInteger(Number(novelaiHeight.value))
      || Number(novelaiWidth.value) < 64 || Number(novelaiHeight.value) < 64
      || Number(novelaiWidth.value) > 4096 || Number(novelaiHeight.value) > 4096)) {
      toastFn?.('NovelAI 分辨率需为 64–4096 之间的整数像素', 'error')
      return
    }
    const hasNovelaiKey = Boolean(novelaiApiKey.value.trim() || (novelaiApiKeySaved.value && !novelaiApiKeyCleared.value))
    if (imageProvider.value === 'novelai' && !hasNovelaiKey) {
      toastFn?.('切换到 NovelAI 前，请先填写 API Key', 'error')
      return
    }
    const payload = {
      imageProvider: imageProvider.value,
      novelaiApiFormat: novelaiApiFormat.value,
      novelaiProxyUrl: novelaiProxyUrl.value.trim(),
      novelaiUrl: novelaiUrl.value.trim().replace(/\/+$/, ''),
      novelaiModel: novelaiModel.value,
      novelaiArtist: novelaiArtist.value,
      novelaiWidth: Number(novelaiWidth.value),
      novelaiHeight: Number(novelaiHeight.value),
      novelaiSteps: Math.min(50, Math.max(1, Number(novelaiSteps.value) || 28)),
      novelaiSampler: novelaiSampler.value,
      novelaiNoiseSchedule: novelaiNoiseSchedule.value,
      novelaiGuidance: Number(novelaiGuidance.value),
      novelaiQualityPrompt: novelaiQualityPrompt.value,
      novelaiNegativePrompt: novelaiNegativePrompt.value,
    }
    if (imageProvider.value === 'comfyui') {
      payload.url = comfyUrl.value.trim().replace(/\/+$/, '')
      payload.tlsVerify = !comfySkipTls.value
    }
    if (novelaiApiKey.value.trim()) payload.novelaiApiKey = novelaiApiKey.value.trim()
    if (novelaiApiKeyCleared.value) payload.clearNovelaiApiKey = true
    const result = await updateComfyConfig(payload)
    settingsStore.setImageProvider(result.imageProvider)
    novelaiApiKeySaved.value = result.novelaiApiKeySet === true
    novelaiApiKey.value = ''
    novelaiApiKeyCleared.value = false
    connDirty.value = false; connSaved.value = true
    setTimeout(() => connSaved.value = false, 2000)
    // 保存会同步进当前激活的配置快照，刷新胶囊上的密钥/模型状态
    if (imageProvider.value === 'novelai') await loadNovelaiProfiles()
  } catch (err) {
    toastFn?.(err.message || '生图连接设置保存失败', 'error')
  }
}

async function checkHealth() {
  const result = await imageProviderHealth({
    provider: imageProvider.value,
    apiFormat: novelaiApiFormat.value,
    proxyUrl: novelaiProxyUrl.value.trim(),
    url: imageProvider.value === 'novelai' ? novelaiUrl.value : comfyUrl.value,
    model: novelaiModel.value,
    ...(novelaiApiKey.value.trim() || novelaiApiKeyCleared.value ? { apiKey: novelaiApiKey.value.trim() } : {}),
  })
  manualHealth.value = result
  if (result.provider === 'novelai') {
    novelaiModels.value = result.models?.length
      ? result.models.map(model => ({ value: model, label: model }))
      : novelaiApiFormat.value === 'relay' ? [] : novelaiBuiltinModels
  }
}

async function fetchNovelaiModels() {
  novelaiModelsLoading.value = true
  try {
    const result = await imageProviderHealth({
      provider: 'novelai',
      apiFormat: novelaiApiFormat.value,
      proxyUrl: novelaiProxyUrl.value.trim(),
      url: novelaiUrl.value,
      model: novelaiModel.value,
      ...(novelaiApiKey.value.trim() || novelaiApiKeyCleared.value ? { apiKey: novelaiApiKey.value.trim() } : {}),
    })
    manualHealth.value = result
    novelaiModels.value = result.models?.length
      ? result.models.map(model => ({ value: model, label: model }))
      : novelaiApiFormat.value === 'relay' ? [] : novelaiBuiltinModels
    if (result.connected) toastFn?.(result.modelSource === 'builtin' ? '鉴权成功，可选择内置绘图模型或手动输入' : `已获取 ${result.models?.length || 0} 个模型`, 'success')
    else toastFn?.(result.error || '获取模型列表失败', result.connected === null ? 'info' : 'error')
  } finally {
    novelaiModelsLoading.value = false
  }
}

function buildLlmPayload() {
  if (isMagpie.value) return { connectionType: 'magpie', thinkingMode: llmThinkingMode.value }
  const payload = { connectionType: llmConnectionType.value }
  if (llmConnectionType.value === 'vertexai') {
    payload.vertexRegion = vertexRegion.value.trim() || 'global'
    if (vertexServiceAccount.value.trim()) payload.vertexServiceAccount = vertexServiceAccount.value.trim()
  }
  // 只有用户手动输入过才提交 apiKey —— 否则浏览器自动填充的旧值会被当成"用户的输入"写回库
  if (llmConnectionType.value === 'openai' && llmApiKeyTouched.value && llmApiKey.value.trim()) payload.apiKey = llmApiKey.value.trim()
  if (llmBaseURL.value) payload.baseURL = llmBaseURL.value
  if (llmModel.value) payload.model = llmModel.value
  if (!llmMaxTokensValid.value) throw new Error('MAX_tokens 必须为正整数')
  payload.maxTokens = llmMaxTokens.value
  payload.thinkingMode = llmThinkingMode.value
  payload.headers = isCustomBaseURL.value && llmHeadersEnabled.value
    ? JSON.parse(llmHeadersText.value)
    : {}
  payload.extraBody = isCustomBaseURL.value && llmExtraBodyEnabled.value
    ? JSON.parse(llmExtraBodyText.value)
    : {}
  return payload
}

async function runLlmConnectionTest() {
  if (llmTesting.value) return
  if (!llmHeadersValid.value || !llmExtraBodyValid.value) {
    toastFn?.('请先修正 LLM 自定义请求头或请求体 JSON', 'warning')
    return
  }
  if (llmConnectionType.value === 'openai' && !llmBaseURL.value.trim()) {
    toastFn?.('请先填写 API 地址', 'warning')
    return
  }

  llmTesting.value = true
  try {
    const result = await testLlmConnection(buildLlmPayload(), editingLlmProfileId.value)
    const parts = ['LLM 连接成功']
    if (!isMagpie.value && result.model) parts.push(result.model)
    if (result.latencyMs != null) parts.push(`${result.latencyMs}ms`)
    toastFn?.(parts.join(' · '), 'success')
  } catch (err) {
    toastFn?.('LLM 连接失败: ' + (err.message || '未知错误'), 'error')
  } finally {
    llmTesting.value = false
  }
}

async function saveLlmConfig() {
  if (llmProfileBusy.value) return
  const id = editingLlmProfileId.value
  llmProfileBusy.value = true
  try {
    const payload = buildLlmPayload()
    if (!isMagpie.value) {
      payload.mergeMessages = isCustomBaseURL.value && features.mergeMessages
      if (id === activeLlmProfileId.value) {
        payload.serializeBackgroundLLM = isCustomBaseURL.value && features.serializeBackgroundLLM
        payload.backgroundConcurrency = isCustomBaseURL.value ? backgroundConcurrency.value : 3
      }
    }
    const result = await updateLlmConfig(payload, id)
    showLlmProfile(id, result)
    llmProfiles.value = llmProfiles.value.map(profile => profile.id === id
      ? { ...profile, connectionType: result.connectionType, model: result.model, baseURL: result.baseURL, hasApiKey: result.hasApiKey }
      : profile)
    llmSaved.value = true
    setTimeout(() => llmSaved.value = false, 2000)
  } catch (err) {
    toastFn?.(err.message || '保存 LLM 设置失败', 'error')
  } finally {
    llmProfileBusy.value = false
  }
}

function isPresetActive(p) {
  const f = activeFields.value
  return form.value[f.width] === p.width && form.value[f.height] === p.height
}

function applyPreset(p, mode = 'chat') {
  if (mode === 'moments') {
    form.value.momentsWidth = p.width; form.value.momentsHeight = p.height;
  } else if (mode === 'event') {
    form.value.eventWidth = p.width; form.value.eventHeight = p.height;
  } else {
    form.value.width = p.width; form.value.height = p.height;
  }
  dirty.value = true; saved.value = false;
}

async function saveFeature(key, val) {
  await updateFeatureFlag(key, val)
}

async function saveNarration(enabled) {
  const previous = settingsStore.privateChatNarration
  settingsStore.privateChatNarration = enabled
  savingNarration.value = true
  try {
    await saveFeature('privateChatNarration', enabled)
  } catch (err) {
    settingsStore.privateChatNarration = previous
    toastFn?.(err.message || '私聊三段式设置保存失败', 'error')
  } finally {
    savingNarration.value = false
  }
}


// 滑块松手时触发，持久化到后端并更新 features
async function saveProactiveFrequency() {
  const step = proactiveStep.value
  savingProactiveFreq.value = true
  try {
    const saved = await updateProactiveFreq(step.value, step.mode || 'interval')
    features.proactiveChatFreq = saved.proactiveChatFreq
    features.proactiveChatMode = saved.proactiveChatMode
    toastFn?.(step.value ? `主动聊天频率已设为「${step.label}」` : '已暂停主动聊天', 'success')
  } catch (error) {
    proactiveStepIndex.value = savedProactiveStep()
    toastFn?.(`主动聊天频率保存失败：${error.message}`, 'error')
  } finally {
    savingProactiveFreq.value = false
  }
}

async function onEventFreqChange() {
  const v = eventFreqSlider.value
  features.eventFreq = v
  try { await updateEventFreq(v) } catch { /* 非关键 */ }
}

async function onMomentFreqChange() {
  const step = MOMENT_FREQ_STEPS[momentFreqStepIdx.value]
  if (!step) return
  const v = step.value
  features.momentFreq = v
  features.momentFreqMode = step.mode || 'interval'
  try {
    await updateMomentFreq(v, features.momentFreqMode)
    toastFn?.(v <= 0 ? '已关闭自动发帖' : `朋友圈频率已设为「${step.label}」`, 'success')
  } catch (err) {
    toastFn?.('保存失败: ' + (err?.message || '未知错误'), 'error')
  }
}

// ── 防打扰模式 ──

async function onDisturbModeToggle() {
  try {
    await updateDisturbMode(disturbMode.value)
    features.disturbMode = disturbMode.value
  } catch { /* 非关键 */ }
}

function openDisturbDialog() {
  // 复制当前已保存的设置到弹窗副本
  disturbDialog.startTime = disturbStartTime.value
  disturbDialog.endTime = disturbEndTime.value
  disturbDialog.characterIds = [...disturbCharacterIds.value]
  disturbDialog.hideWorld = disturbHideWorld.value
  disturbDialog.skipWeekends = disturbSkipWeekends.value
  disturbDialog.show = true
  // 按需加载角色列表
  if (allCharacters.value.length === 0) {
    loadAllCharacters()
  }
}

function cancelDisturbDialog() {
  disturbDialog.show = false
}

async function confirmDisturbDialog() {
  try {
    await updateDisturbSettings({
      startTime: disturbDialog.startTime,
      endTime: disturbDialog.endTime,
      characterIds: [...disturbDialog.characterIds],
      hideWorld: disturbDialog.hideWorld,
      skipWeekends: disturbDialog.skipWeekends,
    })
    // 同步到外层状态
    disturbStartTime.value = disturbDialog.startTime
    disturbEndTime.value = disturbDialog.endTime
    disturbCharacterIds.value = [...disturbDialog.characterIds]
    disturbHideWorld.value = disturbDialog.hideWorld
    disturbSkipWeekends.value = disturbDialog.skipWeekends
    disturbDialog.show = false
  } catch (err) {
    console.error('[disturb] save failed:', err)
  }
}

function toggleDisturbDialogChar(id) {
  const idx = disturbDialog.characterIds.indexOf(id)
  if (idx >= 0) {
    disturbDialog.characterIds.splice(idx, 1)
  } else {
    disturbDialog.characterIds.push(id)
  }
}

// ── 天气城市设置 ──

function openWeatherCityDialog() {
  weatherCityDialog.city = weatherCity.value
  weatherCityDialog.show = true
}

async function confirmWeatherCity() {
  try {
    await updateWeatherCity(weatherCityDialog.city || '')
    weatherCity.value = weatherCityDialog.city
    settingsStore.setWeatherCity(weatherCity.value)
    weatherCityDialog.show = false
  } catch (err) {
    console.error('[weather] save city failed:', err)
  }
}

async function loadAllCharacters() {
  try {
    const data = await listCharacters()
    allCharacters.value = data.characters || []
  } catch { /* 非关键 */ }
}

// ── 测试画风 ──
const testMode = ref('chat')
const testModes = [
  { value: 'chat', label: '对话参数' },
  { value: 'moments', label: '朋友圈参数' },
  { value: 'event', label: '奇遇参数' },
]
const styleTesting = ref(false)
const styleStage = ref('prompt')
const generatedPromptPrepared = ref(true)
const styleError = ref('')
const styleImages = ref([])
const styleResultPrompt = ref('')
const styleResultParams = ref(null)
const styleElapsed = ref(null)  // ms
const styleTiming = ref(null)  // { comfyui_ms, download_ms, overhead_ms }
const freeSceneDesc = ref('')  // 自由画面描述（LLM 完善提示词）
const generatedPrompt = ref('')  // RAG 召回合并后的最终 prompt 展示
const promptRevealed = ref(false)  // 点击自由描述框后保持提示词区域展开
const promptEditing = ref(false)  // prompt 展示框的点击编辑态
const promptEditRef = ref(null)

// 切换参数组后重新使用对应的默认提示词，避免沿用上一组的编辑结果。
watch(testMode, () => {
  generatedPrompt.value = ''
  generatedPromptPrepared.value = true
  promptEditing.value = false
})

function submitOnEnter(event, action) {
  if (event.isComposing || event.keyCode === 229) return
  event.preventDefault()
  action()
}

// 点击 prompt 框进入编辑：光标定位到末尾
async function startPromptEdit() {
  if (styleTesting.value) return
  promptEditing.value = true
  await nextTick()
  promptEditRef.value?.focusToEnd()
}
// 画面描述框：收起态单行省略展示 ↔ 聚焦展开编辑
const sceneDescFocused = ref(false)
const sceneDescRef = ref(null)

// 点击收起态的省略展示 → 展开编辑，光标到末尾
function focusSceneDesc() {
  sceneDescRef.value?.focusToEnd()
}
function onSceneDescFocus() {
  sceneDescFocused.value = true
  promptRevealed.value = true
}

// 失焦后组件自动回到单行
function onSceneDescBlur() {
  sceneDescFocused.value = false
}

const hireTesting = ref(false)
const hiresError = ref('')
const hiresCompare = ref(null)

// ── 工作流 ──
const BASE_WORKFLOW_MODE_OPTIONS = [
  { value: 'turbo', label: 'turbo', desc: '只用 Anima_turbo 模型，<span class="wf-mo-highlight">速度提升300%+</span>，但代价是构图能力下降，画师串影响略微下降' },
  { value: 'base', label: 'base', desc: '只用 Anima_base 模型，泛用性最强的基底模型，构图能力强，画师串遵循强，速度较慢' },
  { value: 'hybrid', label: 'base+turbo', desc: 'turbo + base，切换时需要加载模型导致首图较慢' },
]
// 自定义工作流卡片：始终作为最后一个模式选项出现，选中后遍历 workflow 目录
const CUSTOM_WORKFLOW_MODE_OPTION = {
  value: 'custom',
  label: '自定义',
  desc: '使用你自己放在 workflow 目录下的工作流',
}
// 「自定义」模式下生图时，按节点标题注入的内容（对应 imageSkill.js 的 NODE_TITLES 注入逻辑）
// type 取内置工作流实测的节点类名：负面=CLIPTextEncode，宽/长=PrimitiveInt，其余=PrimitiveString
const workflowInjectRows = [
  { node: '画面描述', type: 'PrimitiveString', desc: '替换为本次生成的画面描述（优先替换标题节点里含「请输入画面描述」占位符的输入）' },
  { node: '画师串', type: 'PrimitiveString', desc: '当前画师串（角色 / 场景 / 全局设置）' },
  { node: '图片的宽', type: 'PrimitiveInt', desc: '目标图片宽度' },
  { node: '图片的长', type: 'PrimitiveInt', desc: '目标图片高度' },
  { node: '质量提示词', type: 'PrimitiveString', desc: '质量提示词；留空时保留工作流里自带的默认值' },
  { node: '负面提示词', type: 'CLIPTextEncode', desc: '负面提示词；留空时保留默认值，缺少该标题时自动写入 KSampler 负面输入来源的文本节点' },
  { node: 'lora触发词', type: 'PrimitiveString', desc: '所有已启用 LoRA 的触发词拼接' },
]
// 放大细化工作流由 HiresFix 单独管理，不作为生图工作流选项
const NON_GENERATION_WORKFLOWS = ['放大细化工作流.json', '放大细化工作流-进阶.json']

const sceneOptions = [
  { key: 'chat', label: '私聊' },
  { key: 'group', label: '群聊' },
  { key: 'moments', label: '朋友圈' },
  { key: 'events', label: '奇遇' },
  { key: 'schedule', label: '日程' },
  { key: 'mailbox', label: '信箱' },
]

const workflowMode = ref('turbo')
const workflowScene = ref({ chat: 'turbo', group: 'base', moments: 'base', events: 'base', schedule: 'base', mailbox: 'base' })
const workflowCustomTemplate = ref('')
const customWorkflowList = ref([])
const customWorkflowLoading = ref(false)
const wfResetting = ref(false)
const wfSaving = ref(false)
const showWfModeDialog = ref(false)
const showWfResetDialog = ref(false)

const workflowModeOptions = computed(() => [...BASE_WORKFLOW_MODE_OPTIONS, CUSTOM_WORKFLOW_MODE_OPTION])
const currentWorkflowModeLabel = computed(() => {
  if (workflowMode.value === 'hybrid') return 'Hybrid'
  return workflowModeOptions.value.find(mode => mode.value === workflowMode.value)?.label ?? workflowMode.value
})
const customWorkflowOptions = computed(() =>
  customWorkflowList.value.map(w => ({ value: w.filename, label: w.label }))
)

// 弹窗草稿状态
const wfModeDraft = ref('turbo')
const wfSceneDraft = ref({ chat: 'turbo', group: 'base', moments: 'base', events: 'base', schedule: 'base', mailbox: 'base' })
const wfCustomDraft = ref('')

async function fetchCustomWorkflows() {
  customWorkflowLoading.value = true
  try {
    const data = await getWorkflows()
    customWorkflowList.value = (data.workflows || [])
      .filter(w => !NON_GENERATION_WORKFLOWS.includes(w.filename) && !w.filename.startsWith('放大细化工作流'))
  } catch {
    customWorkflowList.value = []
  } finally {
    customWorkflowLoading.value = false
  }
}

function openWfModeDialog() {
  wfModeDraft.value = workflowMode.value
  wfSceneDraft.value = { ...workflowScene.value }
  wfCustomDraft.value = workflowCustomTemplate.value
  showWfModeDialog.value = true
  // 每次打开都重新拉取，workflow 目录新增文件后无需刷新页面
  fetchCustomWorkflows()
}

async function saveWfModeDialog() {
  if (wfModeDraft.value === 'custom' && !wfCustomDraft.value) {
    toastFn?.('请先选择一个自定义工作流', 'warning')
    return
  }
  wfSaving.value = true
  try {
    const modeChanged = wfModeDraft.value !== workflowMode.value
    const sceneChanged = JSON.stringify(wfSceneDraft.value) !== JSON.stringify(workflowScene.value)
    const customChanged = wfCustomDraft.value !== workflowCustomTemplate.value

    if (modeChanged || customChanged) await updateWorkflowMode(wfModeDraft.value, wfCustomDraft.value)
    if (sceneChanged || modeChanged) await updateWorkflowScene({ ...wfSceneDraft.value })

    workflowMode.value = wfModeDraft.value
    workflowScene.value = { ...wfSceneDraft.value }
    workflowCustomTemplate.value = wfCustomDraft.value
    showWfModeDialog.value = false
  } catch {} finally { wfSaving.value = false }
}

async function resetWorkflow() {
  if (wfResetting.value) return
  wfResetting.value = true
  try {
    await restoreWorkflow()
    showWfResetDialog.value = false
    toastFn?.('工作流已重置', 'success')
  } catch (err) {
    toastFn?.(err.message || '重置工作流失败', 'error')
  } finally {
    wfResetting.value = false
  }
}

// Lightbox
const lightboxVisible = ref(false)
const lightboxIndex = ref(0)
const lightboxImgs = computed(() => styleImages.value.map(i => i.base64))

function openLightbox(index) {
  lightboxIndex.value = index
  lightboxVisible.value = true
}

function formatElapsed(ms) {
  if (ms < 1000) return `${ms}ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
  const min = Math.floor(ms / 60000)
  const sec = ((ms % 60000) / 1000).toFixed(0)
  return `${min}min ${sec}s`
}

async function executeStyleTest({ prompt = '', sceneDesc = '', reuseSceneLoras = false, alreadyPrepared = false, resultParams } = {}) {
  styleTesting.value = true
  styleStage.value = sceneDesc ? 'prompt' : alreadyPrepared ? 'generating' : 'preparing'
  styleError.value = ''
  styleImages.value = []
  styleResultPrompt.value = ''
  styleElapsed.value = null
  styleTiming.value = null
  promptEditing.value = false

  try {
    const isMoments = testMode.value === 'moments'
    const isEvent = testMode.value === 'event'
    const params = resultParams || {
      artist: isMoments ? form.value.momentsArtist : isEvent ? form.value.eventArtist : form.value.artist,
      width: isMoments ? form.value.momentsWidth : isEvent ? form.value.eventWidth : form.value.width,
      height: isMoments ? form.value.momentsHeight : isEvent ? form.value.eventHeight : form.value.height,
      mode: testMode.value,
    }
    const result = await testStyle({
      ...params,
      prompt,
      sceneDesc,
      reuseSceneLoras,
      alreadyPrepared,
    }, {
      onPrompt: ({ generatedPrompt: prompt, stage }) => {
        generatedPrompt.value = prompt
        generatedPromptPrepared.value = stage === 'generating'
        styleStage.value = stage
      },
    })
    if (result.generatedPrompt) {
      generatedPrompt.value = result.generatedPrompt
      if (result.success) generatedPromptPrepared.value = true
    }
    if (result.elapsed != null) styleElapsed.value = result.elapsed
    if (result.timing) styleTiming.value = result.timing
    if (result.success && result.images?.length > 0) {
      styleImages.value = result.images
      styleResultPrompt.value = result.generatedPrompt || prompt
      styleResultParams.value = params
    } else {
      styleError.value = result.error || `生成失败，请检查${imageProvider.value === 'novelai' ? ' NovelAI' : ' ComfyUI'} 连接`
    }
  } catch (err) {
    styleError.value = '请求失败: ' + (err.message || '网络错误')
  } finally {
    styleTesting.value = false
  }
}

function rerunStylePreview(prompt) {
  return executeStyleTest({ prompt, alreadyPrepared: true, reuseSceneLoras: true, resultParams: styleResultParams.value })
}

function runStyleTest() {
  if (styleTesting.value) return
  // 中间的最终提示词优先；与编辑框回车共用入口，不依赖上方自由描述是否为空。
  if (generatedPrompt.value.trim()) {
    return runGeneratedPromptTest()
  }
  generatedPrompt.value = ''
  return executeStyleTest({ prompt: testPrompts.value[testMode.value] || '' })
}

// 自由画面描述 → 后端分层 LLM 链路完善提示词后生图
function runFreeSceneTest() {
  const desc = freeSceneDesc.value.trim()
  if (!desc || styleTesting.value) return
  generatedPrompt.value = ''
  return executeStyleTest({ sceneDesc: desc })
}

// 最终 prompt 已包含 RAG 合并结果；按钮或回车重生成时跳过重复合并
function runGeneratedPromptTest() {
  const prompt = generatedPrompt.value.trim()
  if (!prompt || styleTesting.value) return
  return executeStyleTest({
    prompt,
    reuseSceneLoras: Boolean(freeSceneDesc.value.trim()),
    alreadyPrepared: generatedPromptPrepared.value,
  })
}

async function runHiresTest() {
  hireTesting.value = true
  hiresError.value = ''
  hiresCompare.value = null
  try {
    const result = await testHires()
    if (result.success && result.original && result.refined) {
      hiresCompare.value = { original: result.original, refined: result.refined, elapsed: result.elapsed }
    } else {
      hiresError.value = result.error || '测试细化失败，请检查 ComfyUI 连接'
    }
  } catch (err) {
    hiresError.value = '请求失败: ' + (err.message || '网络错误')
  } finally {
    hireTesting.value = false
  }
}

// ── 测试提示词编辑器 ──
const TEST_PROMPTS_KEY = 'test-style-prompts'
const DEFAULT_TEST_PROMPTS = {
  chat: `Hatsune Miku (VOCALOID), 1girl, close-up shot, teal twin-tailed hair, blue eyes, black school uniform with tie, holding a fork, looking happily at a matcha mille crepe cake on a white plate, matcha latte with musical note latte art beside it, soft natural lighting, shallow depth of field, cafe background with wooden tables, warm and cozy atmosphere, 1girl, teal-haired Hatsune Miku smiling while eating matcha cake`,
  moments: `2girls, Kiana Kaslana(honkai impact 3rd), white hair in twin braids, blue eyes, wearing a casual outfit, sitting at a cozy café table with a giant strawberry cake in front of her, laughing joyfully. Raiden Mei(honkai impact 3rd) is sitting across from her, smiling softly, two pudding cups on the table. Warm afternoon sunlight streaming through the window, soft bokeh, cute and heartwarming atmosphere, anime style, high quality illustration.`,
  event: `Yae Miko (Genshin Impact), long pink hair in a high ponytail, M-shaped bangs, purple fox-like eyes with a sly expression, wearing a red and white shrine maiden outfit with exposed side breast, lying on a futon in the Grand Narukami Shrine's private sleeping quarters. She is half-asleep, one hand loosely holding a closed light novel on her chest, the other tucked under her cheek. Her posture is relaxed, legs slightly bent, bare feet peeking out from under the thin silk blanket. Around her, soft lantern light casts warm shadows on tatami mats, a half-eaten plate of fried tofu sits on a low wooden tray nearby, and a faint smile plays on her lips as she drifts into peaceful slumber. Camera angle: slightly elevated, looking down from a 45-degree angle, capturing her serene yet mischievous aura in the dim, cozy chamber.`,
}

function loadTestPrompts() {
  try {
    const raw = localStorage.getItem(TEST_PROMPTS_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { ...DEFAULT_TEST_PROMPTS }
}

const testPrompts = ref(loadTestPrompts())
const showPromptEditor = ref(false)

function openPromptEditor() {
  showPromptEditor.value = true
}

function saveTestPrompts() {
  localStorage.setItem(TEST_PROMPTS_KEY, JSON.stringify(testPrompts.value))
  showPromptEditor.value = false
}

function resetTestPrompts() {
  testPrompts.value = { ...DEFAULT_TEST_PROMPTS }
}

</script>

<style scoped>
.settings-view { padding: 32px; overflow-y: auto; overflow-x: hidden; height: 100vh; height: 100dvh; flex: 1; min-width: 0; width: 100%; container-type: inline-size; }
.page-header {
  margin-bottom: 28px;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
  /* will-change 让标题栏自成层叠上下文，「有更新噢」弹层的 z-index 被封在里面，
     默认（auto）会被下面的 .card 整块盖住 —— 给标题栏正层级，弹层才盖得住卡片 */
  position: relative;
  z-index: 20;
}
.page-header.header-hidden { transform: translateY(-200%); margin-bottom: 0; }
.page-header h2 { font-size: 24px; color: var(--text-bright); font-weight: 700; }
.is-clickable { cursor: pointer; }
.header-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 4px; }
.hint { font-size: 13px; color: var(--text-secondary); }

/* 双列用 minmax(0,1fr)：格子默认 min-width:auto，生成图（最大 480px）会把列撑到
   内容宽度之外，设置页横向溢出、滚动后左列被顶出可视区（平板上「左侧被遮盖」的根因） */
.settings-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }
.memory-settings-card { gap: 0; }
.maibot-settings-card .memory-settings-entry { margin-top: 14px; }
.memory-settings-header h3 { margin-bottom: 4px; }
.memory-settings-header p {
  max-width: 560px;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.6;
}
.memory-settings-copy { flex: 1; min-width: 0; }
.memory-settings-row { margin-top: 6px; }
.memory-settings-health { display: block; margin-top: 12px; }
/* 入口卡片上直接列出"可配置项"，避免用户以为记忆只有开 / 关 */
.memory-entry-tags { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 5px; }
.memory-entry-tag {
  font-size: 11px;
  color: var(--text-secondary);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 18%, transparent);
  border-radius: 999px;
  padding: 1px 8px;
  line-height: 1.7;
}
.memory-settings-entry {
  width: 100%; min-height: 68px; margin-top: auto; padding: 12px 14px;
  display: flex; align-items: center; gap: 12px;
  color: var(--text-primary); text-align: left;
  background: color-mix(in srgb, var(--accent) 7%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 18%, transparent);
  border-radius: 12px;
  cursor: pointer;
  user-select: none;
  touch-action: manipulation;
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s var(--ease-out);
}
.memory-settings-entry:hover {
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  border-color: color-mix(in srgb, var(--accent) 40%, transparent);
  box-shadow: var(--shadow-sm), var(--shadow-hard-sm);
  transform: translateY(-2px);
}
.memory-settings-entry:active { background: rgba(var(--accent-rgb), 0.16); }
.memory-settings-entry:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}
.memory-entry-icon {
  width: 40px; height: 40px; flex: 0 0 40px;
  display: inline-flex; align-items: center; justify-content: center;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 13%, transparent);
  border: 1.5px solid color-mix(in srgb, var(--accent) 20%, transparent);
  border-radius: 12px;
}
.memory-entry-icon svg,
.memory-entry-arrow svg {
  width: 20px; height: 20px;
  fill: none; stroke: currentColor; stroke-width: 1.8;
  stroke-linecap: round; stroke-linejoin: round;
}
.memory-entry-copy { min-width: 0; display: flex; flex: 1; flex-direction: column; gap: 2px; }
.memory-entry-title { color: var(--text-bright); font-size: 14px; font-weight: 600; line-height: 1.4; }
.memory-entry-desc { color: var(--text-secondary); font-size: 12px; line-height: 1.4; }
.memory-entry-arrow {
  width: 32px; height: 40px; flex: 0 0 32px;
  display: inline-flex; align-items: center; justify-content: flex-end;
  color: var(--text-secondary);
  transition: color 0.2s ease, transform 0.2s ease;
}
.memory-settings-entry:hover .memory-entry-arrow { color: var(--accent); transform: translateX(2px); }

/* ── 保存为 Primary，工作流操作为 Secondary ── */
.comfy-params-card .sa { gap: 10px; }
.wf-action-btn {
  display: inline-flex; align-items: center; gap: 6px;
  height: 34px; padding: 0 14px; font-size: 12px; font-weight: 500;
  white-space: nowrap;
}
.float-badge {
  font-size: 10px; padding: 2px 8px; border-radius: 10px;
  background: rgba(var(--accent-rgb), 0.10); color: var(--accent); margin-left: 4px;
  white-space: nowrap;
}
.float-badge.active { background: rgba(var(--accent-rgb), 0.14); color: var(--accent); }

/* ── 卡片：视觉样式走全局 .card，这里只保留布局 ── */
.card {
  padding: 24px;
  display: flex;
  flex-direction: column;
}
.card-full { grid-column: 1 / -1; margin-top: 16px; }
.card h3 { font-size: 15px; color: var(--text-bright); margin-bottom: 12px; font-weight: 600; }
.fl { font-size: 13px; font-weight: 600; color: var(--text-bright); display: block; margin-bottom: 2px; }
.fd { font-size: 12px; color: var(--text-secondary); margin-bottom: 8px; }
.fi { margin-bottom: 14px; }
.prompt-editor-field { margin-bottom: 16px; }
.prompt-textarea { min-height: 100px; margin-bottom: 0; }
/* ── 画师串参数卡：轻量 Tab + 紧凑表单节奏 ── */
.comfy-params-card { padding: 22px; }
.comfy-params-card h3 { margin-bottom: 18px; }
.comfy-params-card .fd { margin-bottom: 14px; line-height: 1.55; }
.comfy-params-card .fr { margin-bottom: 18px; }
.comfy-params-card .fpresets { margin: 0 0 24px; }

.comfy-form-stage {
  overflow: hidden;
  position: relative;
}
.comfy-tab-enter-active, .comfy-tab-leave-active {
  transition: opacity var(--dur-interaction) var(--ease-standard);
}
.comfy-tab-leave-active { pointer-events: none; }
.comfy-tab-enter-from, .comfy-tab-leave-to { opacity: 0; }

.gen-error { margin-top: 6px; font-size: 12px; color: var(--danger, #ff4d4f); }
.fr { display: flex; gap: 12px; }
.fh { flex: 1; min-width: 0; }
.fr .fl {
  display: block; margin-bottom: 6px;
  font-size: 14px; font-weight: 600; color: var(--text-bright);
}
.fpresets { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.fpresets-head {
  display: flex; align-items: baseline; flex-wrap: wrap;
  gap: 2px 10px; margin-bottom: 6px;
}
.resolution-title {
  font-size: 14px; font-weight: 600; color: var(--text-bright);
}
.resolution-hint {
  font-size: 12px; color: var(--text-secondary);
}
.comfy-advanced { margin-bottom: 16px; border-bottom: 1px solid var(--glass-border); }
.comfy-advanced-body { display: grid; gap: 12px; }
.comfy-advanced-row {
  display: grid; grid-template-columns: minmax(0, max-content) minmax(0, 1fr) auto;
  align-items: center; gap: 10px;
}
.comfy-advanced-row:last-child { margin-bottom: 12px; }
.comfy-advanced-label { font-size: var(--fs-sm); font-weight: 600; color: var(--text-bright); }
.comfy-advanced-summary {
  justify-self: end; min-width: 0; max-width: 100%; text-align: right;
  font-size: var(--fs-xs); color: var(--text-secondary);
}
.comfy-advanced-summary.is-prompt {
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.pl { font-size: 12px; color: var(--text-secondary); margin-right: 2px; }
.pbtn {
  display: inline-flex; align-items: center; height: 30px; padding: 0 12px;
  font-size: 12px;
}
.cb { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-secondary); margin: -6px 0 12px; cursor: pointer; user-select: none; }
.cb input { width: 14px; height: 14px; cursor: pointer; }

/* ── 外部链接高亮 ── */
.ext-link {
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 2px;
  font-weight: 500;
  transition: color 0.15s;
}
.ext-link:hover { color: var(--accent-hover); }

/* ── 画师串收藏夹：输入框一体 + 轻量文字标签 ── */
.fav-input-row {
  display: flex; align-items: center; gap: 2px;
  padding: 0 4px 0 12px; margin-block: 8px;
  background: var(--bg-secondary); border: 1px solid var(--border); border-radius: 12px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.fav-input-row:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(var(--accent-rgb), 0.10);
}
.fav-input {
  flex: 1; min-width: 0; height: 38px; padding: 0; margin: 0;
  font-size: 13px; background: transparent; border: none; box-shadow: none;
}
.fav-input:focus { box-shadow: none; }
.fav-star-btn { width: 34px; height: 34px; flex-shrink: 0; }
.fav-star-filled { color: var(--fun-gold); }
.fav-section-title {
  font-size: 12px; color: var(--text-secondary); margin-bottom: 6px;
}
.fav-collection {
  --fav-chip-height: 28px;
  display: flex; align-items: flex-start; gap: 6px; margin-bottom: 16px;
}
.fav-viewport {
  display: grid; flex: 1; min-width: 0;
  grid-template-rows: minmax(calc(var(--fav-chip-height) + 4px), 0fr);
  transition: grid-template-rows var(--dur-interaction) var(--ease-standard);
}
.fav-viewport.is-expanded { grid-template-rows: minmax(calc(var(--fav-chip-height) + 4px), 1fr); }
.fav-chips {
  position: relative;
  display: flex; flex-wrap: wrap; align-content: start; gap: 6px;
  min-height: 0; overflow: clip; padding: 2px;
}
.fav-chip-item {
  position: relative; display: flex; max-width: 100%;
  height: var(--fav-chip-height);
}
.fav-chip { max-width: 100%; }
.fav-chip-label {
  margin-inline-end: 12px;
  overflow: hidden; text-overflow: ellipsis;
}
.fav-chip-remove { position: absolute; inset-block: 0; inset-inline-end: 4px; width: 20px; }
.fav-more { flex: none; height: calc(var(--fav-chip-height) + 4px); }

.sa { display: flex; align-items: center; gap: 12px; margin-top: auto; }
.sa-spacer { flex: 1; }
.smsg { color: var(--success); font-size: 13px; }

.toggle-row { display: flex; gap: 14px; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid var(--glass-border); }
.toggle-row:last-child { border-bottom: none; }
.tl { font-size: 14px; font-weight: 500; color: var(--text-bright); }
/* 测试版小标签：珊瑚描边弱强调 */

.td { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }

.freq-hint-enter-active, .freq-hint-leave-active { transition: opacity .3s ease; }
.freq-hint-enter-from, .freq-hint-leave-to { opacity: 0; }
.freq-control {
  display: flex; align-items: center; gap: 10px; flex-shrink: 0;
}
.freq-control input[type="range"] {
  border: none;
  width: 100px; accent-color: var(--accent);
  -webkit-appearance: none; appearance: none;
  background: transparent;
}
.freq-control input[type="range"]::-webkit-slider-runnable-track {
  height: 4px; border-radius: 2px; background: #ffffff;box-shadow: 0 0 2px 1px lightcoral;
}
.freq-control input[type="range"]::-moz-range-track {
  height: 4px; border-radius: 2px; background: #fff;
}
.freq-control input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--accent); margin-top: -6px; cursor: pointer;
}
.freq-control input[type="range"]::-moz-range-thumb {
  width: 16px; height: 16px; border-radius: 50%;
  background: var(--accent); border: none; cursor: pointer;
}
.freq-val {
  font-size: 14px; font-weight: 600; color: var(--accent);
  /* 固定宽度 + 右对齐：这几行是 space-between 布局、值区靠右，
     宽度不一致会把滑块往左挤（「5 分钟」比「1.0」宽就错位了）。
     统一宽度后所有滑块左右边缘才能对齐。56px 容得下最宽的「30 分钟」。 */
  min-width: 56px; text-align: right; white-space: nowrap;
}

/* ── 防打扰模式 ── */
.disturb-setup-btn {
  width: 30px; height: 30px; border-radius: 50%;
  background: transparent; color: var(--text-secondary);
  border: 1px solid transparent;
  cursor: pointer; transition: all 0.2s ease;
  display: flex; align-items: center; justify-content: center;
  margin-right: 6px; flex-shrink: 0;
  font-size: 17px; line-height: 1;
}
.disturb-setup-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
  transform: rotate(60deg);
}

/* ── 防打扰内容（窗体由 LinsheModal 提供） ── */
.form-dialog-desc { font-size: 13px; color: var(--text-secondary); margin-bottom: 12px; }
.disturb-dialog-section { margin-bottom: 18px; flex-shrink: 0; }
.disturb-dialog-section.disturb-char-scroll {
  flex: 1; min-height: 0;
  display: flex; flex-direction: column;
  margin-bottom: 0;
}
.disturb-dialog-label {
  font-size: 14px; font-weight: 600; color: var(--text-bright);
}
.disturb-dialog-hint {
  font-size: 12px; color: var(--text-secondary); margin: 4px 0 10px;
}
.disturb-time-row {
  display: flex; align-items: center; gap: 10px;
}
.disturb-time-input {
  font-size: 14px;
  width: 130px;
}
.disturb-time-sep { color: var(--text-secondary); }
.disturb-no-chars {
  font-size: 13px; color: var(--text-secondary); margin: 8px 0;
}
.disturb-char-grid {
  display: flex; flex-wrap: wrap; gap: 10px;
  overflow-y: auto; flex: 1; min-height: 0;
  align-content: flex-start;
}
.disturb-char-chip {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
  padding: 10px 12px; border-radius: 12px;
  border: 2px solid transparent;
  background: var(--bg-tertiary);
  cursor: pointer;
  transition: all 0.15s ease;
  user-select: none;
  min-width: 70px;
}
.disturb-char-chip:hover {
  border-color: var(--border);
  background: var(--bg-hover);
}
.disturb-char-chip.selected {
  border-color: var(--accent);
  background: rgba(var(--accent-rgb), 0.08);
}
.disturb-char-avatar {
  width: 42px; height: 42px; border-radius: 50%;
  background-size: cover; background-position: center;
  border: 2px solid transparent;
  transition: border-color 0.15s;
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 13px; font-weight: 700;
  user-select: none;
}
.disturb-char-chip.selected .disturb-char-avatar {
  border-color: var(--accent);
}
.disturb-char-name {
  font-size: 12px; color: var(--text-secondary); text-align: center;
  max-width: 70px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.disturb-char-chip.selected .disturb-char-name {
  color: var(--accent); font-weight: 500;
}
.disturb-dialog-toggles {
  padding-top: 10px; border-top: 1px solid var(--border);
  flex-shrink: 0;
}
.disturb-option-row {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 0;
  cursor: pointer; user-select: none;
  flex-wrap: wrap;
}
.disturb-option-label {
  font-size: 13px; font-weight: 500; color: var(--text-bright);
}
.disturb-option-hint {
  flex: 1; min-width: 140px; font-size: 12px; color: var(--text-secondary);
}
.sr { display: flex; align-items: center; gap: 8px; margin: 8px 0; font-size: 13px; }
.image-connection-card { gap: 8px; }
.novelai-relay-entry-row { justify-content: flex-end; }
.image-provider-tabs { margin-bottom: 4px; }
.image-connection-fields { min-width: 0; }
.image-connection-fields .fd { margin-bottom: 8px; line-height: 1.5; }
.novelai-model-row { display: flex; align-items: center; gap: 8px; min-width: 0; margin-bottom: 14px; }
.novelai-model-select { flex: 1; min-width: 0; }
.novelai-api-mode-row { display: flex; align-items: center; gap: 12px; min-width: 0; margin: 8px 0; }
.novelai-api-url { flex: 1; min-width: 0; }
.novelai-proxy-heading { display: flex; align-items: center; margin: 4px 0 10px; }
.novelai-hint-enter-active, .novelai-hint-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.novelai-hint-enter-from, .novelai-hint-leave-to { opacity: 0; }
.novelai-model-hint { overflow-wrap: anywhere; }
.image-connection-card .sr { flex-wrap: wrap; }
.novelai-model-hint { margin: 4px 0 10px; color: var(--text-secondary); font-size: var(--fs-xs); line-height: 1.5; }
.novelai-resolution-field { min-width: 0; margin: 10px 0; }
.novelai-steps-field { min-width: 0; margin: 10px 0; }
.novelai-param-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 12px 0; }
.novelai-param-field { min-width: 0; }
.novelai-slider-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.novelai-slider-heading > span { min-width: 32px; color: var(--text-secondary); font-size: 13px; font-variant-numeric: tabular-nums; text-align: right; }
.novelai-setting-label { display: block; margin: 0 0 6px; color: var(--text-secondary); font-size: 12px; }
.novelai-dimensions-row { margin-bottom: 8px; }
.novelai-resolution-presets { margin-bottom: 8px; }
.conn-switch-row {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  margin: 8px 0; color: var(--text-secondary); font-size: 12px; line-height: 1.45;
}
.conn-key-hint {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  margin: -2px 0 4px; color: var(--text-secondary); font-size: 11px; line-height: 1.45;
}
.conn-health-hint { color: var(--text-secondary); font-size: 11px; }
.sd { width: 9px; height: 9px; border-radius: 50%; }
.sd.on { background: var(--success); }
.sd.off { background: var(--danger); }

.sp-btn-small { padding:6px 14px; font-size:12px; margin-right:6px; }

/* ── 每日免费鸡蛋（LLM 卡片右上角按钮） ── */
.llm-card-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 12px; flex-wrap: wrap; }
.llm-card-header h3 { margin-bottom: 0; }
.free-egg-btn {
  display: inline-flex;
  align-items: center;
  padding: 5px 13px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 999px;
  border: 2px solid rgba(250, 204, 21, 0.45);
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  user-select: none;
  transition: all 0.15s;
  flex-shrink: 0;
  white-space: nowrap;
  position: relative;
}
.free-egg-btn:hover:not(.is-disabled) { border-color: #facc15; background: rgba(250, 204, 21, 0.08); color: #facc15; }
.free-egg-btn.active { border-color: #facc15; background: rgba(250, 204, 21, 0.16); color: #facc15; }
.free-egg-btn.is-disabled { opacity: 0.6; cursor: wait; }
.free-egg-label { position: relative; z-index: 3; }

/* ── 推荐中转站入口与弹窗 ── */
.relay-intro-btn {
  padding: 0; border: none; background: none;
  font-size: 12px; font-weight: 500; color: var(--accent);
  text-decoration: underline; text-underline-offset: 2px; cursor: pointer;
  user-select: none;
  white-space: nowrap;
  transition: color 0.15s;
}
.relay-intro-btn:hover { color: var(--accent-hover); }
.relay-intro-footer { margin-left: auto; }
.relay-modal-tip { font-size: 12px; color: var(--text-secondary); margin: 0 0 12px; }
.relay-station {
  border: 1px solid var(--border); border-radius: 12px; padding: 14px; margin-bottom: 12px;
  background: var(--bg-secondary);
}
.relay-station-head {
  display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 6px;
}
.relay-station-name { font-size: 14px; font-weight: 600; color: var(--text-bright); }
.relay-quick-btn {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 6px 12px;
  font-size: 12px; font-weight: 600; white-space: nowrap;
}
.relay-quick-icon { flex-shrink: 0; }
.relay-station-desc {
  font-size: 12px; color: var(--text-secondary); line-height: 1.5; margin: 0 0 10px;
}
.llm-relay-desc { max-inline-size: 600px; overflow-wrap: anywhere; }
.relay-station-line {
  font-size: 12px; color: var(--text-secondary); margin: 4px 0; line-height: 1.6;
  overflow-wrap: anywhere;
}
.relay-station-link { overflow-wrap: anywhere; }
.relay-sponsor-note {
  margin: 4px 0 0; text-align: right; font-size: 11px;
  color: var(--text-muted, #b3aca4); opacity: 0.55;
}
.relay-sponsor-note strong { font-weight: 600; color: var(--text-muted, #b3aca4); }
@media (max-width: 640px) {
  .relay-station-head { align-items: flex-start; }

}

/* LLM API 面板切换：退出淡出上收，进入弹性下压 */
.egg-page-leave-active { transition: opacity 0.16s ease, transform 0.18s ease; }
.egg-page-enter-active { transition: opacity 0.22s ease, transform 0.38s cubic-bezier(0.2, 0.9, 0.3, 1.25); }
.egg-page-leave-to { opacity: 0; transform: translateY(-8px) scale(0.995); }
.egg-page-enter-from { opacity: 0; transform: translateY(14px) scale(0.98); }
.egg-splash {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  z-index: 2;
  pointer-events: none;
}
.egg-drop {
  position: absolute;
  left: 0;
  top: 0;
  width: var(--size);
  height: calc(var(--size) * 1.35);
  margin: calc(var(--size) * -0.675) 0 0 calc(var(--size) * -0.5);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.95) 0 10%, var(--color) 42%, rgba(190, 118, 10, 0.9) 100%);
  box-shadow: 0 0 6px rgba(255, 190, 40, 0.5);
  animation: egg-drop-fly var(--dur) cubic-bezier(0.14, 0.62, 0.36, 1) var(--delay) both;
}
@keyframes egg-drop-fly {
  0% { transform: translate(0, 0) rotate(var(--rot)) scale(0.15, 0.15); opacity: 0; }
  8% { opacity: 1; }
  32% { transform: translate(var(--mx), var(--my)) rotate(var(--rot)) scale(0.85, 1.45); }
  68% { transform: translate(var(--x), var(--y)) rotate(var(--rot)) scale(0.6, 0.9); opacity: 0.95; }
  100% { transform: translate(var(--x), calc(var(--y) + var(--fall))) rotate(var(--rot)) scale(1.3, 0.08); opacity: 0; }
}
.egg-shard {
  position: absolute;
  left: 0;
  top: 0;
  width: calc(var(--size) * 1.7);
  height: var(--size);
  margin: calc(var(--size) * -0.5) 0 0 calc(var(--size) * -0.85);
  background: linear-gradient(135deg, #fffdf5 0%, #ead9b0 55%, #cbb177 100%);
  clip-path: polygon(18% 0, 100% 28%, 84% 100%, 0 74%, 10% 22%);
  box-shadow: inset 0 0 2px rgba(255, 255, 255, 0.75);
  animation: egg-shard-fly var(--dur) cubic-bezier(0.18, 0.7, 0.28, 1) var(--delay) both;
}
@keyframes egg-shard-fly {
  0% { transform: translate(0, 0) rotate(0deg) scale(0.2); opacity: 0; }
  12% { opacity: 1; }
  55% { transform: translate(var(--mx), var(--my)) rotate(calc(var(--rot) + 150deg)) scale(1.05); }
  100% { transform: translate(var(--x), var(--y)) rotate(calc(var(--rot) + 290deg)) scale(0.5); opacity: 0; }
}
.free-egg-notice {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  margin-top: 0;
  border-radius: 10px;
  border: 1px solid rgba(250, 204, 21, 0.28);
  background: rgba(250, 204, 21, 0.07);
}
.free-egg-icon { font-size: 30px; line-height: 1; flex-shrink: 0; }
.free-egg-copy { min-width: 0; }
.free-egg-title { font-size: 14px; font-weight: 600; color: var(--text-primary); }
.free-egg-desc { font-size: 12px; color: var(--text-secondary); margin-top: 4px; }
.free-egg-hint { font-size: 11px; color: var(--text-secondary); opacity: 0.75; margin-top: 2px; }
/* LLM 设置：平面分区，控件皮肤由 Linshe 组件统一管理。 */
.llm-card { container-type: inline-size; }
.llm-card-first { order: -1; }
.llm-full-intro { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; margin-bottom: 10px; }
.llm-full-intro .llm-intro { margin-bottom: 0; }
.llm-intro { margin: 0 0 10px; color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.6; }
.llm-profile-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-bottom: 12px; }
.llm-profile-item { display: flex; align-items: center; gap: 2px; max-width: 100%; min-width: 0; }
.llm-profile-item > :first-child { min-width: 0; max-width: 100%; }
.llm-profile-label { min-width: 0; overflow-wrap: anywhere; white-space: normal; text-align: left; }
.llm-profile-references { margin: 0; padding-left: 20px; color: var(--text-primary); font-size: var(--fs-sm); line-height: 1.7; }
.llm-inline-actions { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
.llm-section { padding: 10px 0; border-top: 1px solid var(--glass-border); }
.llm-section-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 24px; margin-bottom: 6px; }
.llm-section-heading h4, .llm-help-section h4 { margin: 0; color: var(--text-bright); font-size: var(--fs-md); font-weight: 600; }
.llm-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.llm-label { color: var(--text-primary); font-size: var(--fs-sm); font-weight: 600; line-height: 1.5; }
.llm-field-heading { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; }
.llm-credential-status, .llm-save-status { font-size: var(--fs-xs); color: var(--text-secondary); line-height: 1.5; overflow-wrap: anywhere; }
.llm-credentials { display: grid; gap: 10px; margin-top: 10px; min-width: 0; }
.llm-endpoint-row { display: grid; grid-template-columns: minmax(140px, 0.8fr) minmax(0, 2fr); gap: 8px; }
.llm-endpoint-row > :only-child { grid-column: 1 / -1; }
.llm-key-row, .llm-model-row { display: flex; align-items: center; gap: 8px; min-width: 0; }
.llm-key-row > :first-child, .llm-model-row > :first-child { flex: 1; min-width: 0; }
.llm-model-row > :last-child { flex-shrink: 0; }
.llm-parameter-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 12px; margin-top: 10px; }
.llm-field-hint, .llm-token-hint { margin: 0; color: var(--text-secondary); font-size: var(--fs-xs); line-height: 1.6; overflow-wrap: anywhere; }
.llm-token-hint.is-invalid, .model-fetch-error { color: var(--danger); }
.model-fetch-error { margin: 0; font-size: var(--fs-sm); line-height: 1.5; overflow-wrap: anywhere; }
.llm-connection-enter-active, .llm-connection-leave-active { transition: opacity 0.3s var(--ease-standard); }
.llm-connection-enter-from, .llm-connection-leave-to { opacity: 0; }
.vertex-status-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.vertex-status { font-size: var(--fs-xs); line-height: 1.5; color: var(--text-secondary); overflow-wrap: anywhere; }
.settings-advanced-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding: 8px 0; border-top: 1px solid var(--glass-border); }
.settings-advanced-chevron { flex-shrink: 0; transition: transform var(--dur-interaction) var(--ease-standard); }
.settings-advanced-chevron.open { transform: rotate(180deg); }
.llm-advanced-body { padding-bottom: 12px; }
.llm-custom-toggle, .llm-option-row { border-bottom: none; }
.llm-custom-editor { padding: 4px 0 2px; }
.llm-json-textarea { min-height: 72px; font-family: monospace; font-size: 12px; resize: vertical; }
.llm-footer { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; border-top: 1px solid var(--glass-border); padding-top: 10px; }
.llm-footer-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
.llm-footer-links { margin-inline-start: auto; justify-content: flex-end; }
.llm-help-copy { margin: 0 0 12px; color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.7; }
.llm-help-section + .llm-help-section { border-top: 1px solid var(--glass-border); margin-top: 20px; padding-top: 20px; }
.llm-help-section h4 { margin-bottom: 10px; }
.llm-inline-help .llm-help-copy { margin: 0; line-height: 1.6; }
.llm-inline-help .ext-link { margin-left: 6px; font-size: var(--fs-sm); }
.llm-magpie { gap: 14px; }
.llm-magpie-thinking {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
  gap: 6px 12px;
}
.llm-magpie-thinking .llm-field-hint { flex-basis: 100%; }
.llm-magpie-tabs { inline-size: min(100%, 16rem); }
.llm-magpie-help {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 18px;
  padding: 14px 16px;
  background: color-mix(in srgb, var(--bg-secondary) 96%, var(--accent));
  border: 1px solid color-mix(in srgb, var(--border) 84%, var(--accent));
  border-radius: var(--radius-md);
  font-size: var(--fs-base);
  line-height: 1.6;
}
.llm-magpie-download {
  color: color-mix(in srgb, var(--accent-hover) 74%, var(--text-primary));
  font-size: var(--fs-md);
  font-weight: 650;
}
.llm-magpie-download:hover { color: color-mix(in srgb, var(--accent-hover) 58%, var(--text-primary)); }
.llm-magpie-platform { white-space: nowrap; }
.llm-magpie-guide p {
  margin: 6px 0 0;
  color: color-mix(in srgb, var(--text-primary) 68%, var(--text-secondary));
  text-wrap: pretty;
}
.llm-magpie-guide strong { color: var(--text-primary); font-weight: 600; white-space: nowrap; }
.llm-magpie-preset { padding-inline-start: 18px; border-inline-start: 1px solid var(--border); }
.llm-magpie-preset h5 { margin: 0 0 6px; color: var(--text-primary); font-size: var(--fs-base); font-weight: 600; }
.llm-magpie-values { display: grid; gap: 2px; margin: 0; }
.llm-magpie-values > div { display: grid; grid-template-columns: 4.5em minmax(0, 1fr); gap: 8px; }
.llm-magpie-values dt { color: color-mix(in srgb, var(--text-primary) 58%, var(--text-secondary)); }
.llm-magpie-values dd { margin: 0; color: var(--text-primary); }
.llm-magpie-help code { overflow-wrap: anywhere; }
@container (max-width: 620px) {
  .llm-magpie-help { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  .llm-magpie-preset { padding: 10px 0 0; border-inline-start: 0; border-block-start: 1px solid var(--border); }
}
@container (max-width: 480px) {
  .llm-magpie-tabs { inline-size: 100%; }
  .llm-endpoint-row, .llm-parameter-grid { grid-template-columns: minmax(0, 1fr); }
  .llm-key-row { flex-wrap: wrap; }
  .llm-key-row > :first-child { flex-basis: 100%; }
  .llm-key-row > .llm-inline-actions { margin-left: auto; }
  .llm-parameter-grid { gap: 10px; }
}
@container (max-width: 290px) {
  .llm-magpie-help { padding-inline: 12px; }
  .llm-magpie-values > div:first-child { grid-template-columns: minmax(0, 1fr); gap: 0; }
}

/* ── 测试画风 ── */
.style-test-row { display: flex; align-items: center; gap: 10px; margin-top: auto; padding-top: 12px; flex-wrap: wrap; }
.free-scene-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
.free-scene-input-wrap { position: relative; flex: 1; min-width: 0; }
.free-scene-btn { margin: 0; flex-shrink: 0; }
/* 生成提示词按钮：随输入内容渐入渐出 */
.gen-btn-fade-enter-active, .gen-btn-fade-leave-active { transition: opacity 0.25s ease; }
.gen-btn-fade-enter-from, .gen-btn-fade-leave-to { opacity: 0; }
.prompt-reveal-enter-active, .prompt-reveal-leave-active { transition: opacity 0.3s var(--ease-standard); }
.prompt-reveal-enter-from, .prompt-reveal-leave-to { opacity: 0; }
.generated-prompt-box {
  padding: 10px 14px; margin-bottom: 12px; border-radius: 12px;
  background: var(--glass-bg-strong); border: 1px solid var(--glass-border);
  color: var(--text-secondary); font-size: 13px; line-height: 1.6;
  white-space: pre-wrap; word-break: break-word;
}
.generated-prompt-box.editable { cursor: text; transition: border-color 0.15s; }
.generated-prompt-box.editable:hover { border-color: var(--accent); }
.generated-prompt-editor {
  resize: none; overflow: hidden; outline: none; font-family: inherit;
  color: var(--text-bright); margin-bottom: 12px;
}
.generated-prompt-editor:focus { border-color: var(--accent); }
.style-test-btn { margin: 0; }
.test-prompt-btn {
  margin-left: auto; padding: 0; font-size: 12px;
}
.style-error { padding: 8px 12px; border-radius: 8px; background: rgba(255, 77, 79, 0.06); color: var(--danger); font-size: 13px; margin-bottom: 12px; white-space: pre-wrap; line-height: 1.5; }
.style-loading { display: flex; align-items: center; gap: 10px; padding: 12px 0; color: var(--text-secondary); font-size: 13px; }
.style-spinner { width: 18px; height: 18px; border: 2px solid var(--glass-border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.8s linear infinite; flex-shrink: 0; }
@keyframes spin { to { transform: rotate(360deg); } }
.style-result { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; align-items: flex-start; flex-direction: column; }
.style-elapsed { font-size: 13px; color: var(--text-secondary); padding: 4px 10px; border-radius: 6px; background: var(--glass-bg-strong); border: 1px solid var(--glass-border); }
.style-timing-breakdown { font-size: 12px; color: var(--text-muted, #999); }
.style-timing-breakdown::before { content: ' '; }
.style-preview-img { max-width: min(480px, 100%); max-height: 480px; border-radius: 12px; border: 1px solid var(--glass-border); cursor: pointer; object-fit: contain; background: var(--glass-bg-strong); transition: transform 0.2s ease; }
.style-preview-img:hover { transform: scale(1.03); }


/* 按扣除导航与会话侧栏后的正文宽度切换，兼容平板横屏和分屏。 */
@container (max-width: 960px) {
  .settings-grid { grid-template-columns: minmax(0, 1fr); }
  .fr, .free-scene-row { flex-direction: column; align-items: stretch; }
  .sa { flex-wrap: wrap; }
}
.settings-grid > * { min-width: 0; }
.style-preview-img { display: block; }


/* ── 移动端：卡片单列 + 间距收缩 ── */
@media (max-width: 767px) {
  .settings-view { padding: 16px; }
  .page-header {
    position: sticky; top: 0; z-index: 20;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    padding: 8px 0; margin-bottom: 20px;
  }
  .settings-grid { grid-template-columns: 1fr; }
  .novelai-param-row { grid-template-columns: 1fr; gap: 8px; }
  .fr { flex-direction: column; gap: 10px; }
  .style-preview-img { max-width: 100%; }
  /* 自由画面测试：textarea 与按钮纵向堆叠，输入区占满卡片宽度 */
  .free-scene-row { flex-direction: column; align-items: stretch; }
  .free-scene-input-wrap { width: 100%; }
  .free-scene-btn { width: 100%; }
  /* 图片实验室操作区：生成画面/细化按钮占满一行，三个参数切换共占一行 */
  .style-test-row .style-test-btn { width: 100%; }
  .style-test-row .test-mode-segmented { flex: 1 1 0; }
  .test-prompt-btn { margin-left: 0; }
  /* 画师串操作按钮行：允许换行，避免挤压 */
  .sa { flex-wrap: wrap; gap: 8px; }
  .sa .sa-spacer { flex-basis: 100%; height: 0; margin: 0; }
  .sa .wf-action-btn { flex: 1 1 0; justify-content: center; padding: 8px 6px; }
  /* 质量提示词行：窄屏摘要占满整行 */
  .quality-summary { max-width: 100%; flex-basis: 100%; order: 2; }
  .quality-row .quality-link { order: 3; margin-left: auto; }
}

@media (prefers-reduced-motion: reduce) {
  .memory-settings-entry,
  .memory-entry-arrow { transition: none; }
  .memory-settings-entry:hover .memory-entry-arrow { transform: none; }
}

/* ── 工作流模式弹窗 ── */
.wf-mode-footer, .wf-mode-footer-actions {
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
}
.wf-mode-footer { width: 100%; justify-content: space-between; }
.wf-mode-options {
  display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px;
}
.wf-mode-option {
  flex: 1 1 140px;
  min-width: 0;
  background: var(--bg-secondary);
  border: 2px solid var(--border);
  border-radius: 12px;
  padding: 14px 12px;
  cursor: pointer;
  user-select: none;
  transition: all 0.2s;
  display: flex; flex-direction: column; gap: 6px;
  text-align: center;
}
.wf-mode-option:hover { border-color: var(--accent); }
.wf-mode-option.active {
  border-color: var(--accent);
  background: rgba(var(--accent-rgb), 0.08);
}
.wf-mo-title {
  font-size: 14px; font-weight: 600; color: var(--text-bright);
}
.wf-mo-desc {
  font-size: 12px; color: var(--text-secondary); line-height: 1.4;
}
.wf-mo-desc:deep(.wf-mo-highlight) {
  color: var(--accent); font-weight: 700;
}
@media (max-width: 640px) {
  .wf-mode-option { flex: 1 1 calc(50% - 6px); }
}
.wf-mode-downloads {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  border-radius: 8px; padding: 10px 14px; margin-bottom: 4px;
}
.wf-mode-dl-hint {
  font-size: 12px; color: var(--text-secondary); margin: 0 0 6px;
}
.wf-dl-item {
  font-size: 12px; color: var(--text-secondary); line-height: 1.8;
  display: flex; align-items: center; gap: 4px; flex-wrap: wrap;
}
.wf-dl-label { font-weight: 500; color: var(--text-bright); min-width: 40px; }
.wf-dl-item a { color: var(--accent); text-decoration: underline; }
.wf-dl-item a:hover { color: var(--accent-hover, var(--accent)); }
.wf-dl-sep { opacity: 0.4; margin: 0 2px; }
.wf-dl-alt { opacity: 0.5; }
.wf-mode-hint {
  font-size: 12px; color: var(--text-secondary);
  margin-bottom: 10px; text-align: center;
}
.wf-mode-custom {
  background: rgba(var(--accent-rgb), 0.04);
  border: 1px solid rgba(var(--accent-rgb), 0.12);
  border-radius: 8px; padding: 12px 16px;
  margin-bottom: 12px;
}
.wf-mode-custom-empty {
  font-size: 12px; color: var(--text-secondary);
  margin: 8px 0 0; text-align: center;
}
.wf-inject-note {
  margin-top: 12px; padding-top: 12px;
  border-top: 1px dashed rgba(var(--accent-rgb), 0.2);
}
.wf-inject-title {
  font-size: 12px; font-weight: 600; color: var(--text-bright);
  margin-bottom: 8px;
}
.wf-inject-list {
  list-style: none; margin: 0; padding: 0;
  display: flex; flex-direction: column; gap: 6px;
}
.wf-inject-row {
  display: grid;
  grid-template-columns: 84px 112px 1fr;
  align-items: baseline;
  column-gap: 8px;
  font-size: 12px; line-height: 1.5;
}
.wf-inject-node {
  justify-self: start;
  padding: 1px 8px;
  border-radius: 6px;
  background: rgba(var(--accent-rgb), 0.1);
  border: 1px solid rgba(var(--accent-rgb), 0.22);
  color: var(--accent); font-weight: 600; white-space: nowrap;
}
.wf-inject-type {
  justify-self: start;
  padding: 0 6px;
  border-radius: 4px;
  background: rgba(var(--accent-rgb), 0.06);
  border: 1px solid rgba(var(--accent-rgb), 0.14);
  color: var(--text-secondary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px; line-height: 16px; white-space: nowrap;
}
.wf-inject-desc {
  min-width: 0;
  color: var(--text-secondary);
}
@media (max-width: 640px) {
  .wf-inject-row { grid-template-columns: auto auto; }
  .wf-inject-desc { grid-column: 1 / -1; }
}
.wf-inject-tip {
  margin: 10px 0 0; font-size: 11px; line-height: 1.5;
  color: var(--text-secondary); opacity: 0.85;
}
.wf-mode-scenes {
  background: rgba(var(--accent-rgb), 0.04);
  border: 1px solid rgba(var(--accent-rgb), 0.12);
  border-radius: 8px; padding: 12px 16px;
}
.wf-scene-row-h {
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 0;
}
.wf-scene-row-h + .wf-scene-row-h { border-top: 1px solid var(--border); }
.wf-scene-name {
  font-size: 13px; color: var(--text-primary);
}
.wf-scene-toggle {
  display: flex; gap: 4px;
}
.wf-toggle-btn {
  padding: 3px 14px; font-size: 12px;
}
/* hybrid 场景展开/收起动画 */
.expand-enter-active, .expand-leave-active {
  transition: max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease, border-width 0.3s ease;
  overflow: hidden;
}
.expand-enter-from, .expand-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0; padding-bottom: 0;
  border-top-width: 0; border-bottom-width: 0;
}
.expand-enter-to, .expand-leave-from {
  max-height: 300px;
  opacity: 1;
}

/* ── 界面主题（功能开关内）── */
.theme-mode-row { align-items: flex-start; }
.theme-mode-options { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; padding-top: 2px; }
@media (max-width: 767px) {
  .theme-mode-row { flex-direction: column; align-items: stretch; gap: 10px; }
  .theme-mode-options { justify-content: flex-start; }
}
</style>
