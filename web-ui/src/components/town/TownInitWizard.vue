<template>
  <Teleport to="body">
<linshe-modal :visible="modalVisible" :title="addingTown ? '再建一座小镇' : '小镇初始化'" wide :suspended="manager.open || restartVisible" @close="tryClose" @after-leave="finishClose" panel-class="town-init-modal" body-class="modal-workspace-body">
  <template #title>
    <div class="modal-heading-content">
          <span class="wiz-title">{{ addingTown ? '再建一座小镇' : '小镇初始化' }}</span>
          <span class="wiz-step-hint">{{ stepHint }}</span>
          <linshe-button
            v-if="localStep !== 'done'"
            variant="secondary" size="sm" class="wiz-auto-btn"
            :running="autoRun"
            :aria-pressed="autoRun"
            @click="toggleAuto"
          >
            {{ autoRun ? '暂停自动' : '自动推进' }}
          </linshe-button>
          <linshe-button
            v-if="localStep !== 'done'" variant="ghost" size="sm"
            :disabled="!draftReady || autoBusy() || editorAssetBusy || editorHiresBusy || ['blueprint', 'applying'].includes(initState?.status)"
            @click="stopAuto(); restartVisible = true"
          >
            重新开始
          </linshe-button>

        </div>
  </template>

        <!-- 白色内衬卡（对齐角色详情弹窗的 lora-body-card 风格） -->
        <div class="wiz-inner">
        <!-- 步骤条 -->
        <div class="wiz-steps-row">
        <div class="wiz-steps">
          <div
            v-for="(s, i) in STEP_LIST" :key="s.id"
            class="wiz-step" :class="{ 'is-active': localStep === s.id, 'is-done': stepIndex > i }"
            role="button" tabindex="0"
            @click="canJump(s.id) && (localStep = s.id)"
          >
            <span class="wiz-step-dot">{{ stepIndex > i ? '✓' : i + 1 }}</span>
            {{ s.label }}
          </div>
        </div>

        <!-- 整体进度条 -->
        <div class="wiz-overall-progress">
          <div class="wiz-overall-fill" :style="{ width: overallPct + '%' }"></div>
        </div>
        </div>

        <div v-if="autoNotice" class="wiz-auto-notice">{{ autoNotice }}</div>
        <div class="wiz-body">
          <Transition name="wiz-slide" mode="out-in">
            <!-- ── 1. 配置 ── -->
            <div v-if="localStep === 'config'" key="config">
              <p class="wiz-desc">蓝图会按世界观一起规划建筑、居民、专属需求、习俗和本地特产。建镇后用本地规则运行。</p>
              <div class="wiz-field">
                <span class="wiz-label">世界观</span>
                <linshe-select v-model="form.worldSettingId" :options="worldOptions" size="md" />
              </div>
              <div class="wiz-field">
                <span class="wiz-label">居民数量（后续还能调整）</span>
                <div class="wiz-slider-row">
                  <input v-model.number="form.npcCount" class="wiz-slider" type="range" min="3" max="16" step="1" :style="{ '--fill': ((form.npcCount - 3) / 13 * 100) + '%' }">
                  <span class="wiz-slider-num">{{ form.npcCount }} 人</span>
                </div>
              </div>
              <div class="wiz-field">
                <span class="wiz-label">地图规格</span>
                <div class="wiz-slider-row">
                  <input v-model.number="form.mapSize" class="wiz-slider" type="range" min="30" max="80" step="1" :style="{ '--fill': ((form.mapSize - 30) / 50 * 100) + '%' }">
                  <span class="wiz-slider-num">{{ form.mapSize }} × {{ form.mapSize }}</span>
                </div>
              </div>
              <div v-if="generationLoaded && !creationReady" class="wiz-field">
                <span class="wiz-label">{{ creationAvailable ? '建镇需要文字生成与配图' : '当前环境未开放小镇 AI' }}</span>
                <linshe-button v-if="creationAvailable" size="sm" :loading="enablingCreation" @click="enableCreation">开启小镇 AI 与配图</linshe-button>
              </div>
              <div v-if="creationError" class="wiz-error" role="alert">{{ creationError }}</div>
              <div class="wiz-error" v-if="initState?.error && localStep === 'config'">{{ initState.error }}</div>
              <linshe-button variant="primary" class="wiz-go" :loading="busy" :disabled="!creationReady" @click="start">生成小镇与生活蓝图</linshe-button>
            </div>

            <!-- ── 2/4. 素材清单（地皮 / 建筑分别确认） ── -->
            <div v-else-if="localStep === 'groundList' || localStep === 'buildingList'" :key="localStep">
              <p class="wiz-desc">
                {{ localStep === 'groundList'
                  ? '先确认地皮清单（地砖与道路）。确认后才会生成地皮提示词；清单没改动时可以直接「下一步」，改动过就要重新生成提示词。'
                  : '先确认建筑清单（通用/特殊建筑与道具）。确认后才会生成建筑提示词；清单没改动时可以直接「下一步」，改动过就要重新生成提示词。' }}
              </p>
              <div v-if="localStep === 'buildingList' && lifeCustoms.length" class="wiz-customs">
                <span v-for="line in lifeCustoms" :key="line">{{ line }}</span>
              </div>
              <div class="wiz-global-style">
                <div class="wiz-style-head">
                  <span class="wiz-label">🎨 自定义生成偏好</span>
                  <span class="wiz-style-tag" :class="{ 'is-now': styleTagsScope.when === 'now' }">{{ styleTagsScope.badge }}</span>
                </div>
                <linshe-input v-model="bpForm.styleTags" size="sm" placeholder="可留空；填写后会作为额外生成偏好" />
                <p class="wiz-style-hint">{{ styleTagsScope.hint }}</p>
              </div>
              <div v-for="(group, gi) in listGroups" :key="'l' + gi" class="wiz-section">
                <div class="wiz-section-title">
                  {{ group.label }}
                  <linshe-button variant="ghost" size="sm" @click="addAssetItem(group.kind)">+ 添加</linshe-button>
                </div>
                <div v-for="item in group.items" :key="item.uid" class="wiz-list-row">
                  <linshe-input v-model="item.name" size="sm" class="wiz-list-name" placeholder="名称" />
                  <linshe-button v-if="group.kind === 'building'" variant="chip" size="sm" :active="!item.special" @click="item.special = false; item.reusable = true">通用</linshe-button>
                  <linshe-button v-if="group.kind === 'building'" variant="chip" size="sm" :active="item.special" @click="item.special = true; item.reusable = false">特殊</linshe-button>
                  <linshe-input v-if="group.kind === 'building' && item.special" v-model="item.featureDescription" type="textarea" :rows="2" size="sm" class="wiz-list-purpose" aria-label="特殊建筑用途描述" placeholder="提供什么服务、玩家可以在这里做什么" />
                  <linshe-select
                    v-if="group.kind === 'prop'"
                    class="wiz-list-size"
                    :model-value="footprintKey(item.footprint)"
                    :options="PROP_SIZE_OPTIONS"
                    size="sm"
                    aria-label="道具占格尺寸"
                    @update:model-value="value => setPropFootprint(item, value)"
                  />
                  <linshe-button variant="icon" size="sm" aria-label="删除" @click="removeAssetItem(group.kind, item)">✕</linshe-button>
                </div>
              </div>
              <div class="wiz-error" v-if="stepError">{{ stepError }}</div>
              <div class="wiz-actions">
                <template v-if="listCanSkip">
                  <linshe-button variant="secondary" :loading="promptBusy" @click="confirmAssetList">重新生成提示词</linshe-button>
                  <linshe-button variant="primary" :disabled="promptBusy" @click="goNextFromList">下一步 →</linshe-button>
                </template>
                <linshe-button v-else variant="primary" :loading="promptBusy" @click="confirmAssetList">确认清单，生成提示词 →</linshe-button>
              </div>
            </div>
            <!-- ── 3/4. 素材步（地皮 / 建筑+道具 共用模板） ── -->
            <div v-else-if="localStep === 'tiles' || localStep === 'buildings'" :key="localStep" class="wiz-split">
              <TownPromptPanel
                :model-value="stepParams[localStep]"
                :step="localStep"
                :style-tags="bpForm.styleTags"
                @update:model-value="v => applyStepPanel(localStep, v)"
              />
              <div class="wiz-right">
                <p class="wiz-desc">
                  {{ localStep === 'tiles'
                    ? '地皮资源生成。修改风格方向或单项描述后逐张生成，全部满意再进入下一步。'
                    : '建筑用途随清单确定，居民到齐后自动开张。通用住宅会多实例复用，营业建筑各有固定业务。' }}
                </p>

                <!-- 全局风格总输入框 -->
                <div class="wiz-global-style">
                  <div class="wiz-style-head">
                    <span class="wiz-label">🎨 自定义生成偏好</span>
                    <span class="wiz-style-tag" :class="{ 'is-now': styleTagsScope.when === 'now' }">{{ styleTagsScope.badge }}</span>
                  </div>
                  <linshe-input v-model="bpForm.styleTags" size="sm" placeholder="可留空；填写后会作为额外生成偏好" />
                  <p class="wiz-style-hint">{{ styleTagsScope.hint }}</p>
                </div>

                <div v-for="(group, gi) in stepGroups" :key="gi" class="wiz-section">
                  <div class="wiz-section-title">
                    {{ group.label }}
                    <span class="wiz-section-count">{{ groupReady(group) }}/{{ group.items.length }} 就绪</span>
                  </div>
                  <TransitionGroup name="wiz-pop" tag="div" class="wiz-asset-grid">
                    <div
                      v-for="(item, i) in group.items" :key="item.uid"
                      class="wiz-asset-card"
                      :class="{ 'is-ready': assetOf(item)?.status === 'ready', 'is-busy': item.busy }"
                      :style="{ animationDelay: (i * 60) + 'ms' }"
                    >
                      <TownAssetThumb
                        class="wiz-asset-thumb"
                        :asset="assetOf(item)"
                        :show-name="false"
                        @edit="openAssetManager(assetOf(item), `「${item.name}」图片管理`)"
                      />
                      <div class="wiz-asset-info">
                        <div class="wiz-asset-name">
                          {{ item.name }}
                          <span v-if="item.badge" class="wiz-badge" :class="'is-' + item.badge">{{ item.badgeText }}</span>
                        </div>
                        <linshe-input v-model="item.desc" size="sm" class="wiz-asset-desc" placeholder="生成提示词…" />
                      </div>
                      <div class="wiz-asset-ops">
                        <div class="wiz-asset-ops-column">
                          <linshe-button
                            variant="ghost" size="sm"
                            :loading="item.promptBusy"
                            @click="regenAssetPrompt(item)"
                          >
重出提示词
</linshe-button>
                          <linshe-button
                            variant="secondary" size="sm"
                            :loading="item.busy"
                            @click="genAssetItem(item, true)"
                          >
{{ assetOf(item)?.status === 'ready' ? '重生成' : '生成' }}
</linshe-button>
                        </div>
                      </div>
                    </div>
                  </TransitionGroup>
                </div>

                <div class="wiz-progress" v-if="stepBusyCount > 0">
                  <div v-scan-foreground="stepReadyPct > 0" class="wiz-progress-bar"><div class="wiz-progress-fill is-shimmer" :style="{ width: stepReadyPct + '%' }"></div></div>
                  <span class="wiz-progress-text">{{ stepReadyCount }} / {{ stepTotal }}</span>
                </div>
                <div class="wiz-error" v-if="stepError">{{ stepError }}</div>

                <div class="wiz-actions">
                  <linshe-button variant="secondary" :loading="stepGenerating" @click="generateAllStep">一键生成全部（{{ stepTotal }} 张）</linshe-button>
                  <linshe-button variant="primary" :disabled="stepReadyCount < stepTotal" @click="nextFromAssetStep">
                    {{ stepReadyCount < stepTotal ? `还差 ${stepTotal - stepReadyCount} 张` : '确认，下一步 →' }}
                  </linshe-button>
                </div>
              </div>
            </div>
            <!-- ── 4. 居民) ── -->
            <div v-else-if="localStep === 'npcs'" key="npcs" class="wiz-split">
            <TownPromptPanel
    :model-value="stepParams[localStep]"
    :step="localStep"
    :style-tags="bpForm.styleTags"
    show-portrait-lora
    @update:model-value="v => applyStepPanel('npcs', v)"
  />
              <div class="wiz-right">
              <p class="wiz-desc">第三步：招募居民。按世界观生成稳定的人格卡，素材满意后确认。</p>

              <div class="wiz-global-style">
                <div class="wiz-style-head">
                  <span class="wiz-label">🎨 自定义生成偏好</span>
                  <span class="wiz-style-tag" :class="{ 'is-now': styleTagsScope.when === 'now' }">{{ styleTagsScope.badge }}</span>
                </div>
                <linshe-input v-model="bpForm.styleTags" size="sm" placeholder="可留空；填写后会作为额外生成偏好" />
                <p class="wiz-style-hint">{{ styleTagsScope.hint }}</p>
              </div>

              <div class="wiz-field">
                <span class="wiz-label">居民数量</span>
                <div class="wiz-slider-row">
                  <input v-model.number="npcSlider" class="wiz-slider" type="range" min="3" max="16" step="1" :style="{ '--fill': ((npcSlider - 3) / 13 * 100) + '%' }">
                  <span class="wiz-slider-num">{{ npcSlider }} 人</span>
                </div>
              </div>
              <linshe-button
                variant="secondary" size="sm"
                :loading="rosterBusy"
                :disabled="npcSlider === (bpForm.npcs.length || 0)"
                @click="regenRoster"
              >
按 {{ npcSlider }} 人重新生成名单
</linshe-button>

              <TransitionGroup name="wiz-pop" tag="div" class="wiz-npc-grid">
                <div
                  v-for="(n, i) in bpForm.npcs" :key="n.uid || n.displayName"
                  class="wiz-npc-card"
                  :style="{ animationDelay: (i * 50) + 'ms' }"
                >
                  <div class="wiz-npc-portrait">
                    <TownAssetThumb
                      class="wiz-portrait-thumb"
                      fill
                      :asset="npcAssetView(n, 'portrait')"
                      :show-name="false"
                      @edit="openNpcManager(n, 'portrait')"
                    />
                    <span v-if="generatingNpc === n" class="wiz-asset-state" aria-label="正在生成素材">
                      <span class="wiz-asset-state-icon">⏳</span>
                    </span>
                  </div>
                  <div class="wiz-npc-form">
                    <div class="wiz-npc-line">
                      <linshe-input v-model="n.displayName" size="sm" class="is-name" placeholder="名字" />
                      <linshe-input v-model="n.job" size="sm" class="is-job" placeholder="职业" />
                    </div>
                    <div class="wiz-persona-block">
                      <span v-if="n.workplaceKey" class="wiz-duty">工作地点：{{ bpForm.buildings.find(b => b.key === n.workplaceKey)?.name || (n.workplaceKey === 'central_plaza' ? '中央广场公告站' : n.workplaceKey) }}</span>
                      <span v-if="wishNames.get(n.key)" class="wiz-duty">心愿 · {{ wishNames.get(n.key) }}</span>
                      <TownCapabilityPicker v-model="n.capabilities" />
                      <span class="wiz-label">一句话人设</span>
                      <linshe-input
                        v-model="n.brief"
                        size="sm"
                        maxlength="300"
                        placeholder="30~60 字，人格卡的设定种子（可空）"
                      />
                    </div>
                    <div class="wiz-persona-block">
                      <span class="wiz-label">人格卡</span>
                      <linshe-input v-model="n.persona" type="textarea" :rows="personaRows(n.persona)" size="sm" placeholder="按「一句话人设」生成，可手动修改" />
                    </div>

                    <div class="wiz-npc-sprites">
                      <TownAssetThumb
                        v-for="dir in ['down', 'up']" :key="dir"
                        class="wiz-npc-sprite"
                        fill
                        :asset="npcAssetView(n, dir)"
                        :show-name="false"
                        @edit="openNpcManager(n, dir)"
                      />
                      <TownAssetThumb
                        v-if="npcAssetOf(n, 'portrait')"
                        class="wiz-npc-sprite is-portrait"
                        fill
                        :asset="npcAssetView(n, 'portrait')"
                        :show-name="false"
                        @edit="openNpcManager(n, 'portrait')"
                      />
                    </div>
                  </div>
                  <div class="wiz-npc-footer">
                    <linshe-button
                      variant="secondary" size="sm"
                      :loading="generatingNpc === n"
                      :disabled="n.personaBusy || npcImagesBusy"
                      @click.stop="generateNpcImages(n)"
                    >
{{ npcImagesReady(n) ? '重新生成所有图片' : '补齐居民图片' }}
</linshe-button>
                    <linshe-button
                      variant="primary" size="sm"
                      :loading="n.personaBusy"
                      :disabled="npcImagesBusy"
                      @click.stop="regenNpcPersonaCard(n)"
                    >
重新生成人格卡
</linshe-button>
                  </div>
                </div>
              </TransitionGroup>

              <div class="wiz-actions is-column">
                <linshe-button variant="secondary" :loading="commitBusy" @click="commitNpcs">
                  {{ bpForm.npcs.every(n => npcAssetOf(n, 'portrait')) ? '已建档 · 同步我的修改' : '1、为NPC创建人格卡' }}
                </linshe-button>
                <linshe-button
                  variant="primary"
                  :loading="assetsBusy"
                  :disabled="!allPersonaReady || npcImagesBusy"
                  @click="generateNpcImages()"
                >
{{ !allPersonaReady ? `2、一键生成全员素材（待人格卡 ${personaReadyCount}/${bpForm.npcs.length}）` : allNpcReady ? '2、重新生成全员素材' : '2、补齐全员素材（立绘 + 正/背小人）' }}
</linshe-button>
                <linshe-button
                  variant="primary"
                  :disabled="!canConfirmResidents || npcImagesBusy"
                  @click="localStep = 'player'"
                >
{{ canConfirmResidents ? '3️⃣ 确认居民，确认「我」的形象 →' : `立绘齐了才能继续（${npcPortraitCount}/${bpForm.npcs.length}）` }}
</linshe-button>
              </div>
              </div>
            </div>

            <!-- ── 6. 规划小镇 + 进入 ── -->
            <div v-else-if="localStep === 'town'" key="town">
              <div v-if="layoutBusy" class="wiz-town-loading">
                <span class="wiz-working-dot"></span>
                正在规划小镇…
              </div>
              <template v-else>
                <p class="wiz-desc">小镇布局已生成，随时可以进入。</p>
                <div class="wiz-error" v-if="initState?.error">{{ initState.error }}</div>
                <div class="wiz-actions">
                  <linshe-button variant="secondary" :loading="busy" :disabled="initState?.status !== 'confirm'" @click="reroll">重掷布局</linshe-button>
                  <linshe-button v-if="initState?.status === 'confirm'" variant="primary" :loading="busy" @click="confirmInit">进入小镇</linshe-button>
                  <linshe-button v-else variant="primary" :loading="busy" @click="genLayout">重试规划</linshe-button>
                </div>
              </template>
            </div>

            <!-- ── 6. 「我」的确认 + 开镇 ── -->
            <div v-else-if="localStep === 'player'" key="player" class="wiz-split">
            <TownPromptPanel
    :model-value="stepParams[localStep]"
    :step="localStep"
    :style-tags="bpForm.styleTags"
    show-portrait-lora
    @update:model-value="v => applyStepPanel('player', v)"
  />
              <div class="wiz-right">
              <p class="wiz-desc">开镇前最后一步：确认「我」的形象。生成后可开启抠去多余白色移除背景，也可拖动检查。</p>
              <div class="wiz-player-kit">
                <div class="wiz-player-portrait">
                  <TownAssetThumb
                    v-if="playerKit.portraitAsset"
                    class="wiz-player-image is-portrait"
                    fill
                    :asset="playerKit.portraitAsset"
                    :show-name="false"
                    @edit="openPlayerManager('portrait')"
                  />
                  <div v-else class="wiz-player-empty">
                    <linshe-button variant="secondary" :loading="playerBusy" @click="genPlayerKit">生成「我」的立绘（900×1600）</linshe-button>
                  </div>
                </div>
                <div class="wiz-player-sprites">
                  <TownAssetThumb
                    v-if="playerKit.spriteAssets.down"
                    class="wiz-player-image"
                    fill
                    :asset="playerKit.spriteAssets.down"
                    :show-name="false"
                    @edit="openPlayerManager('down')"
                  />
                  <TownAssetThumb
                    v-if="playerKit.spriteAssets.up"
                    class="wiz-player-image"
                    fill
                    :asset="playerKit.spriteAssets.up"
                    :show-name="false"
                    @edit="openPlayerManager('up')"
                  />
                  <linshe-button v-if="!playerKit.down" variant="secondary" :loading="playerBusy" @click="genPlayerKit">
                    生成「我」的像素小人（正/背）
                  </linshe-button>
                  <linshe-button v-else variant="ghost" size="sm" :loading="playerBusy" @click="genPlayerKit">重新生成整套</linshe-button>
                </div>
              </div>

              <div class="wiz-actions">
                <linshe-button variant="secondary" @click="localStep = 'npcs'">← 上一步</linshe-button>
                <linshe-button variant="primary" :loading="layoutBusy" @click="startTownPlanning">确认形象，规划小镇</linshe-button>
              </div>
              </div>
            </div>

            <!-- 进行中（蓝图/布图 LLM 调用） -->
            <div v-else-if="localStep === 'working'" key="working">
              <p class="wiz-desc">{{ workingText }}</p>
              <div class="wiz-working">
                <span class="wiz-working-dot"></span>
                AI 正在思考，大约需要十几秒…
              </div>
            </div>

            <!-- 完成 -->
            <div v-else-if="localStep === 'done'" key="done">
              <p class="wiz-desc">居民已经入住。点居民可以邀请同行，在「生活」里看他们学手艺、换工作、一起过日子。</p>
              <linshe-button variant="primary" class="wiz-go" @click="finish">进入小镇</linshe-button>
            </div>
          </Transition>
        </div>
        </div>

</linshe-modal>

    <!-- 图片管理弹窗 -->
    <linshe-modal v-model="restartVisible" title="重新开始创建小镇？" :transition-ms="300">
      <p class="wizard-restart-description">这会清除本次创建的暂存进度，回到配置步骤。已有的小镇不受影响。</p>
      <template #footer>
        <linshe-button @click="restartVisible = false">继续当前进度</linshe-button>
        <linshe-button variant="danger" @click="restartWizard">确认重新开始</linshe-button>
      </template>
    </linshe-modal>
    <TownAssetManager
      :open="manager.open"
      :asset="manager.asset"
      :title="manager.title"
      :regenerate="regenerateManagedAsset"
      @close="manager.open = false"
      @updated="onManagerUpdated"
    />
</Teleport>
</template>

<script setup>
import { vScanForeground } from '../../composables/scanSnapshot.js'
import { ref, reactive, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import * as api from '../../api/index.js'
import { useTownStore } from '../../stores/town.js'
import { AUTO_ACTION, resolveAutoAction } from '../../utils/townInitAuto.js'
import { townInitDraftKey, encodeTownInitDraft, readTownInitDraft } from '../../utils/townInitDraft.js'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import TownCapabilityPicker from './TownCapabilityPicker.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import TownAssetThumb from './TownAssetThumb.vue'
import TownAssetManager from './TownAssetManager.vue'
import TownPromptPanel from './TownPromptPanel.vue'
import {
  TOWN_FOOTPRINT_OPTIONS as PROP_SIZE_OPTIONS,
  townFootprintKey as footprintKey,
  parseTownFootprint,
} from '../../utils/townFootprint.js'

const emit = defineEmits(['close', 'applied'])

// 世界里已经有镇（管理面板「新建小镇」）时为真：这次是「再建一座」，
// 不续跑上一次的完成态，直接从配置步重新选世界观。
const props = defineProps({ newTown: Boolean })
const modalVisible = ref(true)
let appliedOnClose = false
function finishClose() {
  if (appliedOnClose) emit('applied')
  emit('close')
}
const addingTown = ref(!!props.newTown)

const town = useTownStore()
const busy = ref(false)
const worldOptions = ref([{ label: '（跟随当前激活世界观）', value: null }])

const form = reactive({ worldSettingId: null, npcCount: 8, mapSize: 50 })
const localStep = ref('config')

// 自定义生成偏好默认值：各步骤的「🎨 自定义生成偏好」共用这一个值
const DEFAULT_STYLE_TAGS = '超现实主义，充满想象力的幻想风格'
// 各步骤的作用范围：清单步骤的偏好只喂给下一步，生成步骤当场生效
const STYLE_TAGS_SCOPE = {
  groundList: { when: 'next', badge: '下一步生效', hint: '点「确认清单，生成提示词」/「重新生成提示词」时才会用到：它决定下一步「地皮」的提示词与图片，后面的步骤也会继续沿用。' },
  buildingList: { when: 'next', badge: '下一步生效', hint: '点「确认清单，生成提示词」/「重新生成提示词」时才会用到：它决定下一步「建筑与道具」的提示词与图片，后面的步骤也会继续沿用。' },
  tiles: { when: 'now', badge: '本步生效', hint: '本步「重出提示词 / 生成」时立即生效；已经生成好的素材不会自动重建。' },
  buildings: { when: 'now', badge: '本步生效', hint: '本步「重出提示词 / 重生成」时立即生效；已经生成好的素材不会自动重建。' },
  npcs: { when: 'now', badge: '本步生效', hint: '本步重新生成立绘 / 像素小人、以及重掷人格卡时生效；已经生成好的素材不会自动重建。' },
}
const bpForm = reactive({ styleTags: DEFAULT_STYLE_TAGS, groundAssets: [], roadAssets: [], buildings: [], props: [], npcs: [] })
const styleTagsScope = computed(() => STYLE_TAGS_SCOPE[localStep.value] || STYLE_TAGS_SCOPE.tiles)
const npcSlider = ref(8)
const rosterBusy = ref(false)
const commitBusy = ref(false)
const assetsBusy = ref(false)
const generatingNpc = ref(null)
const npcImagesBusy = computed(() => assetsBusy.value || !!generatingNpc.value)
const playerBusy = ref(false)
const playerKit = reactive({ portrait: null, portraitId: null, down: null, downId: null, up: null, upId: null, portraitAsset: null, spriteAssets: {} })
// 自动推进：从当前步一路推进到开镇完成，可随时暂停 / 继续
const autoRun = ref(false)
const autoNotice = ref('')
let restoreNoticeTimer = null
const playerKitReady = computed(() => !!(
  playerKit.portraitAsset && playerKit.spriteAssets?.down && playerKit.spriteAssets?.up
))
const manager = reactive({ open: false, asset: null, title: '', context: null })
const editorAssetBusy = ref(false)
const editorHiresBusy = ref(false)
// 每步生成的提示词硬逻辑前缀 + 画师串（空 prefix = 用后端默认）
// LoRA 不按步分开：四个步骤共用 setSharedLoras 里的同一份列表，只有大立绘要单独开开关
const GENERATION_STEPS = ['tiles', 'buildings', 'npcs', 'player']
const stepParams = reactive({
  tiles: { prefix: 'pixel art, game sprite, white background', artist: '@ebora', loras: [] },
  buildings: { prefix: 'pixel art, game sprite, white background', artist: '@ebora', loras: [] },
  npcs: { prefix: 'pixel art, game sprite, mini human sized, full body', artist: '@ebora', loras: [], portraitLoras: false },
  player: { prefix: 'pixel art, game sprite, mini human sized, full body', artist: '@ebora', loras: [], portraitLoras: false },
})
const loraFiles = ref([])
const assets = ref([])
const layoutBusy = ref(false)
const promptBusy = ref(false)
const generationLoaded = ref(false)
let generationStyleTags = null
let generationSaveTimer = null
let generationSaving = false
let generationSavePending = false

const STEP_LIST = [
  { id: 'config', label: '配置' },
  { id: 'groundList', label: '地皮清单' },
  { id: 'tiles', label: '地皮' },
  { id: 'buildingList', label: '建筑清单' },
  { id: 'buildings', label: '建筑' },
  { id: 'npcs', label: '居民' },
  { id: 'player', label: '我' },
  { id: 'town', label: '小镇' },
]

const initState = computed(() => town.initState)
function npcImagesReady(n) {
  return ['down', 'up', 'portrait'].every(what => npcAssetOf(n, what))
}
const npcReadyCount = computed(() => bpForm.npcs.filter(npcImagesReady).length)
const allNpcReady = computed(() => bpForm.npcs.length > 0 && npcReadyCount.value === bpForm.npcs.length)
// 手动确认仍只要求立绘，自动推进会补齐正背面。
const npcPortraitCount = computed(() => bpForm.npcs.filter(n => npcAssetOf(n, 'portrait')).length)
const canConfirmResidents = computed(() => bpForm.npcs.length > 0 && npcPortraitCount.value === bpForm.npcs.length)

/**
 * 已建档的居民行（按 displayName 对齐，口径同后端 commitWizardNpcs）。
 * 人格卡由 commit 逐位写入，只有 persona 落库才说明这张卡写完了。
 */
function npcPersonaRow(n) {
  return initState.value?.wizardNpcs?.find(w => w.displayName === n.displayName) || null
}
const personaReadyCount = computed(() => bpForm.npcs.filter(n => npcPersonaRow(n)?.persona).length)
// 「一键生成全员素材」的解锁条件：所有人格卡都写完（生成素材要先有人格卡）
const allPersonaReady = computed(() => bpForm.npcs.length > 0 && personaReadyCount.value === bpForm.npcs.length)

// ── 素材步通用 ──

let uidSeq = 1
function attachUid(list) {
  for (const item of list) if (!item.uid) item.uid = `u${uidSeq++}`
}

/** 清单步骤：地皮清单与建筑清单分别编辑 */
const listGroups = computed(() => {
  if (localStep.value === 'groundList') {
    return [
      { label: '地砖', kind: 'ground', items: bpForm.groundAssets },
      { label: '道路', kind: 'road', items: bpForm.roadAssets },
    ]
  }
  if (localStep.value === 'buildingList') {
    return [
      { label: '通用建筑（可复用）', kind: 'building', items: bpForm.buildings.filter(b => !b.special) },
      { label: '特殊建筑（世界观地标）', kind: 'building', items: bpForm.buildings.filter(b => b.special) },
      { label: '道具', kind: 'prop', items: bpForm.props },
    ]
  }
  return []
})

const listGenerationStep = computed(() => localStep.value === 'groundList' ? 'tiles' : 'buildings')

/**
 * 清单指纹：只含真正喂给「素材提示词」LLM 的字段（styleTags + key/name/footprint）。
 * desc 是这个 LLM 的产物，放进指纹会让「刚生成完」立刻被判成有变化。
 */
function listSignature(step) {
  const sections = step === 'tiles'
    ? [bpForm.groundAssets, bpForm.roadAssets]
    : [bpForm.buildings, bpForm.props]
  return JSON.stringify({
    styleTags: bpForm.styleTags,
    items: sections.flat().map(item => [item.key, item.name, item.footprint?.w || 1, item.footprint?.h || 1]),
  })
}
/** 各步最后一次生成提示词时的清单指纹：载入蓝图时按蓝图重置，生成成功后按当前清单重置 */
const listBaselines = reactive({ tiles: '', buildings: '' })
const restartVisible = ref(false)
const draftReady = ref(false)
let draftKey = ''
let draftCompleted = false
let unmounted = false

function clearDraft() {
  try { localStorage.removeItem(draftKey) } catch (err) { console.warn('[wizard] draft clear failed:', err?.message) }
}

function saveDraft() {
  if (!draftReady.value || draftCompleted || localStep.value === 'done') return
  try {
    localStorage.setItem(draftKey, encodeTownInitDraft({
      localStep: localStep.value, addingTown: addingTown.value,
      form, bpForm, npcSlider: npcSlider.value, stepParams, listBaselines,
      lastBpJson, uidSeq,
    }))
  } catch (err) { console.warn('[wizard] draft save failed:', err?.message) }
}

function restartWizard() {
  if (autoBusy() || editorAssetBusy.value || editorHiresBusy.value) return
  stopAuto()
  draftReady.value = false
  clearDraft()
  addingTown.value = true // 忽略服务器上一轮蓝图，直到用户再次生成。
  localStep.value = 'config'
  Object.assign(form, { worldSettingId: null, npcCount: 8, mapSize: 50 })
  Object.assign(bpForm, { styleTags: DEFAULT_STYLE_TAGS, groundAssets: [], roadAssets: [], buildings: [], props: [], npcs: [] })
  npcSlider.value = 8
  Object.assign(listBaselines, { tiles: '', buildings: '' })
  lastBpJson = ''
  stepError.value = ''
  autoNotice.value = ''
  restartVisible.value = false
  draftReady.value = true
  // 保存空白起点，重新打开时不能误续跑服务器的旧任务。
  saveDraft()
}

watch([localStep, addingTown, form, bpForm, npcSlider, stepParams, listBaselines], saveDraft, { deep: true, flush: 'sync' })
const listHasPrompts = computed(() => {
  const items = listGroups.value.flatMap(group => group.items)
  return items.length > 0 && items.every(item => String(item.desc || '').trim())
})
const listUnchanged = computed(() => {
  const step = listGenerationStep.value
  return !!listBaselines[step] && listBaselines[step] === listSignature(step)
})
/** 清单没动过且提示词已就绪 → 不必再跑一次 LLM，可以直接进生成步 */
const listCanSkip = computed(() => listHasPrompts.value && listUnchanged.value)

function setPropFootprint(item, value) {
  item.footprint = parseTownFootprint(value)
}

/** 当前生成步骤的分组（地皮：地砖+道路；建筑：建筑+道具） */
const stepGroups = computed(() => {
  if (localStep.value === 'tiles') {
    return [
      { label: '地砖', kind: 'ground', items: bpForm.groundAssets },
      { label: '道路', kind: 'road', items: bpForm.roadAssets },
    ]
  }
  if (localStep.value === 'buildings') {
    return [
      { label: '通用建筑（可复用）', kind: 'building', items: bpForm.buildings.filter(b => !b.special) },
      { label: '特殊建筑（世界观地标）', kind: 'building', items: bpForm.buildings.filter(b => b.special) },
      { label: '道具', kind: 'prop', items: bpForm.props },
    ]
  }
  return []
})

const stepItems = computed(() => stepGroups.value.flatMap(g => g.items))
const stepTotal = computed(() => stepItems.value.length)
const stepReadyCount = computed(() => stepItems.value.filter(item => assetOf(item)?.status === 'ready').length)
const stepBusyCount = computed(() => stepItems.value.filter(item => item.busy).length)
const stepReadyPct = computed(() => stepTotal.value ? Math.round((stepReadyCount.value / stepTotal.value) * 100) : 0)
const stepGenerating = computed(() => stepBusyCount.value > 0)
const stepError = ref('')

function groupReady(group) {
  return group.items.filter(item => assetOf(item)?.status === 'ready').length
}

/** 蓝图项 → 素材（匹配 base key 或 _01 变体前缀，取第一张就绪的） */
function assetOf(item) {
  return assets.value.find(a => a.key === item.key && a.status === 'ready')
    || assets.value.find(a => (a.key === item.key || a.key?.startsWith(item.key + '_')) && a.status === 'ready')
}

function assetUrl(a) {
  return `${a.image_path}?v=${a.meta?.updatedAt ?? 0}`
}

function upsertAsset(asset) {
  if (!asset?.id) return
  const idx = assets.value.findIndex(a => a.id === asset.id)
  if (idx >= 0) assets.value.splice(idx, 1, asset)
  else assets.value.push(asset)
}

// 展示用：返回原始素材（含 pending / failed），交给 TownAssetThumb 区分「缺省」与「失败」
function npcAssetView(n, what) {
  const dto = initState.value?.wizardNpcs?.find(w => w.displayName === n.displayName)
  if (!dto) return null
  return (what === 'portrait' ? dto.portrait : dto.sprites?.[what]) || null
}

// 判定用：只有真的出图了才算就绪
function npcAsset(n, what) {
  const asset = npcAssetView(n, what)
  return asset?.status === 'ready' ? asset : null
}

function npcAssetOf(n, what) {
  const asset = npcAsset(n, what)
  return asset ? assetUrl(asset) : null
}

// ── 步骤控制 ──

const stepIndex = computed(() => STEP_LIST.findIndex(s => s.id === localStep.value))
const overallPct = computed(() => {
  if (localStep.value === 'done') return 100
  const idx = stepIndex.value
  if (idx < 0) return 0
  return Math.round((idx / (STEP_LIST.length - 1)) * 100)
})
const stepHint = computed(() => {
  const idx = STEP_LIST.findIndex(s => s.id === localStep.value)
  return idx >= 0 ? `第 ${idx + 1} 步，共 ${STEP_LIST.length} 步` : ''
})
const workingText = computed(() => {
  const s = initState.value?.status
  if (s === 'blueprint') return '正在解读世界观，规划素材与居民…'
  return 'AI 正在思考…'
})

// 生成素材阶段才展示的临时说明：地图（含布局预览）出现后不再出现
const wishNames = computed(() => new Map((initState.value?.blueprint?.behavior?.chapters?.wishes || []).map(w => [w.key, w.name])))
const lifeCustoms = computed(() => {
  const rules = initState.value?.blueprint?.behavior
  if (!rules) return []
  const customs = (rules.customs || []).map(c => {
    const site = rules.places.find(p => p.action === c.action)
    const item = [...bpForm.buildings, ...bpForm.props].find(b => b.key === site?.key)
    return item ? c.name + ' · ' + item.name + ' · ' + site.label : ''
  }).filter(Boolean)
  const needs = (rules.worldNeeds || []).map(n => {
    const site = rules.places.find(p => p.action === n.restore && (!n.placeKey || n.placeKey === p.key))
    const place = [...bpForm.buildings, ...bpForm.props].find(b => b.key === site?.key)
    if (!place) return ''
    const when = { morning: '清晨', day: '白天', evening: '傍晚', night: '夜里' }[n.restoreWhen] || ''
    return (n.group || '全镇') + ' · ' + n.name + ' · ' + when + '去' + place.name + (n.restoreLabel || site.label)
      + (n.taboo?.name ? ' · ' + n.taboo.name : '')
  }).filter(Boolean)
  const goods = rules.industry ? ['特产 · ' + rules.industry.material + ' → ' + rules.industry.product] : []
  const paths = rules.lifePaths
  const journey = []
  if (paths) {
    const job = paths.careers.find(c => c.key !== 'central_plaza') || paths.careers[0]
    if (job) journey.push([job.entry, job.skilled, job.master].join(' → '))
    const home = paths.household
    journey.push(home.bond === 'private' ? '各自起居' : home.name + ' · ' + home.label)
    journey.push('吃紧时 · ' + paths.livelihood.leanName, '宽裕时 · ' + paths.livelihood.prosperName)
  }
  const chapters = rules.chapters
  if (chapters) {
    const { family, town } = chapters
    if (paths?.household.bond !== 'private') journey.push(family.duty + '、' + family.other + ' · 一起改善' + family.project)
    const succession = { skill: '能者接班', mentor: '师徒相传', family: '同住家人接班', group: '同族接班', none: '不传店' }
    journey.push(town.charter + ' · ' + succession[town.succession])
  }
  const memory = rules.playerMemory
  if (memory) {
    const values = { promise: '信守约定', home: '照顾家人', craft: '传艺相助', trade: '扶持生计' }
    const sharing = { private: '只记在心里', household: '只告诉同住家人', friends: '只告诉家人和挚友', guild: '只告诉同门' }
    journey.push([memory.name, '看重' + values[memory.value], sharing[memory.sharing]].join(' · '))
  }
  const letters = Object.values(rules.invitations || {}).filter(r => r.enabled).map(r => r.name)
  if (letters.length) journey.push('居民邀约 · ' + letters.join('、'))
  return [...needs, ...customs, ...goods, ...journey]
})

function canJump(id) {
  // 已走过的步骤可回跳
  return stepIndex.value > STEP_LIST.findIndex(s => s.id === id)
}

let lastBpJson = ''
function syncBpForm(force = false) {
  if (addingTown.value) return
  const bp = initState.value?.blueprint
  if (!bp) return
  const json = JSON.stringify(bp)
  if (!force && json === lastBpJson) {
    // 内容没变也要保证步骤能往前走：蓝图就绪后不该停在配置步
    if (localStep.value === 'config' && !addingTown.value) localStep.value = 'groundList'
    return
  }
  lastBpJson = json
  bpForm.styleTags = generationStyleTags || bp.styleTags || DEFAULT_STYLE_TAGS
  const sections = [
    ['groundAssets', bp.groundAssets], ['roadAssets', bp.roadAssets],
    ['buildings', bp.buildings], ['props', bp.props], ['npcs', bp.npcs],
  ]
  for (const [key, incoming] of sections) {
    const cur = bpForm[key]
    bpForm[key] = (incoming || []).map(item => {
      // 按 key / displayName 原地合并：保留用户编辑中的 desc、busy、uid
      const match = item.key
        ? cur.find(c => c.key === item.key)
        : cur.find(c => c.displayName === item.displayName)
      if (match) {
        return Object.assign(match, item, { desc: match.desc ?? item.desc, uid: match.uid })
      }
      return { ...item }
    })
    attachUid(bpForm[key])
  }
  // 蓝图 = 最后一次保存的清单，此刻与表单一致，正好当作「没变化」的基准
  listBaselines.tiles = listSignature('tiles')
  listBaselines.buildings = listSignature('buildings')
  // 「再建一座」时停在配置步：上一次的清单与这次的新镇无关，等用户按下「生成蓝图」再往下走
  if (localStep.value === 'config' && !addingTown.value) localStep.value = 'groundList'
  refreshAssets()
}

async function refreshAssets() {
  try {
    const data = await api.fetchTownAssets()
    assets.value = data.assets || []
  } catch (err) {
    console.warn('[wizard] assets fetch failed:', err?.message)
  }
}

function buildGenerationSettingsPayload() {
  const payload = { styleTags: bpForm.styleTags || '', steps: {} }
  for (const step of GENERATION_STEPS) {
    const params = stepParams[step] || {}
    payload.steps[step] = {
      prefix: params.prefix ?? '',
      artist: params.artist ?? '@ebora',
      loras: selectedLoras(step),
      portraitLoras: !!params.portraitLoras,
    }
  }
  return payload
}

function applyGenerationSettings(raw) {
  if (!raw || typeof raw !== 'object') return
  generationStyleTags = typeof raw.styleTags === 'string' ? raw.styleTags : null
  if (generationStyleTags !== null) bpForm.styleTags = generationStyleTags || DEFAULT_STYLE_TAGS

  const savedSteps = raw.steps && typeof raw.steps === 'object' ? raw.steps : {}
  for (const step of GENERATION_STEPS) {
    const saved = savedSteps[step] && typeof savedSteps[step] === 'object' ? savedSteps[step] : {}
    const params = stepParams[step]
    if (saved.prefix !== undefined || saved.promptPrefix !== undefined) params.prefix = saved.prefix ?? saved.promptPrefix
    if (typeof saved.artist === 'string') params.artist = saved.artist
    if (Array.isArray(saved.loras)) {
      params.loras = saved.loras
        .filter(l => l && typeof l.path === 'string' && l.path.trim())
        .map(l => ({ ...l, weight: Number(l.weight ?? 1) }))
    }
    params.portraitLoras = saved.portraitLoras === true
  }
  // LoRA 全镇共享：老配置各步不一致时取第一个非空列表
  setSharedLoras(GENERATION_STEPS.map(step => stepParams[step].loras).find(list => list.length) || [])
}

const creationReady = ref(false), creationAvailable = ref(false), enablingCreation = ref(false), creationError = ref('')
async function enableCreation() {
  if (!creationAvailable.value || enablingCreation.value) return
  enablingCreation.value = true
  creationError.value = ''
  try {
    await api.updateTownSettings({ aiEnabled: true, aiImages: true })
    creationReady.value = true
  } catch (err) { creationError.value = err.message }
  finally { enablingCreation.value = false }
}
async function loadGenerationSettings() {
  try {
    const settings = await api.fetchTownSettings()
    creationAvailable.value = !!settings.aiAvailable
    creationReady.value = !!(settings.aiAvailable && settings.aiEnabled && settings.aiImages)
    applyGenerationSettings(settings?.generation)
    generationLoaded.value = true
  } catch (err) {
    creationError.value = err.message || '未能读取生成设置'
    console.warn('[wizard] generation settings load failed:', err?.message)
  }
}

function scheduleGenerationSettingsSave() {
  if (!generationLoaded.value) return
  if (generationSaveTimer) clearTimeout(generationSaveTimer)
  generationSaveTimer = setTimeout(saveGenerationSettings, 400)
}

async function saveGenerationSettings() {
  if (!generationLoaded.value) return
  if (generationSaving) {
    generationSavePending = true
    return
  }
  generationSaving = true
  try {
    await api.updateTownSettings({ generation: buildGenerationSettingsPayload() })
  } catch (err) {
    console.warn('[wizard] generation settings save failed:', err?.message)
  } finally {
    generationSaving = false
    if (generationSavePending) {
      generationSavePending = false
      saveGenerationSettings()
    }
  }
}

// ── 动作 ──

async function guard(fn) {
  if (busy.value) return
  busy.value = true
  try {
    return await fn()
  } catch (err) {
    if (localStep.value === 'config') creationError.value = err.message
    console.warn('[wizard]', err?.message)
    town.fetchInitState().catch(() => {})
  } finally {
    busy.value = false
    saveDraft()
    town.fetchInitState().catch(() => {})
  }
}

function start() {
  if (!creationReady.value) return stopAuto('请先开启小镇 AI 与配图。')
  creationError.value = ''
  return guard(async () => {
    await api.startTownInit({
      worldSettingId: form.worldSettingId,
      npcCount: form.npcCount,
      mapCols: form.mapSize,
      mapRows: form.mapSize,
    })
    // 新的 job 已经在跑，从这一刻起按普通流程往下推进
    addingTown.value = false
    localStep.value = 'working'
    saveDraft()
    await town.fetchInitState()
    syncBpForm()
  })
}

async function saveBlueprint() {
  await api.updateTownBlueprint({
    styleTags: bpForm.styleTags,
    groundAssets: bpForm.groundAssets,
    roadAssets: bpForm.roadAssets,
    buildings: bpForm.buildings,
    props: bpForm.props,
    npcs: bpForm.npcs,
  })
}

function selectedLoras(step) {
  return (stepParams[step]?.loras || []).filter(l => l.path).map(l => ({ ...l, weight: Number(l.weight ?? 1) }))
}

/** LoRA 是全镇共享的：四个步骤指向同一份列表，任一步增删都会同步到其它步骤 */
function setSharedLoras(list) {
  const next = (Array.isArray(list) ? list : []).filter(l => l && typeof l.path === 'string' && l.path.trim())
  for (const step of GENERATION_STEPS) stepParams[step].loras = next
}

/** 各步面板回传：prefix / 画师串 / 大立绘开关按步存，LoRA 写回共享列表 */
function applyStepPanel(step, next) {
  const params = stepParams[step]
  params.prefix = next.prefix ?? ''
  params.artist = next.artist ?? '@ebora'
  if (step === 'npcs' || step === 'player') params.portraitLoras = next.portraitLoras === true
  if (Array.isArray(next.loras)) setSharedLoras(next.loras)
}

function generationParams(step, { portrait = false } = {}) {
  const params = stepParams[step] || {}
  return {
    promptPrefix: params.prefix,
    artist: params.artist ?? '@ebora',
    loras: portrait && !params.portraitLoras ? [] : selectedLoras(step),
    portraitLoras: !!params.portraitLoras,
  }
}

async function genAssetItem(item, force = false) {
  const isTiles = localStep.value === 'tiles'
  const kind = isTiles
    ? (bpForm.groundAssets.some(g => g.uid === item.uid) ? 'ground' : 'road')
    : (bpForm.buildings.some(b => b.uid === item.uid) ? 'building' : 'prop')
  item.busy = true
  stepError.value = ''
  try {
    await saveBlueprint()
    const variants = Math.max(1, Math.min(3, item.variants || 1))
    const activeParams = generationParams(localStep.value)
    const loras = activeParams.loras
    const promptOverride = String(item.desc || '').trim() || undefined
    for (let v = 1; v <= variants; v++) {
      const suffix = variants > 1 ? String(v).padStart(2, '0') : ''
      const key = suffix ? `${item.key}_${suffix}` : item.key
      const name = suffix ? `${item.name} ${suffix}` : item.name
      const existing = assets.value.find(a => a.key === key)
      if (!force && existing?.status === 'ready') continue
      if (existing) {
        const regenerated = await api.regenerateTownAsset(existing.id, {
          desc: item.desc,
          styleTags: bpForm.styleTags,
          prompt: promptOverride,
          promptPrefix: activeParams.promptPrefix,
          loras,
          artist: activeParams.artist,
        })
        upsertAsset(regenerated.asset)
      } else {
        const created = await api.createTownAsset({
          kind,
          key,
          name,
          desc: item.desc,
          meta: {
            desc: item.desc,
            styleTags: bpForm.styleTags,
            promptOverride,
            promptPrefix: activeParams.promptPrefix,
            loras,
            artist: activeParams.artist,
            footprint: kind === 'building' || kind === 'prop' ? item.footprint || { w: 1, h: 1 } : undefined,
            special: kind === 'building' ? !!item.special : undefined,
            featureDescription: kind === 'building' ? item.featureDescription : undefined,
            businessKind: kind === 'building' ? item.businessKind : undefined,
            reusable: kind === 'building' ? !!item.reusable : undefined,
            maxInstances: kind === 'building' ? item.maxInstances : undefined,
            blocking: kind === 'prop' ? item.blocking : undefined,
            footprintKind: kind === 'prop' && item.footprint ? 'prop' : undefined,
          },
        })
        upsertAsset(created.asset)
      }
    }
    await refreshAssets()
  } catch (err) {
    stepError.value = `「${item.name}」生成失败：${err?.message || err}`
  } finally {
    item.busy = false
  }
}

async function generateAllStep() {
  await saveBlueprint()
  // 全量重生成：已就绪的也按当前提示词 / LoRA / 画幅重跑；串行不抢 ComfyUI，单项失败不中断后续
  for (const item of stepItems.value) {
    await genAssetItem(item, true)
  }
}

function nextFromAssetStep() {
  if (localStep.value === 'tiles') localStep.value = 'buildingList'
  else localStep.value = 'npcs'
}


async function confirmAssetList() {
  if (promptBusy.value) return
  const items = listGroups.value.flatMap(group => group.items)
  if (!items.some(item => item.name.trim())) {
    stepError.value = '清单里至少要保留一个名称'
    return
  }

  promptBusy.value = true
  stepError.value = ''
  try {
    const generationStep = listGenerationStep.value
    await saveBlueprint()
    const data = await api.generateTownAssetPrompts({ step: generationStep, styleTags: bpForm.styleTags })
    const byKey = new Map((data.prompts || []).map(p => [p.key, p]))
    const missing = []
    for (const item of items) {
      const prompt = byKey.get(item.key)?.prompt
      if (prompt) item.desc = prompt
      else missing.push(item.name)
    }
    if (missing.length) throw new Error(`这些素材缺少提示词：${missing.join('、')}`)
    listBaselines[generationStep] = listSignature(generationStep)
    localStep.value = generationStep
  } catch (err) {
    stepError.value = `提示词生成失败：${err?.message || err}`
  } finally {
    promptBusy.value = false
  }
}

/** 清单没变化：提示词已经是这份清单的产物，保存后直接进生成步（不重跑 LLM） */
async function goNextFromList() {
  if (promptBusy.value) return
  promptBusy.value = true
  stepError.value = ''
  try {
    const generationStep = listGenerationStep.value
    await saveBlueprint()
    localStep.value = generationStep
  } catch (err) {
    stepError.value = `进入下一步失败：${err?.message || err}`
  } finally {
    promptBusy.value = false
  }
}

/** 单项重出提示词：只让 LLM 重写这一项（按 key 过滤），结果直接覆盖 item.desc */
async function regenAssetPrompt(item) {
  if (item.promptBusy) return
  item.promptBusy = true
  stepError.value = ''
  try {
    await saveBlueprint()
    const data = await api.generateTownAssetPrompts({
      step: localStep.value,
      styleTags: bpForm.styleTags,
      keys: [item.key],
    })
    const prompt = (data.prompts || []).find(p => p.key === item.key)?.prompt
    if (!prompt) throw new Error('未返回提示词')
    item.desc = prompt
  } catch (err) {
    stepError.value = `「${item.name}」提示词生成失败：${err?.message || err}`
  } finally {
    item.promptBusy = false
  }
}

function addAssetItem(kind) {
  const nextKey = (prefix) => {
    const all = [...bpForm.groundAssets, ...bpForm.roadAssets, ...bpForm.buildings, ...bpForm.props]
    let i = all.length + 1
    let key
    do { key = `${prefix}_${i++}` } while (all.some(row => row.key === key))
    return key
  }
  if (kind === 'ground') bpForm.groundAssets.push({ key: nextKey('ground'), name: '新地砖', desc: '', variants: 1 })
  else if (kind === 'road') bpForm.roadAssets.push({ key: nextKey('road'), name: '新道路', desc: '', variants: 1 })
  else if (kind === 'building') bpForm.buildings.push({ key: nextKey('building'), name: '新建筑', desc: '', reusable: true, maxInstances: 2, footprint: { w: 3, h: 2 }, special: false })
  else if (kind === 'prop') bpForm.props.push({ key: nextKey('prop'), name: '新道具', desc: '', footprint: { w: 1, h: 1 }, blocking: true })
}

function removeAssetItem(kind, item) {
  const removeAt = (list) => {
    const index = list.findIndex(row => row.uid === item.uid)
    if (index >= 0) list.splice(index, 1)
  }
  if (kind === 'ground') removeAt(bpForm.groundAssets)
  else if (kind === 'road') removeAt(bpForm.roadAssets)
  else if (kind === 'building') removeAt(bpForm.buildings)
  else if (kind === 'prop') removeAt(bpForm.props)
}

// ── 居民步 ──

async function regenRoster() {
  rosterBusy.value = true
  try {
    await saveBlueprint()
    await api.regenerateTownNpcRoster(npcSlider.value)
    await town.fetchInitState()
    syncBpForm()
    npcSlider.value = bpForm.npcs.length || npcSlider.value
  } catch (err) {
    console.warn('[wizard] roster regen failed:', err?.message)
  } finally {
    rosterBusy.value = false
  }
}

async function commitNpcs() {
  commitBusy.value = true
  try {
    await saveBlueprint()
    await api.commitTownWizardNpcs()
    await town.fetchInitState()
  } catch (err) {
    console.warn('[wizard] commit npcs failed:', err?.message)
    stopAuto(err?.message || '居民建档失败')
  } finally {
    commitBusy.value = false
  }
}

async function regenNpcPersonaCard(n) {
  if (n.personaBusy) return
  n.personaBusy = true
  try {
    // 已建档的居民：commit 不会重掷，需要显式再掷一次；首次建档则由 commit 按一句话人设直接生成
    const committed = (initState.value?.wizardNpcs || []).some(w => w.displayName === n.displayName)
    await saveBlueprint()
    await api.commitTownWizardNpcs()
    await town.fetchInitState()
    const npcId = (initState.value?.npcIds || [])[bpForm.npcs.indexOf(n)]
    if (!npcId) throw new Error('居民未建档')
    if (committed) await api.regenerateTownNpcPersonaCard(npcId, { brief: n.brief || '', worldHint: bpForm.styleTags || '' })
    await town.fetchInitState()
  } catch (err) {
    console.warn('[wizard] npc persona regen failed:', err?.message)
  } finally {
    n.personaBusy = false
  }
}

async function generateNpcImages(target = null) {
  if (npcImagesBusy.value || document.hidden) return
  const token = autoToken
  const stopped = () => token !== autoToken || document.hidden || unmounted || !modalVisible.value
  const force = target ? npcImagesReady(target) : !autoRun.value && allNpcReady.value
  assetsBusy.value = !target
  generatingNpc.value = target
  autoNotice.value = ''
  try {
    await saveBlueprint()
    if (stopped()) return
    const { wizardNpcs } = await api.commitTownWizardNpcs()
    let firstFailure = ''
    for (const n of target ? [target] : bpForm.npcs) {
      if (stopped()) break
      const npc = wizardNpcs?.find(row => row.displayName === n.displayName)
      if (!npc) throw new Error(`「${n.displayName}」的人格卡未建档`)
      generatingNpc.value = n
      try {
        const result = await api.generateTownNpcAssetSet(npc.id, {
          ...generationParams('npcs'), styleTags: bpForm.styleTags || '', force, refreshAppearance: true,
        })
        if (!result.spriteReady) throw new Error('小人生成失败，请重试补齐图片。')
      } catch (err) {
        if (target || err?.status === 403 || err?.code === 'TOWN_ASSET_STALE') throw err
        firstFailure ||= `「${n.displayName}」${err?.message || '图片生成失败'}`
      }
      await town.fetchInitState()
      await refreshAssets()
    }
    if (firstFailure && !stopped()) stopAuto(firstFailure)
  } catch (err) {
    console.warn('[wizard] npc assets failed:', err?.message)
    if (!stopped()) stopAuto(err?.message || '居民图片生成失败')
    await town.fetchInitState().catch(() => {})
    await refreshAssets()
  } finally {
    generatingNpc.value = null
    assetsBusy.value = false
  }
}

function personaRows(value = '') {
  const lines = String(value || '').split(/\r?\n/)
  const estimated = lines.reduce((sum, line) => sum + Math.max(1, Math.ceil([...line].length / 34)), 0)
  return Math.max(14, Math.min(32, estimated + 2))
}

function npcAssetLabel(what) {
  if (what === 'asset') return '重绘此图'
  if (what === 'portrait') return '重绘立绘'
  if (what === 'down') return '重绘正面'
  if (what === 'up') return '重绘背面'
  return '重绘此图'
}

async function regenerateManagedAsset(asset) {
  const context = manager.context || { type: 'asset' }
  if (context.type === 'npc') {
    await saveBlueprint()
    await api.commitTownWizardNpcs()
    const npcId = (initState.value?.npcIds || [])[bpForm.npcs.indexOf(context.npc)]
    if (!npcId) throw new Error('人格卡未建档')
    const baseParams = { ...generationParams('npcs', { portrait: context.what === 'portrait' }), styleTags: bpForm.styleTags || '', force: true }
    if (context.what === 'portrait') {
      const data = await api.generateTownNpcPortrait(npcId, baseParams)
      await town.fetchInitState()
      await refreshAssets()
      return data.asset
    }
    await api.generateTownNpcSprites(npcId, { ...baseParams, loras: generationParams('npcs').loras, direction: context.what })
    await town.fetchInitState()
    await refreshAssets()
    return npcAsset(context.npc, context.what)
  }
  if (context.type === 'player') {
    let data
    if (context.what === 'portrait') {
      data = await api.regenerateTownPlayerPortrait({
        ...generationParams('player', { portrait: true }),
        styleTags: bpForm.styleTags || '',
      })
    } else {
      data = await api.regenerateTownPlayerSprite(context.what, {
        ...generationParams('player'),
        styleTags: bpForm.styleTags || '',
      })
    }
    applyPlayerKit(data.kit)
    await town.fetchInitState()
    await refreshAssets()
    // 单张重绘只回这一张：另外两张若在服务器上已经不存在（重建世界 / 素材被删），就地补回来
    fillMissingPlayerKit()
    return context.what === 'portrait' ? data.kit?.portrait : data.kit?.sprites?.[context.what]
  }
  const data = await api.regenerateTownAsset(asset.id, {})
  upsertAsset(data.asset)
  await refreshAssets()
  return data.asset
}

function openAssetManager(asset, title = '', context = null) {
  if (!asset || asset.status !== 'ready') return
  manager.asset = asset
  manager.title = title || `「${asset.name}」图片管理`
  manager.context = context
  manager.open = true
}

function openNpcManager(n, what) {
  const asset = npcAsset(n, what)
  if (!asset) return
  const label = what === 'portrait' ? '立绘' : what === 'down' ? '正面小人' : '背面小人'
  openAssetManager(asset, `${n.displayName} · ${label} · 图片管理`, { type: 'npc', npc: n, what })
}

function openPlayerManager(what) {
  const asset = what === 'portrait' ? playerKit.portraitAsset : playerKit.spriteAssets?.[what]
  if (!asset) return
  const label = what === 'portrait' ? '立绘' : what === 'down' ? '正面小人' : '背面小人'
  openAssetManager(asset, `我 · ${label} · 图片管理`, { type: 'player', what })
}

function onManagerUpdated(asset) {
  if (asset?.status === 'ready') upsertAsset(asset)
  town.fetchInitState().catch(() => {})
}

// ── 布图 / 玩家 / 开镇 ──

async function startTownPlanning() {
  if (localStep.value !== 'town') localStep.value = 'town'
  // localStep watcher may already own the first request; this call becomes a no-op then.
  const status = initState.value?.status
  if (status === 'confirm' || status === 'done' || layoutBusy.value) return
  await genLayout()
}
async function genLayout() {
  if (layoutBusy.value) return
  layoutBusy.value = true
  try {
    await api.generateTownLayout()
    await town.fetchInitState()
    if (initState.value?.status === 'confirm') {
      await town.refreshDraftPreview()
    }
  } catch (err) {
    console.warn('[wizard] layout failed:', err?.message)
  } finally {
    layoutBusy.value = false
  }
}

function reroll() {
  guard(async () => {
    await api.rerollTownLayout()
    await town.refreshDraftPreview()
  })
}

async function genPlayerKit() {
  playerBusy.value = true
  try {
    const data = await api.regenerateTownPlayerKit({
      // 小人要拿完整 LoRA；只有大立绘由 portraitLoras 决定是否套用
      ...generationParams('player'),
    })
    applyPlayerKit(data.kit)
  } catch (err) {
    console.warn('[wizard] player kit failed:', err?.message)
  } finally {
    playerBusy.value = false
  }
}

function applyPlayerKit(kit) {
  if (!kit) return
  playerKit.down = kit.sprites?.down?.status === 'ready' ? assetUrl(kit.sprites.down) : null
  playerKit.downId = kit.sprites?.down?.id ?? null
  playerKit.up = kit.sprites?.up?.status === 'ready' ? assetUrl(kit.sprites.up) : null
  playerKit.upId = kit.sprites?.up?.id ?? null
  playerKit.portrait = kit.portrait?.status === 'ready' ? assetUrl(kit.portrait) : null
  playerKit.portraitId = kit.portrait?.id ?? null
  playerKit.spriteAssets = {
    down: kit.sprites?.down?.status === 'ready' ? kit.sprites.down : null,
    up: kit.sprites?.up?.status === 'ready' ? kit.sprites.up : null,
  }
  playerKit.portraitAsset = kit.portrait?.status === 'ready' ? kit.portrait : null
}

function confirmInit() {
  return guard(async () => {
    await api.confirmTownInit()
    draftCompleted = true
    clearDraft()
    await town.fetchInitState()
    localStep.value = 'done'
  })
}

function finish() {
  stopAuto()
  appliedOnClose = true
  modalVisible.value = false
}

function tryClose() {
  stopAuto()
  saveDraft()
  modalVisible.value = false
}

//  自动推进：从当前步一路推进到开镇完成，可随时暂停 / 继续 

const AUTO_MAX_TRIES = 10
let autoToken = 0
let autoLastStep = null
let autoTries = 0

function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)) }

function stopAuto(notice = '') {
  const wasRunning = autoRun.value
  autoRun.value = false
  autoToken += 1
  if (notice) autoNotice.value = notice
  else if (wasRunning) autoNotice.value = ''
}

function toggleAuto() {
  if (autoRun.value) {
    stopAuto()
    autoNotice.value = '已暂停，点「自动推进」接着跑'
    return
  }
  autoNotice.value = ''
  autoLastStep = null
  autoTries = 0
  autoRun.value = true
  autoLoop()
}

/** 有前排动作在跑时先让路，避免并发堆叠 */
function autoBusy() {
  return busy.value || promptBusy.value || commitBusy.value || npcImagesBusy.value
    || playerBusy.value || layoutBusy.value || rosterBusy.value || stepGenerating.value
}

function autoState() {
  return {
    step: localStep.value,
    status: addingTown.value && localStep.value === 'config' ? 'idle' : (initState.value?.status || ''),
    addingTown: addingTown.value,
    hasBlueprint: !!initState.value?.blueprint,
    listCanSkip: listCanSkip.value,
    stepReady: stepReadyCount.value,
    stepTotal: stepTotal.value,
    npcCount: bpForm.npcs.length,
    personaReady: personaReadyCount.value,
    npcImagesReady: npcReadyCount.value,
    playerReady: playerKitReady.value,
    error: stepError.value
      || (!addingTown.value && initState.value?.status === 'failed' ? (initState.value?.error || '生成失败') : ''),
  }
}

/** 素材步只补缺的那些，不把已经满意的图重画一遍 */
async function autoGenerateStep() {
  await saveBlueprint()
  for (const item of stepItems.value) {
    if (item.busy) continue
    if (assetOf(item)?.status === 'ready') continue
    await genAssetItem(item, false)
  }
}

function autoNextStep() {
  if (localStep.value === 'npcs') localStep.value = 'player'
  else nextFromAssetStep()
}

async function runAutoAction(decision) {
  switch (decision.action) {
    case AUTO_ACTION.SYNC:
      addingTown.value = false
      syncBpForm()
      // syncBpForm 可能因为蓝图内容没变而早退，这里兜底把步骤切过去（包括刷新后停在 working 的情况）
      if (initState.value?.blueprint && (localStep.value === 'config' || localStep.value === 'working')) {
        localStep.value = 'groundList'
      }
      return true
    case AUTO_ACTION.START:
      await start()
      return true
    case AUTO_ACTION.LIST_PROMPTS:
      await confirmAssetList()
      return true
    case AUTO_ACTION.NEXT_FROM_LIST:
      await goNextFromList()
      return true
    case AUTO_ACTION.GENERATE_ASSETS:
      await autoGenerateStep()
      return true
    case AUTO_ACTION.NEXT_STEP:
      autoNextStep()
      return true
    case AUTO_ACTION.COMMIT_NPCS:
      await commitNpcs()
      return true
    case AUTO_ACTION.GEN_NPC_ASSETS:
      await generateNpcImages()
      return true
    case AUTO_ACTION.GEN_PLAYER:
      await refreshPlayerKit()
      return true
    case AUTO_ACTION.PLAN_TOWN:
      await startTownPlanning()
      return true
    case AUTO_ACTION.CONFIRM:
      await confirmInit()
      return true
    case AUTO_ACTION.DONE:
      stopAuto('小镇已创建完成，点「进入小镇」即可入园')
      return false
    case AUTO_ACTION.STOP:
      stopAuto(decision.reason || '自动推进已停止')
      return false
    default:
      return false
  }
}

async function autoLoop() {
  const token = ++autoToken
  while (autoRun.value && token === autoToken) {
    if (autoBusy()) { await sleep(800); continue }
    const decision = resolveAutoAction(autoState())
    // 纯等待（后端还在跑）不记失败次数，免得长任务被误判成卡死
    if (decision.action === AUTO_ACTION.WAIT) { await sleep(1200); continue }
    const step = localStep.value
    if (step !== autoLastStep) { autoLastStep = step; autoTries = 0; stepError.value = '' }
    else autoTries += 1
    if (autoTries > AUTO_MAX_TRIES) {
      stopAuto('这一步自动推进卡住了，先手动确认一下再继续')
      break
    }
    let acted = false
    try {
      acted = await runAutoAction(decision)
    } catch (err) {
      console.warn('[wizard auto]', err?.message)
    }
    if (!autoRun.value || token !== autoToken) break
    await sleep(acted ? 500 : 1000)
  }
}

/** 以服务器为准同步「我」的三张素材：清掉跨世界 / 已被删除留下的幽灵缩略图 */
async function syncPlayerKit() {
  try {
    applyPlayerKit(await api.fetchTownPlayerKit())
  } catch { /* 网络抖动：沿用本地已有状态 */ }
}

/** 只补缺的那几张（立绘 / 正面 / 背面），已有的不动：单张重绘不会连带重画掉另外两张 */
async function fillMissingPlayerKit() {
  if (playerBusy.value) return
  const missing = []
  if (!playerKit.spriteAssets?.down) missing.push('down')
  if (!playerKit.spriteAssets?.up) missing.push('up')
  if (!playerKit.portraitAsset) missing.push('portrait')
  if (missing.length === 0) return
  playerBusy.value = true
  try {
    for (const what of missing) {
      try {
        const data = what === 'portrait'
          ? await api.regenerateTownPlayerPortrait({
            ...generationParams('player', { portrait: true }), styleTags: bpForm.styleTags || '',
          })
          : await api.regenerateTownPlayerSprite(what, {
            ...generationParams('player'), styleTags: bpForm.styleTags || '',
          })
        applyPlayerKit(data.kit)
      } catch (err) {
        console.warn(`[wizard] player ${what} failed:`, err?.message)
      }
    }
  } finally {
    playerBusy.value = false
  }
}

/** 进「我」这一步（含首次挂载）：先同步服务器，再把缺的补上 */
async function refreshPlayerKit() {
  await syncPlayerKit()
  await fillMissingPlayerKit()
}

let pollTimer = null
function startPolling() {
  stopPolling()
  pollTimer = setInterval(async () => {
    try {
      await town.fetchInitState()
    } catch { /* 网络抖动忽略 */ }
  }, 2500)
}
function stopPolling() {
  if (pollTimer) { clearInterval(pollTimer); pollTimer = null }
}

// 蓝图到位后同步表单
watch(() => initState.value?.blueprint, (bp) => {
  if (!bp || !draftReady.value || addingTown.value) return
  if (JSON.stringify(bp) === lastBpJson) return
  syncBpForm()
  // 刷新后停在「AI 正在思考」时，蓝图一到就把它送进清单步
  if (localStep.value === 'working') localStep.value = 'groundList'
})
watch([() => bpForm.styleTags, stepParams], scheduleGenerationSettingsSave, { deep: true })
watch(localStep, (v) => {
  if (!draftReady.value) return
  // 地皮清单/建筑清单与各自生成步骤独立，切换时不会重建提示词
  // 「我」这一步先落一次服务器状态再补缺：本地可能还留着上一次世界 / 已删素材的缩略图
  if (v === 'player') refreshPlayerKit()
  if (v === 'town' && initState.value?.status !== 'confirm' && !layoutBusy.value) genLayout()
})

watch(() => initState.value?.status, (s) => {
  if (s === 'confirm' && localStep.value === 'town') {
    town.refreshDraftPreview().catch(() => {})
  }
})

function pauseHiddenWizard() {
  if (!document.hidden) return
  if (npcImagesBusy.value) stopAuto('居民生图已暂停。已生成的图片会保留，回到小镇后可继续补齐。')
  else if (autoRun.value) stopAuto('已暂停。回到前台后可继续自动推进。')
}
onMounted(async () => {
  document.addEventListener('visibilitychange', pauseHiddenWizard)
  draftKey = townInitDraftKey(town.snapshot)
  let draft = null
  try { draft = readTownInitDraft(localStorage, draftKey) } catch { /* 浏览器可能禁用存储 */ }
  await loadGenerationSettings()
  try {
    const worlds = await api.getWorldSettings()
    const list = (worlds.list || worlds.worlds || worlds || [])
      .filter(w => w && w.id != null)
      .map(w => ({ label: w.name, value: w.id }))
    worldOptions.value = [{ label: '（跟随当前激活世界观）', value: null }, ...list]
  } catch { /* 列表拉不到就用默认项 */ }
  try {
    const lf = await api.fetchLorasFiles()
    // 与人物详情卡一致：提交 ComfyUI 的值是 file.name，不是本机绝对路径。
    loraFiles.value = (lf.files || []).map(f => {
      const name = typeof f === 'string' ? f : (f.name || f.path || '')
      return { path: name, label: name }
    }).filter(f => f.path)
  } catch { /* LoRA 列表拉不到就不启用 */ }

  await town.fetchInitState().catch(() => {})
  if (unmounted) return
  const s = initState.value?.status
  if (draft && !draft.addingTown && s === 'done') {
    clearDraft()
    draft = null
  }
  if (draft) {
    Object.assign(form, draft.form)
    Object.assign(bpForm, draft.bpForm)
    for (const step of GENERATION_STEPS) Object.assign(stepParams[step], draft.stepParams[step] || {})
    Object.assign(listBaselines, draft.listBaselines)
    npcSlider.value = draft.npcSlider ?? form.npcCount
    addingTown.value = !!draft.addingTown
    lastBpJson = draft.lastBpJson || ''
    uidSeq = draft.uidSeq || 1
    localStep.value = draft.localStep
    if (!addingTown.value && localStep.value === 'working' && initState.value?.blueprint) {
      syncBpForm()
      localStep.value = 'groundList'
    }
    autoNotice.value = '已恢复上次暂存进度，可继续操作或开启自动推进'
    restoreNoticeTimer = setTimeout(() => {
      if (autoNotice.value === '已恢复上次暂存进度，可继续操作或开启自动推进') autoNotice.value = ''
      restoreNoticeTimer = null
    }, 5000)
    await refreshAssets()
    if (localStep.value === 'town' && s === 'confirm') await town.refreshDraftPreview().catch(() => {})
  } else {
  // 断点续跑：从已完成程度恢复到对应步骤
  // 「再建一座」不续跑：上一次的完成态/布图预览属于另一座镇，直接停在配置步。
  if (addingTown.value && (s === 'done' || s === 'confirm')) {
    localStep.value = 'config'
  } else {
    if (s === 'blueprint') localStep.value = 'working'
    else syncBpForm()
    if (s === 'confirm') {
      await town.refreshDraftPreview().catch(() => {})
      localStep.value = 'town'
    } else if (s === 'layout_pending') {
      localStep.value = 'town'
    } else if (s === 'done') {
      localStep.value = 'done'
    } else if ((initState.value?.npcIds || []).length > 0) {
      localStep.value = 'npcs'
    } else if (s === 'batch_pending') {
      localStep.value = 'npcs'
    }
  }
  }
  if (unmounted) return
  draftReady.value = true
  saveDraft()
  window.addEventListener('pagehide', saveDraft)
  startPolling()
  refreshPlayerKit()
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', pauseHiddenWizard)
  if (restoreNoticeTimer) clearTimeout(restoreNoticeTimer)
  unmounted = true
  saveDraft()
  window.removeEventListener('pagehide', saveDraft)
  stopAuto()
  stopPolling()
  if (generationSaveTimer) {
    clearTimeout(generationSaveTimer)
    generationSaveTimer = null
    saveGenerationSettings()
  }
})
</script>

<style scoped>
.wiz-overall-progress {
  height: 4px;
  background: rgba(240, 236, 232, 0.9);
  border-radius: 999px;
  width: 80px;
  flex-shrink: 0;
  overflow: hidden;
}

.wiz-overall-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), #eda094);
  border-radius: 999px;
  transition: width 0.4s ease;
}

.wiz-town-loading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--text-secondary);
  padding: 20px 0;
  justify-content: center;
}

.wiz-title { font-size: 16px; font-weight: 700; color: var(--text-bright); }
.wiz-step-hint { flex: 1; font-size: 11px; color: var(--text-secondary); }
.wiz-auto-btn { flex-shrink: 0; }
.wiz-auto-notice {
  margin: 0 14px 8px;
  padding: 7px 10px;
  border-radius: 10px;
  background: rgba(124, 176, 116, 0.12);
  border: 1px solid rgba(124, 176, 116, 0.28);
  color: color-mix(in srgb, var(--text-primary) 65%, var(--success));
  font-size: 12px;
  line-height: 1.5;
  text-align: center;
}


.wiz-alpha-banner {
  margin: 2px 12px 10px;
  padding: 9px 12px;
  border-radius: 12px;
  background: #fff7ef;
  border: 1px solid rgba(224, 123, 108, 0.22);
  color: #96705b;
  font-size: 12px;
  line-height: 1.6;
  text-align: center;
}

.wiz-inner {
  flex: 1;
  min-height: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.wiz-steps-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px 10px;
  border-bottom: 1px solid var(--glass-border);
}
.wiz-steps {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  flex: 1;
}

.wiz-step {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: var(--text-secondary);
  background: color-mix(in srgb, var(--bg-primary) 90%, transparent);
  border-radius: 999px;
  padding: 3px 10px;
  cursor: default;
  transition: all 0.25s ease;
}

.wiz-step-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
}

.wiz-step.is-active {
  background: rgba(224, 123, 108, 0.16);
  color: var(--accent-hover);
  font-weight: 700;
  transform: scale(1.04);
}

.wiz-step.is-active .wiz-step-dot { background: var(--accent); color: #fff; }
.wiz-step.is-done { opacity: 0.7; cursor: pointer; }
.wiz-step.is-done:hover { background: rgba(224, 123, 108, 0.1); }
.wiz-step.is-done .wiz-step-dot { background: rgba(124, 176, 116, 0.5); color: #fff; }

.wiz-body {
  container: town-wizard / inline-size;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  /* 只纵向滚动：窄窗口下内容自适应换行，不再出现横向滚动条 */
  overflow-x: hidden;
  padding: 12px 14px 18px;
}

.wiz-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.7; margin: 0 0 12px; }

.wiz-split {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
  align-items: start;
}

/* 按正文扣除内衬和滚动条后的宽度分栏，只有独占一列时才吸顶。 */
.wiz-split :deep(.prompt-panel) { width: 100%; }
@container town-wizard (width > 640px) {
  .wiz-split { grid-template-columns: 232px minmax(0, 1fr); }
  .wiz-split :deep(.prompt-panel) { position: sticky; top: 0; }
}

.wiz-right {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.wiz-field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
.wiz-label { font-size: 12px; color: var(--text-primary); }
.wiz-duty { display: block; font-size: 12px; color: var(--town-paper-ink); overflow-wrap: anywhere; }

/* 拉条 */
.wiz-slider-row { display: flex; align-items: center; gap: 12px; }
.wiz-slider {
  flex: 1;
  -webkit-appearance: none;
  appearance: none;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--accent) var(--fill, 40%), rgba(240, 236, 232, 0.95) var(--fill, 40%));
  outline: none;
  cursor: pointer;
}
.wiz-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #fff;
  border: 3px solid var(--accent);
  box-shadow: 0 2px 8px rgba(54, 42, 38, 0.25);
  cursor: grab;
  transition: transform 0.15s ease;
}
.wiz-slider::-webkit-slider-thumb:hover { transform: scale(1.12); }
.wiz-slider-num {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent-hover);
  min-width: 42px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

/* 全局风格输入 */
.wiz-global-style {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: rgba(224, 123, 108, 0.06);
  border: 1px dashed rgba(224, 123, 108, 0.35);
  border-radius: 12px;
  padding: 10px 12px;
  margin-bottom: 14px;
}

.wiz-style-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.wiz-style-tag {
  flex-shrink: 0;
  font-size: 10px;
  padding: 1px 8px;
  border-radius: 999px;
  background: rgba(224, 123, 108, 0.14);
  color: var(--accent-hover);
  white-space: nowrap;
}
.wiz-style-tag.is-now { background: rgba(124, 176, 116, 0.16); color: color-mix(in srgb, var(--text-primary) 65%, var(--success)); }
.wiz-style-hint { margin: 0; font-size: 11px; line-height: 1.5; color: var(--text-secondary); }

.wiz-list-purpose { flex: 1 0 100%; order: 1; }
.wiz-list-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  margin-bottom: 6px;
}
.wiz-list-name { flex: 1; min-width: 140px; }
.wiz-list-size { width: 84px; flex: 0 0 auto; }
.wiz-list-desc { flex: 1; min-width: 0; }
.wiz-list-back { margin-bottom: 8px; }
.wiz-asset-ops-column {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: stretch;
}
.wiz-section { margin-bottom: 14px; }
.wiz-section-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}
.wiz-section-count { color: var(--text-secondary); font-weight: 400; }

.wiz-asset-grid { display: flex; flex-direction: column; gap: 8px; }

.wiz-asset-card {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--side-panel-surface);
  border-radius: 12px;
  padding: 8px 10px;
  animation: wiz-pop-in 0.35s cubic-bezier(0.34, 1.4, 0.64, 1) backwards;
  transition: box-shadow 0.2s ease;
}

.wiz-asset-card.is-ready { box-shadow: inset 0 0 0 1.5px rgba(124, 176, 116, 0.35); }

@keyframes wiz-pop-in {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.wiz-asset-thumb {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  background: #fbf8f3;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.wiz-asset-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  image-rendering: pixelated;
  animation: wiz-img-in 0.4s cubic-bezier(0.34, 1.4, 0.64, 1);
}

@keyframes wiz-img-in {
  from { opacity: 0; transform: scale(0.6) rotate(-4deg); }
  to { opacity: 1; transform: scale(1) rotate(0); }
}

/* 只有该居民真的在生成素材时才出现的小徽标，不铺满、不遮挡已有立绘 */
.wiz-asset-state {
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.86);
  box-shadow: 0 2px 8px rgba(54, 42, 38, 0.14);
}
.wiz-asset-state .wiz-asset-state-icon { display: inline-block; font-size: 15px; line-height: 1; animation: wiz-spin 1.1s linear infinite; }
@keyframes wiz-spin { to { transform: rotate(360deg); } }

.wiz-asset-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.wiz-asset-name { font-size: 12px; font-weight: 700; color: var(--text-bright); display: flex; align-items: center; gap: 6px; }

.wiz-badge {
  font-size: 9px;
  font-weight: 400;
  padding: 1px 7px;
  border-radius: 999px;
}
.wiz-badge.is-特殊 { background: rgba(224, 123, 108, 0.14); color: var(--accent-hover); }
.wiz-badge.is-通用 { background: rgba(124, 176, 116, 0.16); color: #5c8a52; }
.wiz-badge.is-可阻挡 { background: rgba(140, 130, 190, 0.14); color: #6a5f9e; }

.wiz-asset-ops { flex-shrink: 0; }

.wiz-progress { display: flex; align-items: center; gap: 10px; margin: 10px 0; }
.wiz-progress-bar {
  flex: 1;
  height: 10px;
  background: rgba(240, 236, 232, 0.95);
  border-radius: 999px;
  overflow: hidden;
}
.wiz-progress-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
  transition: width 0.5s ease;
}
.wiz-progress-fill.is-shimmer {
  background-image: linear-gradient(110deg, var(--accent) 30%, #eda094 45%, var(--accent) 60%);
  background-size: 200% 100%;
  animation: wiz-shimmer 1.6s linear infinite;
}
@keyframes wiz-shimmer { to { background-position: -200% 0; } }
.wiz-progress-text { font-size: 12px; color: var(--text-secondary); min-width: 52px; text-align: right; }

.wiz-error {
  font-size: 12px;
  color: #c0564a;
  background: rgba(192, 86, 74, 0.08);
  border-radius: 10px;
  padding: 8px 12px;
  margin: 10px 0;
}

.wiz-actions { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; margin-top: 12px; }
.wiz-actions.is-column { flex-direction: column; align-items: stretch; }
.wiz-go { align-self: flex-end; margin-top: 8px; }

/* 居民卡 */
.wiz-npc-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }

.wiz-npc-card {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  background: #fbf8f3;
  border-radius: 14px;
  padding: 12px;
  animation: wiz-pop-in 0.35s cubic-bezier(0.34, 1.4, 0.64, 1) backwards;
  align-items: stretch;
}

.wiz-npc-footer {
  flex-basis: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

.wiz-npc-footer :deep(.ls-btn--sm) {
  height: 30px;
  min-height: 30px;
}

.wiz-npc-portrait {
  position: relative;
  width: 170px;
  min-width: 170px;
  height: 280px;
  border-radius: 10px;
  background: #fbf8f3;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.wiz-portrait-thumb {
  width: 100%;
  height: 100%;
}
.wiz-npc-portrait img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: bottom;
  animation: wiz-img-in 0.4s cubic-bezier(0.34, 1.4, 0.64, 1);
}

.wiz-npc-form { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.wiz-npc-form .wiz-label { color: var(--town-paper-muted); }

@container town-wizard (max-width: 640px) {
  .wiz-npc-form { flex-basis: 100%; }
  .wiz-npc-portrait { width: 100%; min-width: 0; height: 200px; }
}

.wiz-npc-sprite { width: 48px; height: 62px; }
.wiz-npc-line { display: flex; gap: 6px; }
.wiz-npc-line .is-name { flex: 1; }
.wiz-npc-line .is-job { width: 80px; }

.wiz-npc-sprites { display: flex; gap: 6px; align-items: flex-end; }

/* 画框由 TownAssetThumb 自己描边（悬停珊瑚色也走组件），这里只留底色 */
.wiz-npc-sprite {
  width: 40px;
  height: 52px;
  border-radius: 8px;
  background: #fbf8f3;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
}
.wiz-npc-sprite img { width: 100%; height: 100%; object-fit: contain; object-position: bottom; image-rendering: pixelated; }
.wiz-npc-sprite.is-portrait img { image-rendering: auto; }
.wiz-npc-sprite span { color: #cfc4b4; font-size: 14px; padding-bottom: 6px; }

.wiz-player-kit {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 4fr);
  gap: 12px;
  align-items: start;
}

/* 立绘预览：拉高画框（900×1600 竖图在矮框里 contain 后只剩中间一小条） */
.wiz-player-portrait { min-height: 420px; }
.wiz-player-image { width: 100%; height: 140px; border-radius: 12px; background: #fbf8f3; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; cursor: pointer; }
.wiz-player-image.is-portrait { height: 100%; min-height: 420px; }
.wiz-player-image img { width: 100%; height: 100%; object-fit: contain; object-position: bottom; image-rendering: pixelated; }
.wiz-player-image.is-portrait img { image-rendering: auto; }
.wiz-player-empty {
  height: 100%;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fbf8f3;
  border-radius: 12px;
}
.wiz-player-sprites { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
/* 按钮是 nowrap，窄列里会溢出叠到相邻列：限宽并允许换行兜底 */
.wiz-player-kit :deep(.ls-btn) { max-width: 100%; white-space: normal; word-break: break-word; }

.wiz-working {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--text-secondary);
}

.wiz-working-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  animation: wiz-pulse 1.2s ease-in-out infinite;
}

@keyframes wiz-pulse {
  0%, 100% { opacity: 0.3; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.15); }
}

/* 步骤切换动画 */
.wiz-customs { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-bottom: 12px; color: var(--text-secondary); font-size: var(--fs-xs); line-height: 1.65; }
.wiz-slide-enter-active { transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.34, 1.3, 0.64, 1); }
.wiz-slide-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.wiz-slide-enter-from { opacity: 0; transform: translateX(24px); }
.wiz-slide-leave-to { opacity: 0; transform: translateX(-16px); }

/* 列表 pop 动画 */
.wiz-pop-enter-active { transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.34, 1.4, 0.64, 1); }
.wiz-pop-leave-active { transition: opacity 0.15s ease; position: absolute; }
.wiz-pop-enter-from { opacity: 0; transform: scale(0.9); }
.wiz-pop-leave-to { opacity: 0; }

.wiz-fade-enter-active, .wiz-fade-leave-active { transition: opacity 0.25s ease; }
.wiz-fade-enter-from, .wiz-fade-leave-to { opacity: 0; }

/* 图片编辑弹窗 */
.wiz-editor-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wiz-editor-panel {
  width: min(560px, calc(100vw - 40px));
  max-height: min(88vh, 780px);
  overflow-y: auto;
  background: #f4f1eeed;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(54, 42, 38, 0.25);
  padding: 14px;
}

.wiz-editor-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.wiz-editor-title { font-size: 14px; font-weight: 700; color: var(--text-bright); }
.wiz-editor-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
}

.wiz-persona-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wiz-persona-block :deep(.ls-input--textarea) {
  min-height: 260px;
  max-height: min(52vh, 520px);
  overflow-y: auto;
}

/* 布局确认：底部紧凑条 */
.wiz-confirm {
  position: fixed;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 950;
  background: #f4f1eeed;
  border-radius: 16px;
  box-shadow: 0 16px 48px rgba(54, 42, 38, 0.22);
  padding: 12px 16px;
  max-width: calc(100vw - 32px);
  animation: wiz-rise 0.35s cubic-bezier(0.34, 1.4, 0.64, 1);
}

@keyframes wiz-rise {
  from { opacity: 0; transform: translate(-50%, 16px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

.wiz-confirm-body { display: flex; flex-direction: column; gap: 10px; }
.wiz-step-tag { font-size: 12px; font-weight: 700; color: var(--text-bright); }
.wiz-confirm-actions { display: flex; gap: 10px; }
@media (min-width: 768px) {
  :global(.linshe-modal.town-init-modal) { width: min(620px, 96vw); }
  :global(.linshe-modal.town-init-modal:has(.wiz-split)) { width: min(1020px, 96vw); }
}

.wizard-restart-description { font-size: var(--fs-base); line-height: 1.7; color: var(--text-primary); margin: 0; }
</style>
