<template>
  <div class="town-shell">
  <div class="town-view" ref="viewEl">
    <Transition name="town-modal">
      <div v-if="!resourcesReady && !loadError" class="town-boot-mask" role="status" aria-live="polite" aria-busy="true">
        <div class="town-boot-stage">
          <span class="town-boot-loader" aria-hidden="true"></span>
          <p class="town-boot-title">世界加载中</p>
          <p class="town-boot-desc">正在准备地图、居民和素材…</p>
        </div>
      </div>
    </Transition>
    <canvas
      ref="canvasEl"
      class="town-canvas"
      :class="canvasClass"
      @click="onCanvasClick"
      @contextmenu.prevent="onCanvasRightClick"
      @pointerdown="onCanvasDown"
      @pointermove="onCanvasMove"
      @pointerup="onCanvasUp"
      @pointercancel="onCanvasCancel"
      @pointerleave="onCanvasLeave"
      @lostpointercapture="onCarryCaptureLost"
      @touchstart="onCanvasTouchStart"
      @touchmove="onCanvasTouchMove"
      @touchend="onCanvasTouchEnd"
      @touchcancel="onCanvasTouchEnd"
      @wheel.prevent="onWheel"
      @dblclick="onDblClick"
    ></canvas>
    <Transition name="carry-fade">
      <div v-if="carryState || carryNotice" class="town-carry-hint" role="status" aria-live="polite">
        {{ carryNotice || (carryState.phase === 'starting' ? '轻轻拎起…' : carryState.phase === 'dropping' ? '正在放下…' : '拖到空地松手放下 · Esc 放回原处') }}
      </div>
    </Transition>

    <TownStreetCues ref="streetCues" @select="followCue" />
    <TownStreetNotice :key="streetScope" :shown="initialized && !uiLocked && !shopStage && !activityPanelOpen"
      :notices="street.notices" :activity="latestActivity" @locate="locateResident" @feed="activityPanelOpen = true"
      @story="openResidentStory" @meet="meetResident" />
    <!-- anchor：窗口相对小镇页面居中；挂到独立弹窗层，不与路由页面共用 Teleport 容器。 -->
    <LinsheModal v-model="activityPanelOpen" title="居民动态" anchor=".page-modal-host">
      <div class="town-activity-panel">
        <div class="tap-toolbar">
          <span class="tap-hint">最近 40 条全镇行动记录</span>
          <linshe-button variant="link" size="sm" :disabled="activityFeedLoading" @click="refreshActivityFeed">{{ activityFeedLoading ? '刷新中…' : '刷新' }}</linshe-button>
        </div>
        <p v-if="!activityFeed.length && !activityFeedLoading" class="tap-empty">还没什么动静，居民们大概在忙自己的事。</p>
        <ul v-else class="tap-list">
          <li v-for="item in activityFeed" :key="item.seq">
            <time>{{ formatActivityTime(item.occurredAt) }}</time>
            <span class="tap-name">{{ item.name }}</span>
            <span class="tap-text">{{ item.text }}</span>
            <span v-if="item.reason" class="tap-reason">{{ item.reason }}</span>
          </li>
        </ul>
      </div>
    </LinsheModal>
    <!-- 顶栏 -->
    <div ref="topbarEl" class="town-topbar">
      <div class="town-title-row">
        <span class="town-title">世界</span>
        <span class="town-sub">{{ mapDisplayName }}</span>
      </div>
      <div class="town-chips">
        <span v-if="weatherText" class="town-chip">{{ weatherIcon }} {{ weatherText }}</span>
        <span v-if="weather?.timeDesc" class="town-chip">{{ weather.timeDesc }}</span>
        <linshe-button variant="chip" size="sm" :disabled="uiLocked" aria-label="查看居民动态"
          :aria-expanded="activityPanelOpen" @click="activityPanelOpen = true">{{ agents.length }} 位居民</linshe-button>
        <span v-if="initialized" class="town-chip">长按居民可拎起</span>
        <span v-if="!connected" class="town-chip is-warn">连接中…</span>
      </div>
      <div v-if="initialized" class="town-topbar-actions">
        <linshe-button
variant="icon" size="sm" class="town-bgm-btn"
          :title="bgmMuted ? '播放小镇 BGM' : '静音小镇 BGM'"
          :aria-label="bgmMuted ? '播放小镇 BGM' : '静音小镇 BGM'"
          @click="toggleBgmMuted"
>
          <svg class="town-bgm-note" :class="{ 'is-playing': !bgmMuted }" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
            <path d="M6 13c0 1.105-1.12 2-2.5 2S1 14.105 1 13s1.12-2 2.5-2 2.5.896 2.5 2zm9-2c0 1.105-1.12 2-2.5 2s-2.5-.895-2.5-2 1.12-2 2.5-2 2.5.895 2.5 2z" />
            <path d="M14 11V2h1v9h-1zM6 3v10H5V3h1z" />
            <path d="M5 2.905a1 1 0 0 1 .9-.995l8-.8a1 1 0 0 1 1.1.995V3L5 4V2.905z" />
          </svg>
        </linshe-button>
        <linshe-button :variant="town.snapshot?.behaviorSchema >= 6 ? 'ghost' : 'primary'" size="sm" :disabled="uiLocked" :aria-expanded="showBehavior" @click="showBehavior = true">{{ town.snapshot?.behaviorSchema >= 6 ? (letterCount ? '生活 · ' + letterCount : '生活') : '升级生活' }}</linshe-button>
        <linshe-button variant="ghost" size="sm" :disabled="uiLocked" :aria-expanded="showBuildingFeatures" @click="openBuildingFeatures">建筑</linshe-button>
        <linshe-button variant="ghost" size="sm" :disabled="uiLocked" :aria-expanded="showWalletPanel" @click="openWalletPanel">钱袋</linshe-button>
        <linshe-button v-if="npcEncounterCount > 0" variant="ghost" size="sm" :disabled="uiLocked" @click="openTownEvents" :title="`镇上有 ${npcEncounterCount} 段进行中的奇遇`">奇遇 · {{ npcEncounterCount }}</linshe-button>
        <linshe-button
variant="ghost" size="sm" :disabled="uiLocked || !town.maps.length" :aria-expanded="showTravelPanel"
          :title="town.maps.length > 1 ? '去别的小镇看看' : '世界上只有一座小镇'" @click="openTravelPanel"
>
出行
</linshe-button>
        <linshe-switch v-if="hdActive" v-model="tiltShift" size="sm" on-text="移轴" off-text="移轴" aria-label="远景移轴" />
        <linshe-button variant="chip" size="sm" :active="editing" @click="toggleEdit">{{ editing ? '完成编辑' : '编辑' }}</linshe-button>
        <linshe-button variant="chip" size="sm" :active="showAdmin" @click="showAdmin = !showAdmin">管理</linshe-button>
      </div>
    </div>


    <div v-if="rendererNotice" class="town-render-notice" role="status">
      <span>{{ rendererNotice }}</span>
      <linshe-button
v-if="!hdActive" variant="ghost" size="sm"
        :loading="rendererPending" :disabled="rendererPending" @click="!rendererPending && selectRenderer()"
>
重试 HD2D
</linshe-button>
    </div>

    <!-- 未开镇入口 -->
    <div v-if="loaded && !initialized" class="town-empty">
      <div class="town-empty-card">
        <div class="town-empty-title">小镇还没有建成</div>
        <p class="town-empty-desc">选择世界观，一起规划街道、建筑和居民的日常生活。</p>
        <linshe-button variant="primary" @click="openFirstTown">初始化小镇</linshe-button>
      </div>
    </div>

    <div v-if="loadError" class="town-loadstate">
      <p>{{ loadError }}</p>
      <linshe-button variant="secondary" size="sm" @click="retryLoad">重试</linshe-button>
    </div>

    <!-- 编辑工具条 -->
    <Transition name="town-editor">
      <div v-if="editing" class="town-editor-ui">
      <div class="town-toolbar">
        <div
          v-for="tool in TOOLS" :key="tool.id"
          class="town-tool" :class="{ 'is-active': editTool === tool.id }"
          role="button" tabindex="0"
          :title="tool.label"
          @click="editTool = tool.id"
          @keydown.enter="editTool = tool.id"
        >
{{ tool.icon }}
</div>
      </div>

      <!-- 素材库面板 -->
      <div class="town-library">
        <div class="tl-tabs">
          <linshe-button
            v-for="tab in LIB_TABS" :key="tab.id"
            variant="chip" size="sm" :active="libKind === tab.id"
            @click="libKind = tab.id"
          >
{{ tab.label }}
</linshe-button>
        </div>
        <div class="tl-grid">
          <TownAssetThumb
            v-for="asset in libAssets" :key="asset.id"
            class="tl-item"
            :asset="asset"
            :selected="selectedAssetId === asset.id"
            :show-name="true"
            :deletable="true"
            click-title="点击选用"
            @click="selectAsset(asset)"
            @edit="openAssetManager(asset)"
            @delete="requestDeleteAsset(asset)"
          />
          <div class="tl-generate">
            <linshe-input v-model="genDesc" size="sm" placeholder="描述一个新素材…" @keyup.enter="generateAsset" />
            <div class="tl-gen-row">
              <linshe-select
                v-if="libKind === 'building' || libKind === 'prop'"
                v-model="genFootprint"
                :options="TOWN_FOOTPRINT_OPTIONS"
                size="sm"
                class="tl-gen-size"
                title="新素材的占地大小（占格数）"
                aria-label="占地大小"
              />
              <linshe-button variant="secondary" size="sm" class="tl-gen-go" :loading="generating" @click="generateAsset">生成{{ genKindLabel }}</linshe-button>
            </div>
          </div>
        </div>
      </div>

      <div class="town-edit-actions" role="toolbar" aria-label="地图编辑操作">
        <div class="town-edit-card">
          <span class="town-edit-state" aria-hidden="true">地图编辑中</span>
          <linshe-button variant="primary" size="md" :loading="savingMap" @click="saveEditor">保存地图</linshe-button>
          <linshe-button variant="secondary" size="md" @click="cancelEdit">放弃</linshe-button>
        </div>
      </div>

      <!-- POI 绑定小窗 -->
      <Transition name="town-pop">
        <div v-if="poiEdit" class="town-poi-form">
          <div class="poi-title">{{ poiEdit.objectId ? '绑定地点' : '新地点' }}</div>
          <linshe-input v-model="poiEdit.name" size="sm" placeholder="地点名称" />
          <TownCapabilityPicker v-model="poiEdit.capabilities" />
          <linshe-input v-model="poiEdit.ambient" size="sm" placeholder="环境氛围（如：咖啡香四溢）" />
          <linshe-input v-model="poiEdit.aliasText" size="sm" placeholder="别名（逗号分隔，日程匹配用）" />
          <div class="row">
            <linshe-button variant="ghost" size="sm" @click="poiEdit = null">取消</linshe-button>
            <linshe-button variant="primary" size="sm" @click="savePoiEdit">保存地点</linshe-button>
          </div>
        </div>
      </Transition>

        <div class="town-hint is-edit">{{ currentToolHint }}</div>
      </div>
    </Transition>


    <!-- 就地聊天 / 管理面板 / 向导 -->
    <Transition name="npc-stage" :duration="300">
      <div v-if="dialogueOpen" class="npc-stage" @click.self="closeDialogue">
        <TownCharacterChat
v-if="chatCharacterId != null" :key="`char:${chatCharacterId}`"
          :character-id="chatCharacterId" :town-context="dialogueContext" @context-invalid="refreshDialogueWorld" :display-name="chatResident?.displayName"
          :standing-url="chatResident?.standingUrl" :avatar-url="chatResident?.avatarPath"
          :status-line="dialogueStatusLine" :opening-line="openingLine"
          @open-status="openResidentStatus" @open-activity="openResidentActivity"
          :player-name="player?.displayName || '我'" @close="closeDialogue"
          @story="openResidentStory"
/>
        <TownNpcChat
v-else-if="chatNpcId != null"
          :key="chatNpcId"
          :npc-id="chatNpcId" :world-id="dialogueContext?.worldId" :world-epoch="dialogueContext?.worldEpoch"
          :player-name="player?.displayName || '我'"
          :display-name="chatNpcName"
          :status-line="dialogueStatusLine" :opening-line="openingLine"
          @open-status="openResidentStatus" @open-activity="openResidentActivity"
          @close="closeDialogue" @story="openResidentStory"
          @character-chat="openLinkedCharacterChat" @context-invalid="refreshDialogueWorld"
        />
      </div>
    </Transition>
    <p v-if="dialogueOpening || dialogueError || lifeMoveError || travelNotice" class="town-dialogue-notice" role="status">{{ travelNotice || lifeMoveError || dialogueError || '正在停下脚步…' }}</p>
    <TownResidentStatusModal v-model="residentStatusOpen" :name="chatResident?.displayName || chatNpcName"
      :status="residentStatus.data" :life="chatLife" :loading="residentStatus.loading" @refresh="fetchResidentStatus" />
    <TownResidentActivityModal v-model="residentActivityOpen" :name="chatResident?.displayName || chatNpcName"
      :activity="residentActivityMerged" :milestones="residentActivity.milestones"
      :memories="residentActivity.memories" :loading="residentActivity.loading" />
    <TownBehaviorPanel :open="showBehavior" :map-id="town.snapshot?.mapId" :agents="agents" :assets="renderMap?.assets || []"
      :local-life="town.snapshot?.localLife" @close="showBehavior = false" @saved="onBehaviorSaved" @settings="openBehaviorSettings" @locate="locateResident" @meet="meetResident" @story="openResidentStory" />
    <TownWalletPanel :open="showWalletPanel" @close="closeWalletPanel" />
    <TownBuildingFeatureConfig v-model:open="showBuildingFeatures" />
    <TownShopStage
      :open="!!shopStage" :location-key="shopStage?.locationKey || ''" :map-id="shopStage?.mapId ?? null"
      :world-id="worldScope.worldId" :world-epoch="worldScope.worldEpoch"
      :building-name="shopStage?.buildingName || ''" :feature-id="shopStage?.featureId || ''"
      :everyday="shopLocation?.everyday" :stock="shopStock" :visitors="shopVisitors" @talk="openDialogue"
      @close="shopStage = null" @changed="onShopChanged"
    />
    <!-- 出行：镇子目录。每行一个目的地（整行热区，用 role=radio 而不是按钮），底部唯一主操作「启程」 -->
    <TownPaperPanel
v-if="showTravelPanel" :open="true" hide-footer title="出行" kicker="邻舍小镇"
      :busy="travelLoading" @close="closeTravelPanel"
>
      <div class="travel-body">
        <div class="tl-notice" aria-live="polite">
          <p v-if="travelError" class="tl-error" role="alert">{{ travelError }}</p>
          <p v-if="renameError" class="tl-error" role="alert">{{ renameError }}</p>
          <p v-if="travelLoading && !town.maps.length" role="status">正在读取地图…</p>
        </div>
        <section aria-label="可以前往的小镇">
          <div class="travel-list-header">
            <h3>可以前往的小镇</h3>
            <linshe-button variant="secondary" size="sm" :disabled="traveling || renameBusy" @click="openNewTown">新建小镇</linshe-button>
          </div>
          <div class="travel-list" role="radiogroup" aria-label="目的地">
            <div
v-for="m in town.maps" :key="m.id" class="travel-row"
              :class="{ 'is-current': m.id === town.currentMapId, 'is-picked': m.id === travelTargetId,
                'is-disabled': !travelSelectable(m), 'is-renaming': renamingMapId === m.id }"
              role="radio" :aria-checked="m.id === travelTargetId" :aria-disabled="!travelSelectable(m)"
              :tabindex="travelSelectable(m) ? 0 : -1"
              @click="pickTravelTarget(m)" @keydown.enter.prevent="pickTravelTarget(m)" @keydown.space.prevent="pickTravelTarget(m)"
>
              <span v-if="renamingMapId === m.id" class="travel-row-main">
                <linshe-input
class="travel-rename-input" size="sm" :model-value="renameDraft" :maxlength="RENAME_MAX"
                  :invalid="!renameDraft.trim()" aria-label="小镇名字" @click.stop
                  @update:model-value="renameDraft = $event"
                  @keydown.enter.stop.prevent="submitRename" @keydown.esc.stop.prevent="cancelRename"
/>
                <span>只改名字，镇上的人和地图都不动</span>
              </span>
              <span v-else class="travel-row-main">
                <strong>{{ m.name || '未命名小镇' }}</strong>
                <span>{{ m.residentCount }} 位居民 · {{ m.cols }}×{{ m.rows }}</span>
              </span>
              <span v-if="renamingMapId === m.id" class="travel-row-side">
                <linshe-button variant="secondary" size="sm" :loading="renameBusy" @click.stop="submitRename">改好了</linshe-button>
                <linshe-button variant="ghost" size="sm" :disabled="renameBusy" @click.stop="cancelRename">算了</linshe-button>
              </span>
              <span v-else class="travel-row-side">
                <span class="travel-status">{{ travelStatusLabel(m) }}</span>
                <linshe-button
variant="icon" size="sm" title="给这座小镇改个名字" :disabled="renameBusy"
                  @click.stop="startRename(m)"
>✎</linshe-button>
              </span>
            </div>
          </div>
        </section>
        <p v-if="travelReadyCount <= 1" class="tl-muted">世界上只有一座小镇，别处还是一片空地。</p>
        <div class="travel-actions">
          <linshe-button class="travel-go" variant="primary" :disabled="!travelCanDepart" :loading="traveling" @click="startTravel">启程</linshe-button>
        </div>
      </div>
    </TownPaperPanel>
    <TownAdminPanel ref="townAdmin" :open="showAdmin" @close="showAdmin = false" @new-town="openNewTown" />
    <TownServiceManagerHost />
    <TownInitWizard v-if="showWizard" :new-town="wizardNewTown" @close="showWizard = false" @applied="onTownApplied" />
    <!-- 出行过场：暖纸双帘 + 出行牌 + 抵达环，时序由 startTravel 驱动 -->
    <TownTravelOverlay
:phase="travelPhase" :destination="travelTarget?.name" :flavor="travelFlavor"
      :weather-text="travelWeather" :arrival="travelArrival" :announcement="travelAnnouncement"
      :reduced="prefersReducedMotion"
/>

    <Teleport to="body">
      <Transition name="town-modal">
        <div v-if="pendingDeleteAsset" class="town-card-mask" @click.self="cancelDeleteAsset">
          <div class="town-card town-delete-confirm" role="alertdialog" aria-modal="true" aria-label="确认删除素材">
            <div class="town-confirm-title">删除素材</div>
            <p class="town-confirm-text">确定删除「{{ pendingDeleteAsset.name || '未命名素材' }}」？删除后无法恢复。</p>
            <p v-if="deleteError" class="town-confirm-error">{{ deleteError }}</p>
            <div class="town-confirm-actions">
              <linshe-button variant="ghost" size="sm" :disabled="deleting" @click="cancelDeleteAsset">取消</linshe-button>
              <linshe-button variant="danger" size="sm" :loading="deleting" @click="confirmDeleteAsset">确认删除</linshe-button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
    <TownAssetManager
      :open="assetManager.open"
      :asset="assetManager.asset"
      title="素材管理"
      :regenerate="regenerateManagedAsset"
      @close="assetManager.open = false"
      @updated="onManagedAssetUpdated"
    />
</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useTownStore } from '../stores/town.js'
import { useSettingsStore } from '../stores/settings.js'
import { playTownBgm, pauseTownBgm, setTownBgmMuted } from '../utils/townBgm.js'
import { formatTownTemperature } from '../utils/townWeather.js'
import * as api from '../api/index.js'
import LinsheButton from '../components/ui/LinsheButton.vue'
import LinsheModal from '../components/ui/LinsheModal.vue'
import LinsheSwitch from '../components/ui/LinsheSwitch.vue'
import { createCanvasTownRenderer, speechHeadroom } from '../town/renderers/CanvasTownRenderer.js'
import { HW, HH, cellTopWorld, cellCenterWorld, worldToCell, objectRect, buildBlockedCells } from '../town/renderers/projection.js'
import { canvasGroundImage } from '../town/renderers/groundTexture.js'
import { adaptAgent, assetUrl } from '../town/renderers/TownSceneAdapter.js'
import { mergeActivityWithTrail } from '../town/wanderTrail.js'
import { createResidentCarry } from '../town/residentCarry.js'
import { carryGroundPoint, drawResidentCarry } from '../town/residentCarryOverlay.js'
import LinsheInput from '../components/ui/LinsheInput.vue'
import LinsheSelect from '../components/ui/LinsheSelect.vue'
import { TOWN_FOOTPRINT_OPTIONS, parseTownFootprint } from '../utils/townFootprint.js'
import TownAssetThumb from '../components/town/TownAssetThumb.vue'
import TownAssetManager from '../components/town/TownAssetManager.vue'
import TownStreetCues from '../components/town/TownStreetCues.vue'
import TownStreetNotice from '../components/town/TownStreetNotice.vue'
import { streetLife } from '../town/streetLife.js'
import TownNpcChat from '../components/town/TownNpcChat.vue'
import TownCharacterChat from '../components/town/TownCharacterChat.vue'
import TownWalletPanel from '../components/town/TownWalletPanel.vue'
import TownPaperPanel from '../components/town/TownPaperPanel.vue'
import TownBehaviorPanel from '../components/town/TownBehaviorPanel.vue'
import TownResidentStatusModal from '../components/town/TownResidentStatusModal.vue'
import TownResidentActivityModal from '../components/town/TownResidentActivityModal.vue'
import TownCapabilityPicker from '../components/town/TownCapabilityPicker.vue'
import TownBuildingFeatureConfig from '../components/town/TownBuildingFeatureConfig.vue'
import TownShopStage from '../components/town/shop/TownShopStage.vue'
import TownAdminPanel from '../components/town/TownAdminPanel.vue'
import TownServiceManagerHost from '../components/town/TownServiceManagerHost.vue'
import TownInitWizard from '../components/town/TownInitWizard.vue'
import TownTravelOverlay from '../components/town/TownTravelOverlay.vue'

const router = useRouter(), route = useRoute()
const town = useTownStore()
const { map: mapMeta, locations, agents, player, weather, loaded, connected, initialized, renderMap, lifeVenues } = storeToRefs(town)

// ── BGM：进入世界页续播、离开暂停（断点存内存），静音状态同步 system_settings ──
const settingsStore = useSettingsStore()
const bgmMuted = computed(() => settingsStore.bgmMuted)
function toggleBgmMuted() {
  settingsStore.setBgmMuted(!bgmMuted.value)
}
watch(bgmMuted, (muted) => setTownBgmMuted(muted))

// 地砖贴图里菱形中心的纵向位置（占贴图高度比例；生成图菱形居中 → 0.5）
const GROUND_ANCHOR_Y = 0.5

// ── 画布与渲染状态 ──
const viewEl = ref(null)
const topbarEl = ref(null)
const streetCues = ref(null)
let topbarBottom = 0, topbarObserver = null
let focusedResident = null
const canvasEl = ref(null)
const loadError = ref('')
const resourcesReady = ref(false)

let ctx = null
let rafId = 0
let cssW = 0
let cssH = 0
let resizeObserver = null

// Client-only preference; renderer switching never touches the world or SSE.
function readPreference(key, fallback) {
  try { return localStorage.getItem(key) || fallback } catch { return fallback }
}
const tiltShift = ref(readPreference('town.tiltShift', 'true') !== 'false')
const hdActive = ref(false)
const rendererNotice = ref('')
const rendererPending = ref(false)
let rendererRequest = 0
let hdRenderer = null, canvasRenderer = null, rendererEpoch = 0, disposed = false
const bootWaits = new Set()
let activeScene = null, blockedCells = new Set()
function persistPreference(key, value) { try { localStorage.setItem(key, String(value)) } catch { /* private browsing */ } }
function fallbackRenderer(message) {
  rendererEpoch++
  hdActive.value = false
  hdRenderer?.dispose(); hdRenderer = null
  rendererNotice.value = message
}
async function selectRenderer() {
  const epoch = ++rendererEpoch
  if (disposed) return
  const request = ++rendererRequest
  rendererPending.value = true
  let next = null
  try {
    if (hdRenderer) { hdRenderer.setQuality('balanced', tiltShift.value); return }
    const { Hd2dTownRenderer } = await import('../town/renderers/Hd2dTownRenderer.js')
    if (disposed || epoch !== rendererEpoch) return
    next = new Hd2dTownRenderer({ onFailure: fallbackRenderer })
    next.mount(viewEl.value)
    next.setQuality('balanced', tiltShift.value)
    next.resize(cssW, cssH, window.devicePixelRatio || 1)
    next.setScene(activeScene)
    next.setCamera(cam)
    hdRenderer = next; hdActive.value = true; rendererNotice.value = ''
  } catch (error) {
    next?.dispose()
    console.warn('[town] HD2D unavailable:', error)
    if (!disposed && epoch === rendererEpoch) fallbackRenderer('当前设备无法启用 HD2D，世界渲染不可用')
  } finally {
    if (!disposed && request === rendererRequest) rendererPending.value = false
  }
}
watch(tiltShift, value => { persistPreference('town.tiltShift', value); hdRenderer?.setQuality('balanced', value) })

// 摄像机（世界像素坐标）
const cam = reactive({ x: 0, y: 0, zoom: 1 })
let followPlayer = true

// 静态图层烘焙
let staticDirty = true

// 图片缓存
const imgCache = new Map()
function getImg(url) {
  if (!url || disposed) return null
  let entry = imgCache.get(url)
  if (!entry) {
    const img = new Image()
    entry = { img, ok: false }
    entry.ready = new Promise(resolve => {
      entry.cancel = () => resolve(false)
      img.onload = () => { entry.ok = true; staticDirty = true; resolve(true) }
      img.onerror = () => { entry.ok = false; entry.failed = true; resolve(false) }
    })
    img.src = url
    imgCache.set(url, entry)
  }
  return entry.ok ? entry.img : null
}

function preloadImage(url) {
  if (!url) return Promise.resolve()
  getImg(url)
  return imgCache.get(url)?.ready || Promise.resolve()
}
function assetById(assetId) {
  return (editing.value && townAssets.value.find(a => a.id === assetId)) || renderMap.value?.assets?.find(a => a.id === assetId) || null
}
function assetImage(assetId) {
  const asset = assetById(assetId)
  return asset ? getImg(assetUrl(asset)) : null
}

// ── 等距坐标换算 ──
// 逻辑格 (cx, cy) 的菱形顶点：((cx-cy)*HW, (cx+cy)*HH)；中心再 +HH

function screenToWorld(cssX, cssY) {
  return {
    x: (cssX - cssW / 2) / cam.zoom + cam.x,
    y: (cssY - cssH / 2) / cam.zoom + cam.y,
  }
}

function screenToCell(cssX, cssY) {
  if (hdRenderer) return hdRenderer.pick({ x: cssX, y: cssY }, { groundOnly: true })?.cell || { x: -1, y: -1 }
  const w = screenToWorld(cssX, cssY)
  return worldToCell(w.x, w.y)
}

function inBounds(c) {
  const m = renderMap.value
  return m && c.x >= 0 && c.y >= 0 && c.x < m.cols && c.y < m.rows
}

// ── 交互状态 ──
// 地图上点谁都不再走「选中资料卡」：居民与入住角色统一直接开对话舞台。
const hoverAgentKey = ref(null)
const hoverSpotKey = ref(null)
const chatNpcId = ref(null)
const chatNpcName = ref('')
const chatCharacterId = ref(null)
const chatResident = ref(null)
const dialogueContext = ref(null)
const dialogueOpening = ref(false)
const dialogueError = ref('')

// 同一份快照供地图片语、口信和对话开场使用。停下脚步后仍然能聊刚看到的事。
const streetScope = computed(() => [town.snapshot?.worldId, town.snapshot?.worldEpoch, town.snapshot?.mapId].join('/'))
const playerWalking = ref(false)
const street = computed(() => streetLife(town.snapshot, playerWalking.value))
const openingLine = ref('')
// 当前状态直接取地图快照里的 activityText（服务端权威、随快照刷新）
const chatLife = computed(() => town.agents.find(a => a.agentKey === chatResident.value?.agentKey)?.life || chatResident.value?.life)
const dialogueStatusLine = computed(() => {
  const resident = chatResident.value
  if (!resident) return ''
  const live = town.agents.find(a => a.agentKey === resident.agentKey)
  const text = live?.activityText || resident.activityText || '在镇上生活'
  const life = chatLife.value
  return [life?.memory?.attitude || life?.feeling?.label, text, openingLine.value ? '' : life?.reason].filter(Boolean).join(' · ')
})
// 对话框「动态」弹窗：单个居民最近 100 条行动记录（按 actorId 缓存，换人即作废）
const residentActivity = ref({ actorId: '', entries: [], loading: false, loaded: false })
async function fetchResidentActivity() {
  const actorId = chatResident.value?.actorId
  if (!actorId) return
  const previous = residentActivity.value
  const keepEntries = previous.actorId === actorId ? previous.entries : []
  const milestones = previous.actorId === actorId ? previous.milestones : []
  const memories = previous.actorId === actorId ? previous.memories : []
  residentActivity.value = { actorId, entries: keepEntries, milestones, memories, loading: true, loaded: previous.actorId === actorId && previous.loaded }
  try {
    const data = await api.fetchTownActorActivity(actorId, 100)
    if (chatResident.value?.actorId === actorId) {
      residentActivity.value = { actorId, entries: data?.entries || [], milestones: data?.milestones || [], memories: data?.memories || [], loading: false, loaded: true }
    }
  } catch {
    if (chatResident.value?.actorId === actorId) {
      residentActivity.value = { actorId, entries: keepEntries, milestones, memories, loading: false, loaded: false }
    }
  }
}
// 居民状态 / 动态弹窗（独立窗口，不挤占对话框）：需求、心情、目标、技能、最近来往 / 行动记录
// 两个窗口互斥：头部按钮点第二个时先把前一个收掉，避免叠两层遮罩
const residentStatus = ref({ actorId: '', data: null, loading: false, loaded: false })
const residentStatusOpen = ref(false)
const residentActivityOpen = ref(false)
function openResidentStatus() {
  if (!chatResident.value?.actorId) return
  residentActivityOpen.value = false
  residentStatusOpen.value = true
  if (!residentStatus.value.loaded || residentStatus.value.actorId !== chatResident.value.actorId) fetchResidentStatus()
}
function openResidentActivity() {
  if (!chatResident.value?.actorId) return
  residentStatusOpen.value = false
  residentActivityOpen.value = true
  // 打开对话后也可能刚刚达成交易或收到回音。保留上一帧列表，异步刷新本人的往来。
  if (!residentActivity.value.loading) fetchResidentActivity()
}
async function fetchResidentStatus() {
  const actorId = chatResident.value?.actorId
  if (!actorId) return
  const previous = residentStatus.value
  const keep = previous.actorId === actorId ? previous.data : null
  residentStatus.value = { actorId, data: keep, loading: true, loaded: previous.actorId === actorId && previous.loaded }
  try {
    const data = await api.fetchTownActorStatus(actorId)
    if (chatResident.value?.actorId === actorId) residentStatus.value = { actorId, data, loading: false, loaded: true }
  } catch {
    if (chatResident.value?.actorId === actorId) residentStatus.value = { actorId, data: keep, loading: false, loaded: false }
  }
}
// 「动态」弹窗 = 后端行动记录 + 前端合成足迹（足迹只在内存，不进存档；见 wanderTrail.js）
const residentActivityMerged = computed(() => mergeActivityWithTrail(
  residentActivity.value.entries,
  town.wanderTrails?.[chatResident.value?.actorId] || [],
))
// 地图提醒与动态面板共用一份全镇信息流（60s 节奏，和快照刷新同频）
const activityFeed = ref([])
const activityFeedLoading = ref(false)
const activityPanelOpen = ref(false)
const latestActivity = computed(() => {
  const here = new Map(agents.value.filter(a => a.actorId).map(a => [a.actorId, a.displayName]))
  const entry = activityFeed.value.find(row => here.has(row.actorId))
  return entry ? { ...entry, name: here.get(entry.actorId) || entry.name } : null
})
async function refreshActivityFeed() {
  if (activityFeedLoading.value) return
  activityFeedLoading.value = true
  try {
    const data = await api.fetchTownActivity(40)
    activityFeed.value = data?.entries || []
  } catch { /* 信息流拉取失败不打扰地图 */ }
  finally { activityFeedLoading.value = false }
}
const refreshActivityTimer = setInterval(() => { if (!disposed) refreshActivityFeed() }, 60_000)
function formatActivityTime(occurredAt) {
  const date = new Date(occurredAt)
  if (!Number.isFinite(date.getTime())) return ''
  const now = new Date()
  const hhmm = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  return date.toDateString() === now.toDateString() ? hhmm : `${date.getMonth() + 1}月${date.getDate()}日 ${hhmm}`
}
const showWalletPanel = ref(false)
// 顶栏「建筑」入口：特殊建筑功能管理（生成是显式动作，面板内自带逐栋进度反馈）
const showBuildingFeatures = ref(false)
// 小镇内的店铺舞台：点建筑直接进来（建筑专有 UI），不跳奇遇页也不经过居民互动面板
const shopStage = ref(null)
const shopLocation = computed(() => locations.value?.find(l => l.key === shopStage.value?.locationKey))
const shopStock = computed(() => {
  const industry = town.snapshot?.localLife?.industry
  const venue = industry?.venues.find(v => v.key === shopStage.value?.locationKey)
  if (!venue) return ''
  const count = venue.kind === 'supplier' ? industry.material + ' × ' + venue.raw : industry.product + ' × ' + venue.goods
  return count + ' · ' + venue.state + (venue.role === '售卖' ? ' · ' + industry.prices.retail + ' 金币' : '')
})
const shopVisitors = computed(() => {
  const place = shopLocation.value
  if (!place?.everyday) return []
  return agents.value.filter(a => a.locationId === place.id && !a.path?.length && !a.sleeping
    && Math.max(Math.abs(a.x - place.x), Math.abs(a.y - place.y)) <= (place.radius ?? 2))
})
function onShopChanged() { /* 货架变了：舞台下次打开会自己重读 */ }
const lifeMoving = ref(false)
const lifeMoveError = ref('')
let dialogueRequest = 0
let lifeMoveRequest = 0
let dialogueHoldTimer = null

// ── 出行（多地图切换）：出行面板 + 过场 ──
// 面板打开与过场进行中都算「画布不可操作」，统一并进 dialogueInputBlocked：
// 点选、滚轮、键盘移动、长按拖动全部走既有那一条锁输入通道，不另开一套判断。
const showTravelPanel = ref(false)
const travelTargetId = ref(null)
const travelLoading = ref(false)
const travelError = ref('')
const travelNotice = ref('')
const travelPhase = ref('')        // '' | depart | cover | reveal | failed
const traveling = ref(false)
const travelArrival = ref('')
const travelAnnouncement = ref('')
const travelWeather = ref('')
const prefersReducedMotion = ref(false)
let travelMotionQuery = null
let travelRun = 0
let travelWaitTimer = null
let travelWaitDone = null
let travelNoticeTimer = null
// 出行面板行内改名：只改名字（服务端 renameMap 不碰图层与 POI）
const RENAME_MAX = 24
const renamingMapId = ref(null)
const renameDraft = ref('')
const renameBusy = ref(false)
const renameError = ref('')
const dialogueOpen = computed(() => chatNpcId.value != null || chatCharacterId.value != null)
const showBehavior = ref(false)
const letterCount = computed(() => town.snapshot?.localLife?.invitations?.length || 0)
const townAdmin = ref(null)
let residentPan = null
watch(streetScope, () => {
  showBehavior.value = false
  residentPan = focusedResident = null
  streetCues.value?.clear()
})
function followCue(key) {
  if (uiLocked.value || shopStage.value || activityPanelOpen.value) return
  const person = agents.value.find(a => a.agentKey === key)
  const moment = street.value.moments.get(key)
  if (!person || !moment) return
  if (moment.kind === 'letter' || moment.kind === 'meet') return openResidentStory(moment.eventId)
  openDialogue(person)
}
async function meetResident(eventId) {
  const resident = agents.value.find(a => a.life?.appointment?.eventId === eventId)
  const target = resident?.life?.appointment
  showBehavior.value = false
  if (!target || target.until <= Date.now() + town.serverOffset) {
    const met = typeof eventId === 'string' && town.snapshot?.localLife?.milestones?.find(r =>
      r.kind === 'invitation' && r.source === 'invitation:' + eventId.slice(5))
    showTravelNotice(met ? '已经碰面了，结果记在「生活 → 人生」里' : '当前小镇没有这份待赴的约定')
    return
  }
  if (target.delayed) {
    showTravelNotice(resident.displayName + ' · ' + target.delayed + '，过一阵再赴约吧')
    return
  }
  if (editing.value || traveling.value) return
  followPlayer = true
  const request = ++lifeMoveRequest
  try {
    const revision = player.value?.moveRevision
    const result = await town.movePlayer(target.x, target.y)
    if (disposed || request !== lifeMoveRequest) return
    if (!result?.ok) throw new Error(result?.error || '暂时走不到约定的地方')
    // 有些移动端切回地图时事件流还在重连，未收到这次走位才补读。
    if (revision === player.value?.moveRevision) town.fetchState().catch(() => {})
    showTravelNotice(target.name + ' · ' + resident.displayName + (target.ready ? '正在等你' : '会在空闲时赶来'))
  } catch (err) {
    if (!disposed && request === lifeMoveRequest) showTravelNotice(err.message)
  }
}
function locateResident(key) {
  const resident = agents.value.find(a => a.agentKey === key)
  if (!resident || editing.value || traveling.value) return
  showBehavior.value = false
  followPlayer = false
  residentPan = { key, x: cam.x, y: cam.y, start: performance.now() }
  focusedResident = { key, until: residentPan.start + 8000 }
  if (!street.value.moments.has(key) || resident.sleeping) showTravelNotice([resident.displayName, resident.activityText].filter(Boolean).join(' · '))
  else clearTravelNotice()
}
function onBehaviorSaved(wasInstalled) {
  showBehavior.value = false
  town.fetchState().catch(() => {})
  showTravelNotice(wasInstalled ? '生活规则已更新' : '生活规则已启用，居民有了新动静会捎来口信')
}
function openBehaviorSettings() {
  showBehavior.value = false
  townAdmin.value?.showSettings()
  showAdmin.value = true
}
const dialogueInputBlocked = computed(() => showBehavior.value || dialogueOpen.value || dialogueOpening.value || showWalletPanel.value
  || showBuildingFeatures.value
  || lifeMoving.value || showTravelPanel.value || traveling.value)
const worldScope = computed(() => ({ worldId: town.snapshot?.worldId || '', worldEpoch: town.snapshot?.worldEpoch ?? 0 }))
const showAdmin = ref(false)
const showWizard = ref(false)
const dragging = ref(false)
const carryState = ref(null)
const carryNotice = ref('')
let carryNoticeTimer = null
let carryTheme = null
let carryColors = {}
function refreshCarryColors() {
  const theme = document.documentElement.getAttribute('data-theme') || 'warm'
  if (carryTheme === theme) return
  carryTheme = theme
  const style = getComputedStyle(document.documentElement)
  const color = name => style.getPropertyValue(name).trim()
  carryColors = { accent: color('--accent'), danger: color('--fun-orange'),
    paper: color('--bg-secondary'), ink: color('--text-primary') }
}

// 顶栏动作的统一禁用口径：编辑中 / 管理面板 / 开镇向导 / 画布被对话、建筑面板或过场占住。
// 顶栏按钮不再各写一份 `editing || showAdmin || showWizard || dialogueInputBlocked`。
const uiLocked = computed(() => editing.value || showAdmin.value || showWizard.value || dialogueInputBlocked.value || !!carryState.value)
const travelTarget = computed(() => town.maps.find(m => m.id === travelTargetId.value) || null)
const travelReadyCount = computed(() => town.maps.filter(m => m.status === 'ready').length)
const travelCanDepart = computed(() => !!travelTarget.value && travelTarget.value.status === 'ready'
  && travelTarget.value.id !== town.currentMapId && !traveling.value && !travelLoading.value)
const travelFlavor = computed(() => {
  const m = travelTarget.value
  if (!m) return ''
  if (m.status !== 'ready') return '这里的地还没画好，等镇子建成再来。'
  return `${m.cols}×${m.rows} 的小镇 · ${m.residentCount} 位居民住在那里`
})

// 键盘移动（等距屏幕方向 → 逻辑格对角）
const keysDown = new Set()
let moveTimer = null

watch(dialogueInputBlocked, blocked => {
  if (!blocked) return
  clearMovementKeys()
  cancelCarry()
  onCanvasLeave()
}, { flush: 'sync' })
watch(() => [town.snapshot?.worldId, town.snapshot?.worldEpoch], () => {
  showWalletPanel.value = false
  showTravelPanel.value = false; travelTargetId.value = null; travelError.value = ''
  renamingMapId.value = null; renameDraft.value = ''; renameError.value = ''
  ++lifeMoveRequest; lifeMoving.value = false; lifeMoveError.value = ''
})
watch(() => [town.snapshot?.worldId, town.snapshot?.worldEpoch,
  chatCharacterId.value == null || agents.value.some(agent => agent.actorId === dialogueContext.value?.actorId && agent.characterId === chatCharacterId.value)], () => {
  if (!dialogueOpen.value || !dialogueContext.value) return
  if (town.snapshot?.worldId !== dialogueContext.value.worldId || town.snapshot?.worldEpoch !== dialogueContext.value.worldEpoch
      || (chatCharacterId.value != null && !agents.value.some(agent => agent.actorId === dialogueContext.value.actorId && agent.characterId === chatCharacterId.value))) {
    closeDialogue()
    dialogueError.value = '小镇或人物已变化，请重新选择邻居。'
  }
})

// ── 编辑器状态 ──
const editing = ref(false)
// 编辑器固定「开始编辑时的那张图」：多地图下保存必须写回这张，不能读保存时的当前图
let editMapId = null
const editTool = ref('ground')
const libKind = ref('ground')
const selectedAssetId = ref(null)
const genDesc = ref('')
// 建筑/道具新素材的占地档位；地砖/道路是固定 128×64 菱形贴图，不涉及占地
const genFootprint = ref('1x1')
watch(libKind, (kind) => {
  if (kind === 'building') genFootprint.value = '2x2'
  else if (kind === 'prop') genFootprint.value = '1x1'
})
const generating = ref(false)
const savingMap = ref(false)
const townAssets = ref([])
const assetManager = reactive({ open: false, asset: null })
const pendingDeleteAsset = ref(null)
const deleting = ref(false)
const deleteError = ref('')

const editLayers = ref(null)
const editLocations = ref([])
const paintDrag = ref(null)
const ghostCell = ref(null)
const poiEdit = ref(null)

const TOOLS = [
  { id: 'ground', icon: '🟩', label: '地砖画笔（点涂/拖动刷矩形）' },
  { id: 'road', icon: '🟨', label: '道路画笔' },
  { id: 'place', icon: '🏠', label: '放置建筑/道具（点击处为朝向镜头的底角格）' },
  { id: 'delete', icon: '🧨', label: '删除对象' },
  { id: 'block', icon: '🚧', label: '阻挡涂刷（右键恢复可走）' },
  { id: 'unblock', icon: '🚶', label: '恢复可走' },
  { id: 'poi', icon: '📍', label: 'POI 绑定（点建筑）' },
]
const LIB_TABS = [
  { id: 'ground', label: '地砖' },
  { id: 'road', label: '道路' },
  { id: 'building', label: '建筑' },
  { id: 'prop', label: '道具' },
]
const genKindLabel = computed(() => LIB_TABS.find(t => t.id === libKind.value)?.label || '')

const canvasClass = computed(() => ({
  'is-hoverable': !!hoverAgentKey.value || !!hoverSpotKey.value,
  'is-editing': editing.value,
  'is-panning': dragging.value,
  'is-traveling': traveling.value,
  'is-carrying': !!carryState.value,
}))

const mapDisplayName = computed(() => renderMap.value?.name || mapMeta.value?.name || '邻舍小镇')

const libAssets = computed(() => townAssets.value.filter(a => a.kind === libKind.value))
const selectedAsset = computed(() => townAssets.value.find(a => a.id === selectedAssetId.value) || null)

const currentToolHint = computed(() => {
  const t = TOOLS.find(t => t.id === editTool.value)
  if (['ground', 'road', 'place'].includes(editTool.value) && !selectedAsset.value) {
    return '先在左侧素材库选一张素材'
  }
  return t?.label || ''
})

const weatherText = computed(() => {
  const w = weather.value
  if (!w) return ''
  return [w.text, formatTownTemperature(w.temperature)].filter(Boolean).join(' ')
})

const weatherIcon = computed(() => {
  const t = weather.value?.text || ''
  if (/雷/.test(t)) return '⛈️'
  if (/雨/.test(t)) return '🌧️'
  if (/雪/.test(t)) return '❄️'
  if (/雾|霾/.test(t)) return '🌫️'
  if (/阴/.test(t)) return '☁️'
  if (/云/.test(t)) return '⛅'
  if (/晴/.test(t)) return '☀️'
  return '🌤️'
})

// ── 实体拾取与插值 ──

function agentDisplayPos(a) {
  if (!a.path || a.path.length === 0 || !a.moveStartedAt) {
    return { x: a.x, y: a.y, moving: false, dx: 0, dy: 0 }
  }
  const cells = ((Date.now() - a.moveStartedAt) / 1000) * (a.speed || 0.5)
  if (cells <= 0) return { x: a.x, y: a.y, moving: true, dx: 0, dy: 0 }
  const idx = Math.floor(cells)
  if (idx >= a.path.length) return { x: a.path[a.path.length - 1].x, y: a.path[a.path.length - 1].y, moving: false, dx: 0, dy: 0 }
  const prev = idx === 0 ? { x: a.x, y: a.y } : a.path[idx - 1]
  const target = a.path[idx]
  const frac = cells - idx
  return {
    x: prev.x + (target.x - prev.x) * frac,
    y: prev.y + (target.y - prev.y) * frac,
    moving: true,
    dx: Math.sign(target.x - prev.x),
    dy: Math.sign(target.y - prev.y),
  }
}

const facing = reactive({}) // agentKey -> 'down'|'up'|'left'|'right'

function agentFacing(a, pos) {
  if (pos.moving) {
    // 两方向素材按屏幕纵向速度选择：screen dy = 16 * (dx + dy)。
    facing[a.agentKey] = pos.dx + pos.dy < 0 ? 'up' : 'down'
  }
  if (!pos.moving) {
    const toward = street.value.moments.get(a.agentKey)?.facing
    if (toward && a.sprites?.[toward]) return toward
  }
  return facing[a.agentKey] || 'down'
}

function hitAgent(cssX, cssY) {
  return hdRenderer?.pick({ x: cssX, y: cssY }, { agentsOnly: true })?.agent || null
}

// ── 世界里的建筑：点一下就能展开互动与奇遇，不必先走到门口 ──
// 热区直接来自地图地点；互动目录（奇遇邀请/交易）由互动接口按建筑与岗位实时给出。
const venueSpots = computed(() => {
  const map = renderMap.value
  // /api/town/map 的地点带 objectId，是画布所画的那一份；载荷还没到时退回快照地点，两处同源。
  const places = map?.locations?.length ? map.locations : (locations.value || [])
  const objectById = new Map((map?.layers?.objects || []).map(item => [item.id, item]))
  const assetById = new Map((map?.assets || []).map(item => [item.id, item]))
  const rows = []
  for (const location of places) {
    if (!location || !Number.isInteger(location.x) || !Number.isInteger(location.y)) continue
    const object = location.objectId ? objectById.get(location.objectId) : null
    const rect = object ? objectRect(object, assetById.get(object.assetId)?.meta || {}) : null
    rows.push({ displayName: location.name, location, rect })
  }
  return rows
})
/** 按格子找热区：建筑占地整块都算，没绑建筑的地点按锚点半径算。 */
function spotAtCell(cell) {
  if (!cell || cell.x < 0 || cell.y < 0) return null
  let best = null
  for (const spot of venueSpots.value) {
    const { location, rect } = spot
    if (rect && cell.x >= rect.x0 - 1 && cell.x <= rect.x1 + 1 && cell.y >= rect.y0 - 1 && cell.y <= rect.y1 + 1) return spot
    const distance = Math.max(Math.abs(cell.x - location.x), Math.abs(cell.y - location.y))
    if (distance <= (location.radius ?? 2) && (!best || distance < best.distance)) best = { spot, distance }
  }
  return best ? best.spot : null
}
function hitWorldSpot(cssX, cssY) {
  if (!venueSpots.value.length) return null
  if (hdRenderer) {
    const picked = hdRenderer.pick({ x: cssX, y: cssY })
    // 点在建筑立面上时以真正命中那栋楼为准，避免被它身后的格子抢先。
    if (picked?.kind === 'object') {
      const objectId = picked.object?.id
      return venueSpots.value.find(spot => spot.location.objectId && spot.location.objectId === objectId) || null
    }
  }
  return spotAtCell(screenToCell(cssX, cssY))
}
/** 玩家是否已经站在地点范围内（与 townService.hasArrived 同一口径：不动且切比雪夫距离 ≤ 半径）。 */
function playerAtLocation(location) {
  const me = player.value
  if (!me || !location) return false
  const pos = agentDisplayPos(me)
  if (pos.moving) return false
  return Math.max(Math.abs(pos.x - location.x), Math.abs(pos.y - location.y)) <= (location.radius ?? 2)
}
/**
 * 后台把角色送到建筑门口。走不到不提示：建筑功能本身不要求到店（服务端只校验人在当前地图），
 * 只有经营者出面的服务/打工/交易要玩家站在地点范围内，那种情况由办理时的 NOT_ARRIVED 兜底。
 */
async function walkToSpot(spot, request = ++lifeMoveRequest) {
  const current = () => !disposed && request === lifeMoveRequest
  lifeMoveError.value = ''
  try {
    const result = await town.movePlayer(spot.location.x, spot.location.y)
    if (result?.ok === false) throw new Error('这个门口暂时走不过去，请稍后再试。')
  } catch (err) {
    if (current()) lifeMoveError.value = err?.message || '这个门口暂时走不过去，请稍后再试。'
  }
}
/**
 * 点建筑：立刻唤起面板，不再等角色走到门口。
 * 服务端对建筑功能只校验「人在当前地图」（execute/accept 里的 NOT_ARRIVED 是跨地图守卫，
 * 见计划第 9.2 节），把「到店」当前置只会连远程看一眼店铺都做不到。
 * 角色仍在后台走过去：经营者出面的服务/打工/交易确实要求玩家站在地点范围内。
 */
function enterWorldSpot(spot) {
  if (!spot || editing.value || showAdmin.value || showWizard.value || dialogueInputBlocked.value) return
  lifeMoveError.value = ''
  // 建筑有专有 UI（店铺舞台）：点建筑直接开门，不再经过居民互动纸面板
  shopStage.value = { locationKey: spot.location.key, mapId: town.currentMapId,
    buildingName: spot.displayName, featureId: '' }
  if (!playerAtLocation(spot.location)) walkToSpot(spot, ++lifeMoveRequest)
}

// ── 点击/拖拽交互 ──

// 统一走 Pointer Events（鼠标 / 手指 / 触控笔一条路径）。之前只绑 mouse*，
// 在触摸设备上只能拿到浏览器合成的兼容鼠标事件：手指一滑动，浏览器就把手势
// 当成页面滚动接管，mousemove 直接断掉，于是地图拖不动。配合样式表里
// .town-canvas 的 touch-action: none，拖拽才会稳定走我们自己的平移逻辑。
// e.offsetX / e.offsetY 是元素本地坐标系下的偏移（已经扣掉 CSS transform），
// 所以手机竖屏里那层 rotate(90deg) 不用再手动换算，命中测试和位移都直接可用。

let downInfo = null
let suppressClick = false

function carryMessage(text) {
  clearTimeout(carryNoticeTimer)
  carryNotice.value = text
  carryNoticeTimer = setTimeout(() => { carryNotice.value = '' }, 3200)
}
function carryProject(pos) {
  return hdRenderer?.project({ x: pos.x + .5, y: 0, z: pos.y + .5 }) || { x: 0, y: 0 }
}
function carryDropCell(point) {
  const g = carryState.value
  const p = carryGroundPoint({ ...g, point })
  const cell = screenToCell(p.x, p.y)
  if (!inBounds(cell) || blockedCells.has(`${cell.x},${cell.y}`)) return null
  const occupied = [...agents.value, ...(player.value ? [player.value] : [])].some(a => {
    if (a.actorId === g?.agent.actorId) return false
    const pos = agentDisplayPos(a)
    return Math.round(pos.x) === cell.x && Math.round(pos.y) === cell.y
  })
  return occupied ? null : cell
}
const residentCarry = createResidentCarry({
  request: api.carryTownActor,
  scope: () => ({ ...worldScope.value, mapId: town.currentMapId }),
  dropCell: carryDropCell,
  changed: value => { carryState.value = value },
  started: g => {
    clearMovementKeys(); followPlayer = false; dragging.value = false
    suppressClick = true
    if (downInfo) downInfo.moved = true
    const feet = carryProject(agentDisplayPos(g.agent))
    g.gripOffset = { x: feet.x - g.initial.x, y: feet.y - g.initial.y }
    g.direction = facing[g.agent.agentKey] || 'down'
    try { canvasEl.value?.setPointerCapture(g.pointerId) } catch { /* pointer already released */ }
    carryNotice.value = ''; clearTimeout(carryNoticeTimer)
  },
  settled: (result, g) => {
    if (g.scope.mapId !== town.currentMapId || g.scope.worldId !== worldScope.value.worldId
      || g.scope.worldEpoch !== worldScope.value.worldEpoch) return
    const a = agents.value.find(a => a.actorId === g.agent.actorId)
    if (a && result.position) Object.assign(a, result.position, { path: [], moveStartedAt: 0 })
    if (result.message) carryMessage(result.message)
    else if (result.returned) carryMessage('已轻轻放回原处')
  },
  error: err => { if (!disposed) { carryMessage(err.message || '没有拎稳，请再试一次'); town.fetchState().catch(() => {}) } },
})
const carryPoint = e => ({ x: e.offsetX, y: e.offsetY, pointerId: e.pointerId })
function cancelCarry() {
  const pointerId = residentCarry.pointerId
  residentCarry.abort()
  try { if (canvasEl.value?.hasPointerCapture(pointerId)) canvasEl.value.releasePointerCapture(pointerId) } catch { /* no capture */ }
}
function onCarryCaptureLost() {
  if (['starting', 'held'].includes(residentCarry.phase)) { cancelCarry(); downInfo = null }
}
function onTownBlur() { clearMovementKeys(); onCanvasCancel() }
watch(() => [town.currentMapId, town.snapshot?.worldId, town.snapshot?.worldEpoch, renderMap.value?.version,
  editing.value, showAdmin.value, showWizard.value, activityPanelOpen.value], () => cancelCarry())

function onCanvasDown(e) {
  residentPan = null
  if (dialogueInputBlocked.value || showAdmin.value || showWizard.value) return
  if (downInfo && e.pointerId !== downInfo.pointerId) { onCanvasCancel(); return }
  if (residentCarry.active || pinchDistance !== null) return
  suppressClick = false
  downInfo = { x: e.offsetX, y: e.offsetY, button: e.button, moved: false, pointerId: e.pointerId }
  if (!editing.value && e.button === 0 && initialized.value && hdRenderer) {
    residentCarry.down(carryPoint(e), hitAgent(e.offsetX, e.offsetY), e.pointerType)
  }
  if (editing.value && e.button === 0) {
    const cell = screenToCell(e.offsetX, e.offsetY)
    if (['ground', 'road'].includes(editTool.value) && selectedAsset.value && inBounds(cell)) {
      paintDrag.value = { startCell: cell, lastCell: cell }
      paintCell(cell)
    }
  }
}

function onCanvasMove(e) {
  if (dialogueInputBlocked.value) return
  if (residentCarry.move(carryPoint(e))) return
  if (downInfo && e.pointerId !== downInfo.pointerId) return
  if (editing.value) {
    ghostCell.value = screenToCell(e.offsetX, e.offsetY)
    if (paintDrag.value) {
      const cell = screenToCell(e.offsetX, e.offsetY)
      // 越界时保持最后一个界内格：拾取在地图外只会返回 {-1,-1}，
      // 松手的矩形填充按 start→last 两点取整片，混入界外点会沿边界刷出一大片
      if (inBounds(cell)) paintDrag.value.lastCell = cell
      paintCell(paintDrag.value.lastCell)
    }
  }
  if (downInfo && !downInfo.moved && Math.hypot(e.offsetX - downInfo.x, e.offsetY - downInfo.y) > 8) {
    downInfo.moved = true
  }
  // 拎起等待期不启动平移：手指轻微晃动先算「想拎」，超过触摸容差 abort 后才放行拖动，
  // 否则长按的一点点抖动会同时平移地图、又把拎起 abort 掉
  if (downInfo && downInfo.moved && !dragging.value
    && (!editing.value || downInfo.button !== 0) && residentCarry.phase !== 'waiting') {
    dragging.value = true
  }
  if (dragging.value && downInfo) {
    const dx = (e.offsetX - downInfo.x) / cam.zoom
    const dy = (e.offsetY - downInfo.y) / cam.zoom
    cam.x -= dx
    cam.y -= dy
    followPlayer = false
    downInfo.x = e.offsetX
    downInfo.y = e.offsetY
  }
  // 手指没有悬停态，拖动地图时不用一路做命中测试
  if (e.pointerType === 'touch') return
  hoverAgentKey.value = editing.value ? null : (hitAgent(e.offsetX, e.offsetY)?.agentKey || null)
  hoverSpotKey.value = editing.value || hoverAgentKey.value ? null : (spotAtCell(screenToCell(e.offsetX, e.offsetY))?.businessKey || null)
}

function onCanvasUp(e) {
  // 触摸 / 笔尖的点按不再依赖浏览器 click（touchstart 已 preventDefault，部分浏览器
  // 却仍会补发），统一自判并吞掉原生 click，行为在所有内核上确定一致
  const selfTap = e?.pointerType === 'touch' || e?.pointerType === 'pen'
  if (residentCarry.up(carryPoint(e))) {
    suppressClick = true; downInfo = null; dragging.value = false
    return
  }
  if (downInfo && e.pointerId !== downInfo.pointerId) return
  if (!downInfo) { suppressClick = true; return }
  const moved = !!downInfo.moved
  suppressClick = selfTap || moved
  if (editing.value && paintDrag.value && moved) {
    fillRect(paintDrag.value.startCell, paintDrag.value.lastCell)
  }
  paintDrag.value = null
  dragging.value = false
  downInfo = null
  // 手指抬起后没有 mouseleave 那种收尾，高亮得自己清掉
  if (selfTap) {
    hoverAgentKey.value = null
    hoverSpotKey.value = null
    if (!moved && !dialogueInputBlocked.value) handleCanvasTap(e)
    suppressClick = true
  }
}

// ── 触摸适配：浏览器手势完全让位 ──
// touchstart 起就 preventDefault：长按不再触发浏览器菜单 / 文本选择（那会 pointercancel
// 掉拎起手势——平板上「长按拎不起来」的根因），滚动 / 双击缩放也一并禁掉
// （touch-action: none 只管标准手势，管不住各家浏览器壳的长按菜单）。
// 代价是触摸不再派发 click / dblclick：点按与双击改由 onCanvasUp 自行判定（handleCanvasTap）。
let pinchDistance = null
const touchDistance = touches => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY)
function onCanvasTouchStart(e) {
  e.preventDefault()
  if (e.touches.length > 1) {
    onCanvasCancel()
    lastTapInfo.time = 0
    pinchDistance = touchDistance(e.touches)
  }
}
function onCanvasTouchMove(e) {
  e.preventDefault()
  if (pinchDistance === null || e.touches.length < 2) return
  const distance = touchDistance(e.touches)
  if (!dialogueInputBlocked.value && !showAdmin.value && !showWizard.value && pinchDistance > 0) {
    cam.zoom = Math.min(2.5, Math.max(0.5, cam.zoom * distance / pinchDistance))
    followPlayer = false
  }
  pinchDistance = distance
}
function onCanvasTouchEnd(e) {
  e.preventDefault()
  if (e.touches.length < 2) pinchDistance = null
}

// 触摸 / 笔尖的点按与双击（对齐桌面 click / dblclick 语义：点人开对话、点地移动、双击跟随）
let lastTapInfo = { time: 0, x: 0, y: 0 }
function handleCanvasTap(e) {
  const now = Date.now()
  const isDoubleTap = now - lastTapInfo.time < 350
    && Math.hypot(e.offsetX - lastTapInfo.x, e.offsetY - lastTapInfo.y) < 40
  lastTapInfo = isDoubleTap ? { time: 0, x: 0, y: 0 } : { time: now, x: e.offsetX, y: e.offsetY }
  if (isDoubleTap) {
    if (!editing.value) followPlayer = true
    return
  }
  suppressClick = false
  onCanvasClick(e)
}

// pointercancel（手势被系统接管、来电等）：只收尾，不能算成“移动过”，
// 否则 suppressClick 会留着把下一次正常点击吃掉。
function onCanvasCancel() {
  cancelCarry()
  paintDrag.value = null
  dragging.value = false
  downInfo = null
  suppressClick = false
  hoverAgentKey.value = null
  hoverSpotKey.value = null
}

function onCanvasLeave() {
  if (residentCarry.active) return
  cancelCarry()
  paintDrag.value = null
  dragging.value = false
  downInfo = null
  hoverAgentKey.value = null
  hoverSpotKey.value = null
}

function onCanvasClick(e) {
  if (dialogueInputBlocked.value || residentCarry.active) return
  if (suppressClick || downInfo?.moved) { suppressClick = false; return }
  if (!loaded.value) return
  if (editing.value) {
    handleEditClick(e)
    return
  }
  if (!initialized.value) return
  const hit = hitAgent(e.offsetX, e.offsetY)
  if (hit) {
    // 入住角色与居民同口径：点一下直接开对话舞台（立绘 + 对话框），不再弹资料卡。
    // 经营者也不例外——店铺入口只留在建筑热区上（hitWorldSpot），点人永远是对话。
    if (hit.characterId) { goChat(hit.characterId); return }
    openDialogue(hit)
    return
  }
  const spot = hitWorldSpot(e.offsetX, e.offsetY)
  if (spot) { enterWorldSpot(spot); return }
  const cell = screenToCell(e.offsetX, e.offsetY)
  if (!inBounds(cell) || blockedCells.has(`${cell.x},${cell.y}`)) return
  town.movePlayer(cell.x, cell.y).catch(err => {
    if (realignAfterStaleMap(err)) return
    console.warn('[town] move failed:', err?.message)
  })
}

function onCanvasRightClick(e) {
  // A touch long-press menu must not cancel the pickup it just started.
  if (e.pointerType === 'touch' || downInfo?.button === 0) return
  if (residentCarry.active) { cancelCarry(); downInfo = null; return }
  if (dialogueInputBlocked.value) return
  if (editing.value && editTool.value === 'block') {
    const cell = screenToCell(e.offsetX, e.offsetY)
    paintBlock(cell, 0) // 右键 = 手动清障（恢复可走）
  }
}

function onDblClick() {
  if (dialogueInputBlocked.value || residentCarry.active) return
  if (!editing.value) followPlayer = true
}

function onWheel(e) {
  if (dialogueInputBlocked.value || residentCarry.active) return
  const factor = e.deltaY < 0 ? 1.12 : 0.89
  const newZoom = Math.min(2.5, Math.max(0.5, cam.zoom * factor))
  const before = screenToWorld(e.offsetX, e.offsetY)
  cam.zoom = newZoom
  const after = screenToWorld(e.offsetX, e.offsetY)
  cam.x += before.x - after.x
  cam.y += before.y - after.y
  if (Math.abs(newZoom - 1) > 0.01) followPlayer = false
}

// ── 键盘移动：等距屏幕方向 → 逻辑格 ──

const KEY_DIRS = {
  KeyW: [-1, 0], ArrowUp: [-1, 0],      // 屏幕左上
  KeyD: [0, -1], ArrowRight: [0, -1],   // 屏幕右上
  KeyS: [1, 0], ArrowDown: [1, 0],      // 屏幕右下
  KeyA: [0, 1], ArrowLeft: [0, 1],      // 屏幕左下
}

function onKeyDown(e) {
  if (e.code === 'Escape' && residentCarry.active) {
    e.preventDefault(); cancelCarry(); downInfo = null; suppressClick = true; return
  }
  if (uiLocked.value) return
  if (e.isComposing || document.activeElement?.closest('input, textarea, [contenteditable="true"], [role="combobox"], [role="listbox"]')) return
  if (KEY_DIRS[e.code]) {
    e.preventDefault()
    keysDown.add(e.code)
    if (!moveTimer) {
      stepByKey()
      moveTimer = setInterval(stepByKey, 170)
    }
  }
}

function onKeyUp(e) {
  keysDown.delete(e.code)
  if (keysDown.size === 0 && moveTimer) {
    clearInterval(moveTimer)
    moveTimer = null
  }
}

function clearMovementKeys() {
  keysDown.clear()
  if (moveTimer) { clearInterval(moveTimer); moveTimer = null }
}

function stepByKey() {
  if (uiLocked.value || document.hidden) { clearMovementKeys(); return }
  for (const code of keysDown) {
    const [dx, dy] = KEY_DIRS[code] || [0, 0]
    if (dx || dy) {
      town.movePlayerDir(dx, dy).catch(err => { realignAfterStaleMap(err) })
      break
    }
  }
}

// ── 编辑器操作 ──

function toggleEdit() {
  if (editing.value) cancelEdit()
  else beginEdit()
}

function beginEdit() {
  const m = renderMap.value
  if (!m) return
  editMapId = m.id ?? town.currentMapId ?? null
  editLayers.value = JSON.parse(JSON.stringify(m.layers))
  editLocations.value = JSON.parse(JSON.stringify(m.locations || locations.value.map(normalizeLocation)))
  editing.value = true
  editTool.value = 'ground'
  staticDirty = true
  fetchAssetsList()
}

function normalizeLocation(l) {
  return {
    id: l.id, key: l.key, name: l.name, aliases: l.aliases || [],
    capabilities: l.capabilities || ['service'], businessKind: l.businessKind,
    kind: l.kind, x: l.x, y: l.y, radius: l.radius, ambient: l.ambient || '', objectId: null,
  }
}

function cancelEdit() {
  editing.value = false
  editLayers.value = null
  editLocations.value = []
  poiEdit.value = null
  staticDirty = true
}

async function fetchAssetsList() {
  try {
    const data = await api.fetchTownAssets()
    townAssets.value = data.assets || []
  } catch (err) {
    console.warn('[town] assets fetch failed:', err?.message)
  }
}

function selectAsset(asset) {
  if (asset.status !== 'ready') return
  selectedAssetId.value = asset.id
  if (asset.kind === 'building' || asset.kind === 'prop') editTool.value = 'place'
  else editTool.value = asset.kind
}

async function regenAsset(asset) {
  try {
    await api.regenerateTownAsset(asset.id, {})
  } catch (err) {
    console.warn('[town] regen failed:', err?.message)
  }
}

function openAssetManager(asset) {
  if (asset?.status !== 'ready') return
  assetManager.asset = asset
  assetManager.open = true
}

function regenerateManagedAsset(asset) {
  return api.regenerateTownAsset(asset.id, {}).then(data => data.asset)
}

function onManagedAssetUpdated() {
  fetchAssetsList()
  town.fetchMap().catch(() => {})
}

function requestDeleteAsset(asset) {
  if (!asset?.id || deleting.value) return
  pendingDeleteAsset.value = asset
  deleteError.value = ''
}

function cancelDeleteAsset() {
  if (deleting.value) return
  pendingDeleteAsset.value = null
  deleteError.value = ''
}

async function confirmDeleteAsset() {
  const asset = pendingDeleteAsset.value
  if (!asset?.id || deleting.value) return
  deleting.value = true
  deleteError.value = ''
  try {
    await api.deleteTownAsset(asset.id)
    if (selectedAssetId.value === asset.id) selectedAssetId.value = null
    pendingDeleteAsset.value = null
    await fetchAssetsList()
  } catch (err) {
    deleteError.value = err?.message || '删除失败，请重试'
    console.warn('[town] delete failed:', err?.message)
  } finally {
    deleting.value = false
  }
}

async function generateAsset() {
  const desc = genDesc.value.trim()
  if (!desc || generating.value) return
  generating.value = true
  try {
    const meta = { desc }
    // 占地写进 meta：提示词比例、成品像素宽 (w+h)*64、地图放置占格都按它算；
    // 道具标 footprintKind 与向导清单同口径（阻挡格按道具规则，不按建筑留门）
    if (libKind.value === 'building' || libKind.value === 'prop') {
      meta.footprint = parseTownFootprint(genFootprint.value)
      if (libKind.value === 'prop') meta.footprintKind = 'prop'
    }
    await api.createTownAsset({ kind: libKind.value, key: null, name: desc.slice(0, 12), desc, meta })
    genDesc.value = ''
    setTimeout(fetchAssetsList, 800)
  } catch (err) {
    console.warn('[town] generate failed:', err?.message)
  } finally {
    generating.value = false
  }
}

function ensureLayer(name) {
  const m = renderMap.value
  const layers = editLayers.value
  if (!layers || !m) return null
  if (!Array.isArray(layers[name])) {
    layers[name] = Array.from({ length: m.rows }, () => Array(m.cols).fill(name === 'blockOverride' ? -1 : null))
  }
  return layers[name]
}

function paintCell(cell) {
  const layer = ensureLayer(editTool.value === 'ground' ? 'ground' : 'road')
  if (!layer || !inBounds(cell)) return
  layer[cell.y][cell.x] = selectedAssetId.value
  staticDirty = true
}

function fillRect(a, b) {
  const layer = ensureLayer(editTool.value === 'ground' ? 'ground' : 'road')
  if (!layer) return
  const x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x)
  const y0 = Math.min(a.y, b.y), y1 = Math.max(a.y, b.y)
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (inBounds({ x, y })) layer[y][x] = selectedAssetId.value
    }
  }
  staticDirty = true
}

function paintBlock(cell, value) {
  const layer = ensureLayer('blockOverride')
  if (!layer || !inBounds(cell)) return
  layer[cell.y][cell.x] = value
  staticDirty = true
}

/** 建筑/道具 footprint 的逻辑矩形 [x0..x1] × [y0..y1]（obj.x = x0 左上列，obj.y = y1 底行） */
function objRect(obj) {
  return objectRect(obj, assetById(obj.assetId)?.meta)
}

function objectContainsCell(obj, cell) {
  const r = objRect(obj)
  return cell.x >= r.x0 && cell.x <= r.x1 && cell.y >= r.y0 && cell.y <= r.y1
}

function handleEditClick(e) {
  const cell = screenToCell(e.offsetX, e.offsetY)
  if (!inBounds(cell)) return
  const layers = editLayers.value
  if (!layers) return

  if (['ground', 'road'].includes(editTool.value)) {
    if (!selectedAsset.value) return
    fillRect(cell, cell)
    return
  }

  if (editTool.value === 'unblock') { paintBlock(cell, 0); return }
  if (editTool.value === 'block') {
    paintBlock(cell, 1)
    return
  }

  if (editTool.value === 'place') {
    placeObject(cell)
    return
  }

  if (editTool.value === 'delete') {
    const idx = layers.objects.findIndex(o => objectContainsCell(o, cell))
    if (idx >= 0) {
      layers.objects.splice(idx, 1)
      staticDirty = true
    }
    return
  }

  if (editTool.value === 'poi') {
    const obj = layers.objects.find(o => objectContainsCell(o, cell))
    if (obj) {
      const asset = assetById(obj.assetId)
      const fp = asset?.meta?.footprint
      const existing = editLocations.value.find(l => l.objectId === obj.id)
      poiEdit.value = existing ? { ...existing } : {
        objectId: obj.id,
        key: (asset?.key || 'poi').replace(/[^a-z0-9_]/g, '_'),
        name: asset?.name || '',
        capabilities: asset?.meta?.capabilities || ['service'], businessKind: asset?.meta?.businessKind,
        aliases: [],
        kind: 'place',
        // 锚点 = 朝向镜头的底角格（门前）
        x: obj.x + (fp?.w || 1) - 1,
        y: obj.y,
        radius: 2,
        ambient: '',
      }
    }
  }
}

function placeObject(cell) {
  const asset = selectedAsset.value
  if (!asset || !['building', 'prop'].includes(asset.kind)) return
  const fp = asset.meta?.footprint || { w: 1, h: 1 }
  const m = renderMap.value
  // 点击格 = 底角格（最靠近镜头的一格）
  const x0 = cell.x - (fp.w - 1)
  const y1 = cell.y
  const y0 = y1 - fp.h + 1
  if (x0 < 0 || y0 < 0 || x0 + fp.w > m.cols || y1 >= m.rows) return
  editLayers.value.objects.push({ assetId: asset.id, x: x0, y: y1, flip: false })
  staticDirty = true
}

function savePoiEdit() {
  const p = poiEdit.value
  if (!p?.name) { poiEdit.value = null; return }
  p.key = String(p.key || p.name).trim().toLowerCase().replace(/[^a-z0-9_]/g, '_') || `poi_${Date.now()}`
  p.aliases = String(p.aliasText || '').split(/[,，、]/).map(s => s.trim()).filter(Boolean)
  const idx = editLocations.value.findIndex(l => l.key === p.key || (p.objectId && l.objectId === p.objectId))
  if (idx >= 0) editLocations.value.splice(idx, 1, { ...p })
  else editLocations.value.push({ ...p })
  poiEdit.value = null
}

async function saveEditor() {
  if (!editLayers.value || savingMap.value) return
  savingMap.value = true
  try {
    const m = renderMap.value
    await api.saveTownMap({
      mapId: editMapId ?? m.id ?? null,
      name: m.name,
      cols: m.cols,
      rows: m.rows,
      tileSize: HW * 2,
      layers: editLayers.value,
      locations: editLocations.value.map(l => ({
        key: l.key, name: l.name, aliases: l.aliases, kind: l.kind,
        capabilities: l.capabilities, businessKind: l.businessKind,
        x: l.x, y: l.y, radius: l.radius, ambient: l.ambient, objectId: l.objectId ?? null,
      })),
    })
    cancelEdit()
    town.fetchState().catch(() => {})
    town.fetchMap().catch(() => {})
  } catch (err) {
    loadError.value = '保存失败：' + (err?.message || '未知错误')
  } finally {
    savingMap.value = false
  }
}

function onTownApplied() {
  showWizard.value = false
  town.clearDraftPreview()
  town.fetchState().catch(() => {})
  // 新镇建成后不会自动把玩家搬过去，只更新出行目录（服务端也会广播 town_map_updated）
  town.fetchMaps().catch(() => {})
}

// 世界里还没有镇：向导是「开镇」；已经有镇（管理面板「新建小镇」）时是「再建一座」，
// 后者不续跑上一次的完成态，直接从配置步重新选世界观。
const wizardNewTown = ref(false)
function openFirstTown() { wizardNewTown.value = false; showWizard.value = true }
function openNewTown() {
  closeTravelPanel()
  showAdmin.value = false
  wizardNewTown.value = true
  showWizard.value = true
}

// ── 渲染 ──

/** 地砖贴图绘制尺寸：宽 = 菱形全宽 2*HW，高按贴图纵横比 */
function groundTileDrawSize(img) {
  const w = HW * 2
  const h = img.naturalWidth ? w * (img.naturalHeight / img.naturalWidth) : w / 2
  return { w, h }
}

function diamondPath(c, cx, cy, hw, hh) {
  c.beginPath(); c.moveTo(cx, cy - hh); c.lineTo(cx + hw, cy)
  c.lineTo(cx, cy + hh); c.lineTo(cx - hw, cy); c.closePath()
}
function drawEditorOverlays(c) {
  const m = renderMap.value
  const layers = editing.value ? editLayers.value : m?.layers
  if (!m || !layers) return

  // 地图边界：提示可绘制的范围（画笔越界不生效）
  {
    const n = cellTopWorld(0, 0)
    const e = cellTopWorld(m.cols - 1, 0)
    const s = cellTopWorld(m.cols - 1, m.rows - 1)
    const w = cellTopWorld(0, m.rows - 1)
    c.save()
    c.beginPath()
    c.moveTo(n.x, n.y)
    c.lineTo(e.x + HW, e.y + HH)
    c.lineTo(s.x, s.y + 2 * HH)
    c.lineTo(w.x - HW, w.y + HH)
    c.closePath()
    c.setLineDash([10, 6])
    c.strokeStyle = 'rgba(224, 123, 108, 0.85)'
    c.lineWidth = 2
    c.stroke()
    c.restore()
  }

  // 阻挡格：菱形红叉
  const override = layers.blockOverride
  if (Array.isArray(override)) {
    c.save()
    c.strokeStyle = 'rgba(220, 90, 70, 0.55)'
    c.lineWidth = 1.5
    for (let y = 0; y < m.rows; y++) {
      for (let x = 0; x < m.cols; x++) {
        if (override[y]?.[x] === 1) {
          const t = cellTopWorld(x, y)
          c.beginPath()
          c.moveTo(t.x, t.y + HH * 0.5)
          c.lineTo(t.x + HW * 0.6, t.y + HH)
          c.moveTo(t.x + HW * 0.6, t.y + HH * 0.5)
          c.lineTo(t.x, t.y + HH)
          c.stroke()
        }
      }
    }
    c.restore()
  }

  // 放置 ghost 预览
  const cell = ghostCell.value
  if (cell && inBounds(cell) && ['ground', 'road', 'place'].includes(editTool.value) && selectedAsset.value) {
    const asset = selectedAsset.value
    const fp = asset.meta?.footprint || { w: 1, h: 1 }
    if (editTool.value === 'place') {
      const x0 = cell.x - (fp.w - 1)
      const y1 = cell.y
      const y0 = y1 - fp.h + 1
      const north = cellTopWorld(x0, y0)
      const southY = (cell.x + y1 + 2) * HH
      const westX = (x0 - y1 - 1) * HW
      const eastX = (cell.x - y0 + 1) * HW
      const centerX = (north.x + ((cell.x - y1) * HW)) / 2
      const img = getImg(assetUrl(asset))
      c.save()
      if (img) {
        const imgW = eastX - westX
        const imgH = imgW * (img.naturalHeight / Math.max(1, img.naturalWidth))
        c.globalAlpha = 0.55
        c.drawImage(img, centerX - imgW / 2, southY - imgH, imgW, imgH)
      }
      c.globalAlpha = 0.4
      c.fillStyle = '#7fc48a'
      diamondPath(c, centerX, (north.y + southY) / 2, (eastX - westX) / 2, (southY - north.y) / 2)
      c.fill()
      c.restore()
    } else {
      const img = canvasGroundImage(getImg(assetUrl(asset)), asset)
      const t = cellTopWorld(cell.x, cell.y)
      c.save()
      c.globalAlpha = 0.5
      if (img) {
        const { w, h } = groundTileDrawSize(img)
        c.drawImage(img, t.x - HW, t.y + HH - h * (asset.meta?.projection === 'topdown_square' ? 0.5 : asset.meta?.groundAnchorY ?? GROUND_ANCHOR_Y), w, h)
      }
      c.globalAlpha = 0.4
      c.fillStyle = editTool.value === 'road' ? '#e8c86a' : '#8ab6d6'
      diamondPath(c, t.x, t.y + HH, HW, HH)
      c.fill()
      c.restore()
    }
  }

  // 矩形填充预览（逻辑矩形 → 屏幕菱形）
  if (paintDrag.value) {
    const { startCell, lastCell } = paintDrag.value
    const x0 = Math.min(startCell.x, lastCell.x)
    const y0 = Math.min(startCell.y, lastCell.y)
    const x1 = Math.max(startCell.x, lastCell.x)
    const y1 = Math.max(startCell.y, lastCell.y)
    const n = cellTopWorld(x0, y0)
    const e = cellTopWorld(x1, y0)
    const s = cellTopWorld(x1, y1)
    const w = cellTopWorld(x0, y1)
    c.save()
    c.globalAlpha = 0.3
    c.fillStyle = '#8ab6d6'
    c.beginPath()
    c.moveTo(n.x, n.y)
    c.lineTo(e.x + HW, e.y + HH)
    c.lineTo(s.x, s.y + 2 * HH)
    c.lineTo(w.x - HW, w.y + HH)
    c.closePath()
    c.fill()
    c.restore()
  }

  // POI 标记
  c.save()
  c.font = '10px "HarmonyOS Sans SC", sans-serif'
  c.textAlign = 'center'
  for (const loc of editLocations.value) {
    const center = cellCenterWorld(loc.x, loc.y)
    c.fillStyle = 'rgba(224,123,108,0.85)'
    c.beginPath()
    c.arc(center.x, center.y - 8, 4, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#5c4a3a'
    c.fillText(loc.name, center.x, center.y + 8)
  }
  c.restore()
}

function drawWeatherOverlay(c, nowMs) {
  const w = weather.value
  const hour = w?.hour ?? new Date().getHours()
  let tint = null
  if (hour >= 20 || hour < 5) tint = 'rgba(30, 38, 72, 0.32)'
  else if (hour >= 17) tint = 'rgba(244, 160, 92, 0.14)'
  else if (hour < 8) tint = 'rgba(255, 205, 130, 0.10)'
  if (tint && !hdActive.value) {
    c.fillStyle = tint
    c.fillRect(0, 0, cssW, cssH)
  }
  const t = w?.text || ''
  if (/雨/.test(t) && !/雷/.test(t)) {
    c.strokeStyle = 'rgba(160, 180, 210, 0.4)'
    c.lineWidth = 1.2
    c.beginPath()
    for (let i = 0; i < 36; i++) {
      const speed = 0.45 + (i % 5) * 0.07
      const x = (i * 173 + 40) % cssW
      const y = ((nowMs * speed + i * 137) % (cssH + 80)) - 40
      c.moveTo(x, y)
      c.lineTo(x - 4, y + 13)
    }
    c.stroke()
  } else if (/雪/.test(t)) {
    c.fillStyle = 'rgba(240, 245, 250, 0.5)'
    for (let i = 0; i < 28; i++) {
      const speed = 0.12 + (i % 4) * 0.03
      const x = (i * 211 + 60 + Math.sin(nowMs / 900 + i) * 14) % cssW
      const y = ((nowMs * speed + i * 97) % (cssH + 40)) - 20
      c.beginPath()
      c.arc(x, y, 1.6 + (i % 3) * 0.6, 0, Math.PI * 2)
      c.fill()
    }
  }
}

// ── 场所状态徽标（T11 §8.1）：座位占用/客满/缺货全部来自服务端 lifeVenues 事实 ──
// 画布语言与 drawBubble/drawNameTag 同源（暖纸底 + 墨色文字的「质感岛」，不随主题换肤）；
// 语义状态色不随主题（设计系统约定）。状态切换用 0.3s 渐入，避免生硬跳变。
const venueBadgeMeta = new Map()   // key -> { status, since }
const VENUE_STATUS_TEXT = { open: '营业中', full: '餐位已满', stockout: '餐食售罄', closed: '歇业', expanded: '扩张中', strained: '周转吃紧', vacant: '待接班' }
const VENUE_STATUS_COLOR = { open: '#3f7d54', full: '#b07d2b', stockout: '#b5484d', closed: '#b5484d', expanded: '#3f7d54', strained: '#b07d2b', vacant: '#b07d2b' }

function venueBadgeStatus(venue) {
  if (venue.trade?.vacant) return 'vacant'
  if (venue.trade?.status === 'closed') return 'closed'
  if (venue.business && venue.offers?.includes('eat')) {
    if (venue.stockEmpty) return 'stockout'
    if (Number.isFinite(venue.seatsUsed) && Number.isFinite(venue.seatsTotal)
      && venue.seatsTotal > 0 && venue.seatsUsed >= venue.seatsTotal) return 'full'
  }
  return ['expanded', 'strained'].includes(venue.trade?.status) ? venue.trade.status : 'open'
}

const buildingBadges = computed(() => {
  const map = renderMap.value
  const places = map?.locations?.length ? map.locations : (locations.value || [])
  const assets = new Map((map?.assets || []).map(asset => [asset.id, asset]))
  const venues = new Map((lifeVenues.value || []).map(venue => [venue.key, venue]))
  // 居民生意与餐食座位共用原建筑名牌。平日不额外给地图堆标签。
  for (const shop of town.snapshot?.localLife?.industry?.venues || []) {
    if (!shop.business || shop.business.status === 'steady' && !shop.business.vacant) continue
    venues.set(shop.key, { ...venues.get(shop.key), name: shop.name, key: shop.key, business: true, trade: shop.business })
  }
  const covered = new Set()
  const badges = []
  for (const [index, object] of (map?.layers?.objects || []).entries()) {
    const asset = assets.get(object.assetId)
    const loc = places.find(place => place.objectId != null && place.objectId === object.id)
    const venue = loc && venues.get(loc.key)
    if (!(asset?.kind === 'building' && asset.meta?.special) && !venue?.business) continue
    if (loc) covered.add(loc.key)
    badges.push({ key: `object:${object.id ?? index}`, objectKey: object.id ?? index,
      name: loc?.name || asset?.name || venue?.name || '特殊建筑', venue, loc })
  }
  for (const venue of venues.values()) {
    if (!venue.business || covered.has(venue.key)) continue
    const loc = places.find(place => place.key === venue.key)
    if (loc) badges.push({ key: `venue:${venue.key}`, name: venue.name || loc.name || venue.key, venue, loc })
  }
  return badges
})

const badgeBounds = []
function drawVenueBadges(ctx, nowMs) {
  badgeBounds.length = 0
  if (editing.value) return
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false
  const seen = new Set()
  for (const badge of buildingBadges.value) {
    const { venue, loc, key, name } = badge
    const top = badge.objectKey != null ? hdRenderer?.objectLabelTop(badge.objectKey) : null
    if (!top && (!loc || !Number.isInteger(loc.x) || !Number.isInteger(loc.y))) continue
    const status = venue?.business ? venueBadgeStatus(venue) : null
    seen.add(key)
    const meta = venueBadgeMeta.get(key)
    if (!meta || meta.status !== status) venueBadgeMeta.set(key, { status, since: nowMs })
    const alpha = reducedMotion ? 1 : Math.min(1, (nowMs - venueBadgeMeta.get(key).since) / 300)
    const center = top ? null : cellCenterWorld(loc.x, loc.y)
    const px = top ? (top.x - cssW / 2) / cam.zoom + cam.x : center.x
    const py = top ? (top.y - cssH / 2) / cam.zoom + cam.y - 14 : center.y - HH * 2.35

    const eats = venue?.offers?.includes('eat')
    const statusText = VENUE_STATUS_TEXT[status]
    const detail = status === 'open' && eats && Number.isFinite(venue.seatsUsed)
      ? `餐位 ${venue.seatsUsed}/${venue.seatsTotal ?? '?'}`
      : statusText
    const label = detail ? `${name} · ${detail}` : name
    ctx.save()
    ctx.globalAlpha = alpha
    ctx.font = '10px "HarmonyOS Sans SC", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const w = ctx.measureText(label).width + 14
    const h = 16
    const bx = px - w / 2
    const by = py - h / 2
    badgeBounds.push({ x: (bx - cam.x) * cam.zoom + cssW / 2, y: (by - cam.y) * cam.zoom + cssH / 2,
      w: w * cam.zoom, h: h * cam.zoom })
    // 暖纸胶囊：亮底 + 墨色细描边（与居民名牌同一画布语言）
    ctx.beginPath()
    const r = 8
    ctx.moveTo(bx + r, by)
    ctx.arcTo(bx + w, by, bx + w, by + h, r)
    ctx.arcTo(bx + w, by + h, bx, by + h, r)
    ctx.arcTo(bx, by + h, bx, by, r)
    ctx.arcTo(bx, by, bx + w, by, r)
    ctx.closePath()
    ctx.fillStyle = 'rgba(255,253,248,0.94)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(90,70,50,0.55)'
    ctx.lineWidth = 1
    ctx.stroke()
    // 名字墨色，状态词用语义色
    const namePart = detail ? `${name} · ` : name
    ctx.fillStyle = '#4a3a2c'
    ctx.fillText(namePart, px - (w - 14) / 2 + ctx.measureText(namePart).width / 2, py + 0.5)
    if (detail) {
      ctx.fillStyle = VENUE_STATUS_COLOR[status]
      ctx.fillText(detail, px + w / 2 - 7 - ctx.measureText(detail).width / 2, py + 0.5)
    }
    ctx.restore()
  }
  for (const key of [...venueBadgeMeta.keys()]) {
    if (!seen.has(key)) venueBadgeMeta.delete(key)
  }
}

// 横屏手机上把镜头对准人物上身，给名牌和片语让出顶栏下方的位置。只影响跟随/定位，不改目标格。
function cameraY(feetY) {
  const space = Math.min(cssH - 82, topbarBottom + 6 + Math.max(88 * cam.zoom + 50, speechHeadroom * cam.zoom))
  return feetY - Math.max(0, space - cssH / 2) / cam.zoom
}

function draw(nowMs) {
  rafId = 0
  if (!ctx || disposed) return
  const dpr = window.devicePixelRatio || 1
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, cssW, cssH)
  const m = renderMap.value
  if (staticDirty) {
    activeScene = m ? { ...m, layers: editing.value ? editLayers.value : m.layers } : null
    // Library assets include newly generated materials not yet referenced by the saved map.
    if (activeScene && editing.value) activeScene.assets = [...new Map([...(m.assets || []), ...townAssets.value].map(a => [a.id, a])).values()]
    canvasRenderer.setScene(activeScene)
    hdRenderer?.setScene(activeScene)
    blockedCells = buildBlockedCells(activeScene)
    staticDirty = false
  }
  if (residentPan) {
    const target = agents.value.find(a => a.agentKey === residentPan.key)
    if (followPlayer || !target || editing.value) residentPan = null
    else {
      const pos = agentDisplayPos(target)
      const center = cellCenterWorld(pos.x, pos.y)
      const t = prefersReducedMotion.value ? 1 : Math.min(1, Math.max(0, (nowMs - residentPan.start) / 300))
      const ratio = 1 - (1 - t) ** 3
      cam.x = residentPan.x + (center.x - residentPan.x) * ratio
      cam.y = residentPan.y + (cameraY(center.y) - residentPan.y) * ratio
      if (t === 1) residentPan = null
    }
  }
  if (player.value && followPlayer && !editing.value) {
    const pos = agentDisplayPos(player.value)
    const center = cellCenterWorld(pos.x, pos.y)
    cam.x += (center.x - cam.x) * 0.08
    cam.y += (cameraY(center.y) - cam.y) * 0.08
  }
  const frames = editing.value ? [] : [...agents.value, ...(player.value ? [player.value] : [])]
    .filter(a => !carryState.value || carryState.value.phase === 'starting' || a.actorId !== carryState.value.agent.actorId).map(a => {
    const pos = agentDisplayPos(a)
    return adaptAgent(a, pos, agentFacing(a, pos), nowMs, prefersReducedMotion.value)
  })
  playerWalking.value = !!frames.find(f => f.agent.agentKey === 'me')?.pos.moving
  const interactionActorKeys = ['me', hoverAgentKey.value,
    chatResident.value?.actorId].filter(Boolean)
  if (hdRenderer) {
    try {
      hdRenderer.setCamera(cam)
      hdRenderer.updateAgents(frames)
      hdRenderer.render(weather.value, frames.filter(f => interactionActorKeys.includes(f.agent.agentKey)
        || interactionActorKeys.includes(f.agent.actorId)).map(f => f.ground), { interactionActorKeys, serverNow: Date.now() + town.serverOffset })
    } catch (error) {
      console.warn('[town] render failed:', error)
      fallbackRenderer('画面渲染中断，HD2D 已停止')
    }
  }
  if (m && hdActive.value) {
    ctx.save()
    ctx.translate(cssW / 2, cssH / 2); ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y)
    ctx.imageSmoothingEnabled = false
    canvasRenderer.draw(ctx, frames, nowMs, { labelsOnly: true, hover: hoverAgentKey.value,
      top: cam.y + (topbarBottom + 6 - cssH / 2) / cam.zoom })
    drawVenueBadges(ctx, nowMs)
    if (editing.value) drawEditorOverlays(ctx)
    ctx.restore()
  } else {
    ctx.fillStyle = '#dfe5d0'; ctx.fillRect(0, 0, cssW, cssH)
    ctx.fillStyle = '#8c8074'; ctx.font = '13px "HarmonyOS Sans SC", sans-serif'; ctx.textAlign = 'center'
    ctx.fillText(hdActive.value ? (loaded.value ? '这片土地还在等待它的故事…' : '正在唤醒这个世界…') : 'HD2D 渲染不可用，请点击重试', cssW / 2, cssH / 2)
  }
  drawWeatherOverlay(ctx, nowMs)
  if (m && hdActive.value && resourcesReady.value && street.value.moments.size && !uiLocked.value && !shopStage.value
    && !activityPanelOpen.value && !dragging.value && pinchDistance === null && !document.hidden) {
    const focus = hoverAgentKey.value || (nowMs < focusedResident?.until ? focusedResident.key : null)
    streetCues.value?.draw(ctx, frames, street.value.moments, {
      cam, width: cssW, height: cssH, top: topbarBottom + 6, badges: badgeBounds, now: nowMs,
      focus, reduced: prefersReducedMotion.value,
    })
  } else streetCues.value?.clear()
  if (carryState.value && hdRenderer) {
    refreshCarryColors()
    drawResidentCarry(ctx, carryState.value, {
      zoom: cam.zoom, now: Date.now(), reducedMotion: prefersReducedMotion.value,
      project: carryProject, getImage: getImg, valid: !!carryDropCell(carryState.value.point),
      colors: carryColors,
    })
  }
  if (!document.hidden) rafId = requestAnimationFrame(draw)
}

// ── 布局 / 生命周期 ──

function relayout() {
  if (!viewEl.value || !canvasEl.value) return
  // Layout dimensions stay in game coordinates even when the phone rotates the view.
  cssW = Math.max(200, viewEl.value.clientWidth)
  cssH = Math.max(200, viewEl.value.clientHeight)
  const dpr = window.devicePixelRatio || 1
  canvasEl.value.width = Math.round(cssW * dpr)
  canvasEl.value.height = Math.round(cssH * dpr)
  canvasEl.value.style.width = `${cssW}px`
  canvasEl.value.style.height = `${cssH}px`
  hdRenderer?.resize(cssW, cssH, dpr)
}

function centerCamera() {
  const m = renderMap.value
  if (!m) return
  const center = cellCenterWorld(m.cols / 2, m.rows / 2)
  cam.x = center.x
  cam.y = center.y
  cam.zoom = player.value ? (cssW < 600 ? 1.15 : 1.5) : Math.min(1.5, Math.max(0.5, Math.min(cssW / ((m.cols + m.rows) * HW), cssH / ((m.cols + m.rows) * HH))))
  if (player.value) { const p = cellCenterWorld(player.value.x, player.value.y); cam.x = p.x; cam.y = cameraY(p.y) }
  followPlayer = true
}

function waitForRenderMap(timeout = 6000) {
  if (disposed) return Promise.resolve(false)
  if (renderMap.value) return Promise.resolve(true)
  return new Promise(resolve => {
    const startedAt = Date.now()
    let timer
    const finish = value => { clearTimeout(timer); bootWaits.delete(cancel); resolve(value) }
    const cancel = () => finish(false)
    bootWaits.add(cancel)
    const check = () => {
      if (disposed) return finish(false)
      if (renderMap.value) return finish(true)
      if (Date.now() - startedAt >= timeout) return finish(false)
      timer = setTimeout(check, 50)
    }
    check()
  })
}

function nextFrames(count = 2) {
  if (disposed) return Promise.resolve()
  return new Promise(resolve => {
    let remaining = count, frame
    const finish = () => { cancelAnimationFrame(frame); bootWaits.delete(finish); resolve() }
    bootWaits.add(finish)
    const tick = () => {
      if (disposed || --remaining <= 0) finish()
      else frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  })
}

function minimumBootDelay() {
  if (disposed) return Promise.resolve()
  return new Promise(resolve => {
    const finish = () => { clearTimeout(timer); bootWaits.delete(finish); resolve() }
    const timer = setTimeout(finish, 300)
    bootWaits.add(finish)
  })
}

// source 传地图载荷时只算这张图的贴图（出行 depart 阶段预载目的地用），
// 不传则算当前场景：当前图在用的贴图 + 场上所有小人的精灵与头像。
function collectWorldResourceUrls(source = null) {
  const m = source || renderMap.value
  if (!m) return []
  const urls = []
  const usedAssets = new Set()
  const layers = m.layers || {}
  for (const layer of [layers.ground, layers.road]) {
    for (const row of layer || []) { for (const id of row || []) if (id) usedAssets.add(id) }
  }
  for (const obj of layers.objects || []) if (obj?.assetId) usedAssets.add(obj.assetId)
  const assetsById = new Map((m.assets || []).map(asset => [asset.id, asset]))
  for (const id of usedAssets) {
    const asset = assetsById.get(id)
    if (asset?.status === 'ready') urls.push(assetUrl(asset))
  }
  if (!source) {
    for (const agent of [...agents.value, ...(player.value ? [player.value] : [])]) {
      for (const spriteUrl of Object.values(agent.sprites || {})) urls.push(spriteUrl)
      urls.push(agent.standingUrl, agent.avatarPath)
    }
  }
  return [...new Set(urls.filter(Boolean))]
}

async function preloadWorldResources() {
  await Promise.allSettled(collectWorldResourceUrls().map(preloadImage))
}

async function prepareWorldResources() {
  if (disposed) return
  resourcesReady.value = false
  try {
    await selectRenderer()
    if (disposed) return
    const snapshot = await town.fetchState()
    if (disposed) return
    if (snapshot?.initialized) {
      await waitForRenderMap()
      if (disposed) return
      await preloadWorldResources()
      if (disposed) return
    }
    centerCamera()
    await Promise.all([nextFrames(2), minimumBootDelay()])
  } catch (err) {
    if (!disposed) loadError.value = '世界暂时联系不上：' + (err?.message || '未知错误')
  } finally {
    if (!disposed) resourcesReady.value = true
  }
}

function onVisibility() {
  if (document.hidden) onTownBlur()
  if (!document.hidden && rafId === 0) rafId = requestAnimationFrame(draw)
}

function retryLoad() {
  loadError.value = ''
  return prepareWorldResources()
}

watch(renderMap, (m, old) => {
  staticDirty = true
  if (m && (!old || old.version !== m.version || old.name !== m.name)) {
    if (!editing.value) centerCamera()
  }
}, { deep: true })

watch(editing, (v) => {
  if (!v) staticDirty = true
})

watch(editLayers, () => { staticDirty = true }, { deep: true })
watch(townAssets, () => { staticDirty = true }, { deep: true })

onMounted(async () => {
  ctx = canvasEl.value.getContext('2d')
  refreshActivityFeed()
  if (!settingsStore.bgmMuted) playTownBgm()
  // 出行过场与面板读一次系统的「减少动态」偏好，之后跟着系统变
  if (typeof window.matchMedia === 'function') {
    travelMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = travelMotionQuery.matches
    travelMotionQuery.addEventListener('change', onMotionPreferenceChange)
  }
  canvasRenderer = createCanvasTownRenderer({ getImg, agentFacing, isImagePending: url => { const entry = imgCache.get(url); return !!entry && !entry.ok && !entry.failed } })
  town.startTownStream()
  relayout()
  resizeObserver = new ResizeObserver(() => relayout())
  resizeObserver.observe(viewEl.value)
  topbarObserver = new ResizeObserver(() => {
    topbarBottom = topbarEl.value ? topbarEl.value.offsetTop + topbarEl.value.offsetHeight : 0
  })
  topbarObserver.observe(topbarEl.value)
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onTownBlur)
  rafId = requestAnimationFrame(draw)
  refreshNpcEncounters()
  encounterTimer = window.setInterval(refreshNpcEncounters, 60000)
  await prepareWorldResources()
  const isLetter = typeof route.query.outing === 'string' && /^life:[1-9]\d*$/.test(route.query.outing)
  const eventId = isLetter ? route.query.outing : Number(route.query.outing)
  if (!disposed && (isLetter || (Number.isSafeInteger(eventId) && eventId > 0))) {
    const query = { ...route.query }
    delete query.outing
    router.replace({ query })
    await meetResident(eventId)
  }
})

onBeforeUnmount(() => {
  api.leaveTownPage()
  cancelCarry(); clearTimeout(carryNoticeTimer)
  disposed = true; rendererEpoch++
  clearInterval(refreshActivityTimer)
  // 过场中途离开页面：让挂起的等待立刻收尾（异步流程本来就靠 token 作废）
  ++travelRun
  clearTravelNotice()
  if (travelWaitTimer) { clearTimeout(travelWaitTimer); travelWaitTimer = null }
  travelWaitDone?.(); travelWaitDone = null
  travelMotionQuery?.removeEventListener('change', onMotionPreferenceChange)
  pauseTownBgm()
  for (const cancel of [...bootWaits]) cancel()
  hdRenderer?.dispose(); hdRenderer = null
  canvasRenderer?.dispose()
  for (const entry of imgCache.values()) { entry.img.onload = null; entry.img.onerror = null; entry.cancel?.() }
  imgCache.clear()
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  if (resizeObserver) { resizeObserver.disconnect(); resizeObserver = null }
  topbarObserver?.disconnect()
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('keyup', onKeyUp)
  window.removeEventListener('blur', onTownBlur)
  if (moveTimer) { clearInterval(moveTimer); moveTimer = null }
  if (encounterTimer) { clearInterval(encounterTimer); encounterTimer = null }
  dialogueRequest++
  stopDialogueHoldTimer()
  releaseDialogueResident(chatResident.value)
  chatResident.value = null
  residentStatusOpen.value = false
  residentActivityOpen.value = false
  town.stopTownStream()
})

async function openDialogue(resident) {
  // 玩家自己也在渲染帧里，点自己的小人会命中 hitAgent；对话驻留只对居民生效，
  // 后端对 player actor 恒返 404，这里直接不进对话流程。
  if (resident?.agentKey === 'me' || resident?.kind === 'player') return
  if (showWalletPanel.value || lifeMoving.value) return
  const request = ++dialogueRequest
  const thought = street.value.moments.get(resident.agentKey)
  dialogueOpening.value = true
  dialogueError.value = ''
  try {
    // The server keeps the remaining current edge and cancels subsequent waypoints.
    const result = await api.moveTownPlayerDir(0, 0)
    if (request !== dialogueRequest) return
    if (result?.ok !== true) throw new Error('Unable to stop')
    // 对话框一打开就把对方也停在原地：闲聊、奇遇都就地面对面，不用再等TA走完这段路
    await holdDialogueResident(resident)
    dialogueContext.value = { worldId: town.snapshot?.worldId, worldEpoch: town.snapshot?.worldEpoch, actorId: resident.actorId }
    openingLine.value = resident.sleeping ? '' : thought?.line || ''
    chatResident.value = resident
    // 换人即作废上一位的缓存数据，避免新对话框首帧显示成别人的状态/动态
    residentActivity.value = { actorId: resident.actorId, entries: [], loading: false, loaded: false }
    residentStatus.value = { actorId: resident.actorId, data: null, loading: false, loaded: false }
    // 打开对话即预取行动记录：足迹是前端合成的，不能让「动态」页签因为已有足迹而跳过拉取
    fetchResidentActivity()
    chatCharacterId.value = resident.characterId || null
    chatNpcId.value = resident.characterId ? null : resident.npcId
    chatNpcName.value = resident.displayName || '邻居'
    startDialogueHoldTimer()
  } catch {
    if (request === dialogueRequest) dialogueError.value = '暂时没能停下脚步，请再点一次邻居。'
  } finally {
    if (request === dialogueRequest) dialogueOpening.value = false
  }
}

// ── 对话驻留：对话框开着的时候，让对方站在原地陪聊 ──
// 服务端按租约驻留（90s）；开着期间每 30s 续租，关闭即释放，客户端失联最多冻结 90s。
function dialogueHoldScope() {
  return { worldId: town.snapshot?.worldId, worldEpoch: town.snapshot?.worldEpoch }
}
async function holdDialogueResident(resident) {
  if (!resident?.actorId) return
  try { await api.holdTownActor(resident.actorId, dialogueHoldScope()) }
  catch { /* 驻留失败不拦对话：奇遇/闲聊照常可用 */ }
}
function startDialogueHoldTimer() {
  stopDialogueHoldTimer()
  const actorId = chatResident.value?.actorId
  if (!actorId) return
  dialogueHoldTimer = window.setInterval(() => {
    api.holdTownActor(actorId, dialogueHoldScope()).catch(() => {})
  }, 30_000)
}
function stopDialogueHoldTimer() {
  if (dialogueHoldTimer) { clearInterval(dialogueHoldTimer); dialogueHoldTimer = null }
}
function releaseDialogueResident(resident) {
  if (!resident?.actorId) return
  api.releaseTownActor(resident.actorId, dialogueHoldScope()).catch(() => {})
}
function goChat(characterId) {
  const resident = agents.value.find(agent => agent.characterId === characterId) || { characterId }
  return openDialogue(resident)
}
function closeDialogue() {
  const resident = chatResident.value
  dialogueError.value = ''
  dialogueRequest++
  dialogueOpening.value = false
  residentStatusOpen.value = false
  residentActivityOpen.value = false
  stopDialogueHoldTimer()
  chatNpcId.value = null
  chatCharacterId.value = null
  chatResident.value = null
  dialogueContext.value = null
  releaseDialogueResident(resident)
}
async function refreshDialogueWorld(err) {
  await town.fetchState().catch(() => {})
}
async function openLinkedCharacterChat(characterId) {
  // Invitation may have changed identity after the clicked snapshot; resolve the latest actor mapping.
  const request = dialogueRequest
  try { await town.fetchState() }
  catch { dialogueError.value = '人物信息暂时未能更新，请关闭后再试。'; return }
  if (request !== dialogueRequest) return
  return goChat(characterId)
}

function openWalletPanel() {
  if (uiLocked.value) return
  dialogueError.value = ''
  lifeMoveError.value = ''
  showWalletPanel.value = true
}
function closeWalletPanel() {
  showWalletPanel.value = false
}
function openBuildingFeatures() {
  if (uiLocked.value) return
  dialogueError.value = ''
  lifeMoveError.value = ''
  showBuildingFeatures.value = true
}
// 顶栏奇遇入口：查询当前进行中的镇民奇遇，点击进奇遇页查看和继续。
const npcEncounterCount = ref(0)
let encounterTimer = null
async function refreshNpcEncounters() {
  if (disposed) return
  try {
    const data = await api.listEvents()
    if (disposed) return
    npcEncounterCount.value = (data.active || []).filter(item => item.npc_event).length
  } catch { /* 读取失败不打扰小镇页面，下个周期再试 */ }
}
function openTownEvents() {
  closeDialogue()
  router.push({ path: '/events' })
}
async function openResidentStory(eventId) {
  const leaving = showBehavior.value || dialogueOpen.value
  showBehavior.value = false
  if (dialogueOpen.value) closeDialogue()
  if (leaving) await new Promise(resolve => setTimeout(resolve, 300))
  if (disposed || showBehavior.value || dialogueOpen.value || dialogueOpening.value) return
  router.push({ path: '/events', query: { event: String(eventId) } })
}

// ── 出行（多地图切换） ──
// 多图世界里带 mapId 的写操作，服务端在玩家已经不在那张图时回 STALE_MAP。
// 这时不猜也不静默重试：重新对齐目录与快照，一切以服务端当前图为准。
function realignAfterStaleMap(err) {
  if (err?.code !== 'STALE_MAP') return false
  town.fetchMaps().catch(() => {})
  town.fetchState().catch(() => {})
  return true
}

const TRAVEL_DEPART_MS = 240, TRAVEL_COVER_MS = 380, TRAVEL_REVEAL_MS = 460, TRAVEL_REDUCED_MS = 180
// 换场后场景还没重建好时给的那句提示；清理时按它比对，不会误清 HD2D 自己的报错
const TRAVEL_SCENE_SLOW = '新小镇的场景还在准备，画面可能慢半拍'

function clearTravelNotice() {
  if (travelNoticeTimer) { clearTimeout(travelNoticeTimer); travelNoticeTimer = null }
  travelNotice.value = ''
}
function showTravelNotice(text) {
  clearTravelNotice()
  travelNotice.value = text
  travelNoticeTimer = window.setTimeout(() => { travelNoticeTimer = null; travelNotice.value = '' }, 2600)
}
function travelWait(ms) {
  if (ms <= 0) return Promise.resolve()
  return new Promise(resolve => {
    travelWaitDone = resolve
    travelWaitTimer = window.setTimeout(() => { travelWaitTimer = null; travelWaitDone = null; resolve() }, ms)
  })
}
// 过场每一步都拿本次出行的 token 对照：期间被别的换场（另一个标签页出行）抢先就作废，
// 但换场本身以服务端为准，已经发生的换场不会因此回退。
function travelAborted(token) { return disposed || token !== travelRun }

function onMotionPreferenceChange(event) { prefersReducedMotion.value = !!event.matches }

function travelSelectable(m) { return m?.status === 'ready' && m.id !== town.currentMapId }
function travelStatusLabel(m) {
  if (m.id === town.currentMapId) return '此处'
  if (m.status === 'ready') return '可前往'
  return m.status === 'generating' || m.status === 'draft' ? '正在建成' : '没建成'
}
function travelErrorMessage(err) {
  switch (err?.code) {
    case 'PLAYER_SCENE_CHANGED': return '场景已经变化，重新打开出行面板再试。'
    case 'MAP_NOT_READY': return '那座小镇还没建成。'
    case 'STALE_WORLD': return '世界已经更新，刷新页面后再出发。'
    case 'INVALID_MAP':
    case 'MAP_NOT_FOUND': return '找不到那座小镇。'
    default: return `没能出发：${err?.message || '请稍后再试'}`
  }
}
// 目的地的天候：出发前顺手读到就显示，读不到就不显示，不为一个 chip 再等一次请求
function destinationWeatherText(preview) {
  const w = preview?.weather
  if (!w) return ''
  return [w.text, formatTownTemperature(w.temperature)].filter(Boolean).join(' ')
}

function openTravelPanel() {
  if (uiLocked.value || !town.maps.length) return
  dialogueError.value = ''
  lifeMoveError.value = ''
  travelError.value = ''
  clearTravelNotice()
  // 默认选中「另一座能去的镇子」，没有就停在当前镇（启程按钮随之禁用）
  const fallback = town.maps.find(m => travelSelectable(m)) || travelTarget.value || town.maps[0]
  travelTargetId.value = fallback?.id ?? null
  showTravelPanel.value = true
  refreshTravelMaps()
}
function closeTravelPanel() {
  showTravelPanel.value = false
  renamingMapId.value = null; renameDraft.value = ''; renameError.value = ''
}
async function refreshTravelMaps() {
  travelLoading.value = true
  try {
    await town.fetchMaps()
    if (!town.maps.some(m => m.id === travelTargetId.value)) {
      travelTargetId.value = town.maps.find(m => travelSelectable(m))?.id ?? town.maps[0]?.id ?? null
    }
  } catch {
    travelError.value = '暂时读不到地图目录，请稍后再试。'
  } finally {
    travelLoading.value = false
  }
}
function pickTravelTarget(m) {
  if (renamingMapId.value != null) return  // 正在改名：整行热区让位给输入框
  if (!travelSelectable(m)) return
  travelTargetId.value = m.id
}

/** 改名（出行面板行内编辑）：提交后刷新目录，镇名与画布标题随之更新 */
function startRename(m) {
  if (renameBusy.value) return
  renamingMapId.value = m.id
  renameDraft.value = m.name || ''
  renameError.value = ''
}
function cancelRename() {
  if (renameBusy.value) return
  renamingMapId.value = null
  renameDraft.value = ''
  renameError.value = ''
}
async function submitRename() {
  const mapId = renamingMapId.value
  if (mapId == null || renameBusy.value) return
  const name = renameDraft.value.trim().slice(0, RENAME_MAX)
  if (!name) { renameError.value = '小镇得有个名字。'; return }
  renameBusy.value = true
  renameError.value = ''
  try {
    await api.renameTownMap(mapId, name)
    renamingMapId.value = null
    renameDraft.value = ''
    await town.fetchMaps()
  } catch (err) {
    renameError.value = `没能改名：${err?.message || '请稍后再试'}`
  } finally {
    renameBusy.value = false
  }
}

/**
 * 一次出行：depart 预载目的地 → cover 合帘 → 遮罩下原子换场 → reveal 拉帘。
 * 换场必须发生在两帘完全盖住的那一帧；失败则原图状态一点不动，只把帘子反向拉开。
 * 不走路由、不重挂载，BGM 照旧（本期不做按镇切 BGM）。
 */
async function startTravel() {
  const target = travelTarget.value
  if (!travelCanDepart.value || !target) return
  const token = ++travelRun
  const reduced = prefersReducedMotion.value
  const name = target.name || '下一座小镇'
  travelError.value = ''
  clearTravelNotice()
  travelArrival.value = `已抵达${name}`
  travelAnnouncement.value = `正在前往${name}`
  travelWeather.value = ''
  showTravelPanel.value = false
  traveling.value = true
  followPlayer = false
  clearMovementKeys()
  travelPhase.value = 'depart'
  try {
    // 耗时工作（目标图载荷、订票）都放在合帘之前，遮罩那一帧只做原子换场
    const prep = await town.prepareTravel(target.id)
    if (travelAborted(token)) return
    if (prep?.result?.alreadyThere) {
      // 服务端说玩家已经在那张图上了（另一个标签页先出发）：不做过场，直接以服务端为准
      await Promise.all([town.fetchState().catch(() => {}), town.fetchMaps().catch(() => {})])
      if (travelAborted(token)) return
      showTravelNotice(`你已经在${name}了`)
      return
    }
    travelWeather.value = destinationWeatherText(prep?.preview)
    cam.zoom = Math.min(2.5, cam.zoom * 1.05)
    await Promise.all([
      travelWait(reduced ? 0 : TRAVEL_DEPART_MS),
      Promise.allSettled(collectWorldResourceUrls(prep?.payload).map(preloadImage)),
    ])
    if (travelAborted(token)) return
    travelPhase.value = 'cover'
    await travelWait(reduced ? 0 : TRAVEL_COVER_MS)
    if (travelAborted(token)) return
    // 两帘已经盖满：这一刻才换场景与状态，旧图的坐标、悬浮、寻路线一概不带过来
    const switched = await town.commitTravel(prep).catch(() => false)
    if (travelAborted(token)) return
    if (!switched) throw new Error('没能换到那座小镇')
    // 等新图的渲染载荷与场景重建就位再拉帘；等不到也照常拉，最多提示一句画面慢半拍
    const ready = await waitForRenderMap(reduced ? 1600 : 800)
    if (travelAborted(token)) return
    if (rendererNotice.value === TRAVEL_SCENE_SLOW) rendererNotice.value = ''
    if (!ready) rendererNotice.value = TRAVEL_SCENE_SLOW
    else {
      await nextFrames(reduced ? 1 : 3)
      if (travelAborted(token)) return
    }
    centerCamera()
    travelAnnouncement.value = travelArrival.value
    travelPhase.value = 'reveal'
    await travelWait(reduced ? TRAVEL_REDUCED_MS : TRAVEL_REVEAL_MS)
    if (travelAborted(token)) return
    showTravelNotice(travelArrival.value)
  } catch (err) {
    if (travelAborted(token)) return
    travelError.value = travelErrorMessage(err)
    travelAnnouncement.value = travelError.value
    travelPhase.value = 'failed'
    await travelWait(reduced ? TRAVEL_REDUCED_MS : TRAVEL_COVER_MS)
    if (travelAborted(token)) return
    showTravelNotice(travelError.value)
  } finally {
    town.endTravel()
    if (!travelAborted(token)) {
      travelPhase.value = ''
      traveling.value = false
      followPlayer = true
    }
  }
}
</script>

<style scoped>
.town-dialogue-notice { position: absolute; left: 50%; top: 80px; transform: translateX(-50%); z-index: 65; max-width: calc(100% - 32px); padding: 10px 16px; border-radius: 14px; color: #574a40; background: #f4f1eeed; font-size: 13px; }

/* ── 出行面板：镇子目录。内容在 TownPaperPanel 的暖纸外壳里，配色沿用钱袋那套暖纸口径 ── */
.travel-body { display: flex; flex-direction: column; gap: 14px; }
.travel-body .tl-notice:empty { display: none; }
.travel-body .tl-notice { font-size: 13px; }
.travel-body .tl-error { margin: 0; color: #b8574f; }
.travel-list-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 12px; margin-bottom: 8px; }
.travel-body h3 { font-size: 16px; margin: 0; font-weight: 600; }
.travel-body .tl-muted { margin: 0; color: #918278; font-size: 13px; }
.travel-list { display: flex; flex-direction: column; gap: 8px; }
.travel-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 14px; background: #fffaf5; border: 2px solid transparent; border-radius: 14px; cursor: pointer; text-align: left; }
.travel-row:not(.is-disabled):hover { background: #fff4ea; }
.travel-row:focus-visible { outline: none; border-color: var(--accent); box-shadow: var(--focus-ring); }
.travel-row.is-picked { border-color: var(--accent); box-shadow: var(--shadow-hard-sm); }
.travel-row.is-current { background: var(--list-item-active-bg); }
.travel-row.is-disabled { cursor: not-allowed; opacity: .55; }
.travel-row-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.travel-row-main strong { font-size: 15px; overflow-wrap: anywhere; }
.travel-row-main > span { color: #8d7b70; font-size: 12px; }
.travel-status { flex-shrink: 0; padding: 2px 10px; border: 1px solid #e5d9cc; border-radius: 999px; color: #8d7b70; font-size: 12px; }
.travel-row.is-picked .travel-status { color: var(--accent); border-color: var(--accent); }
.travel-row-side { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.travel-row.is-renaming { background: var(--list-item-active-bg); cursor: default; }
.travel-row.is-renaming .travel-row-main { flex: 1 1 auto; }
.travel-rename-input { width: 100%; min-width: 0; }
.travel-actions { display: flex; justify-content: flex-end; }
.travel-go { min-width: 120px; }
.npc-stage { container: town-dialogue / size; position: absolute; inset: 0; z-index: 60; overflow: clip; }
.npc-stage-enter-active, .npc-stage-leave-active { transition: opacity .3s ease; }
.npc-stage-enter-active :deep(.td-portraits figure),
.npc-stage-leave-active :deep(.td-portraits figure),
.npc-stage-enter-active :deep(.td-panel),
.npc-stage-leave-active :deep(.td-panel) {
  transition: transform .3s cubic-bezier(.22,.61,.36,1);
  will-change: transform;
}
.npc-stage-enter-from, .npc-stage-leave-to { opacity: 0; }
.npc-stage-enter-from :deep(.td-portraits figure:first-child), .npc-stage-leave-to :deep(.td-portraits figure:first-child) { transform: translateX(-64px); }
.npc-stage-enter-from :deep(.td-portraits figure:last-child), .npc-stage-leave-to :deep(.td-portraits figure:last-child) { transform: translateX(64px); }
.npc-stage-enter-from :deep(.td-panel), .npc-stage-leave-to :deep(.td-panel) { transform: translateY(40px); }
@media (prefers-reduced-motion: reduce) {
  .npc-stage-enter-active, .npc-stage-leave-active { transition-duration: .001ms; }
  .npc-stage-enter-active :deep(.td-portraits figure), .npc-stage-leave-active :deep(.td-portraits figure),
  .npc-stage-enter-active :deep(.td-panel), .npc-stage-leave-active :deep(.td-panel) { transition: none; transform: none; }
}

.town-shell { position: absolute; inset: 0; overflow: clip; container-type: size; }
.town-view {
  container: town-world / inline-size;
  position: absolute;
  inset: 0;
  overflow: clip;
  background: #dfe5d0;
}

@media (pointer: coarse) and (max-width: 900px) and (orientation: portrait) {
  .town-view {
    inset: auto;
    top: 0;
    left: 100%;
    width: 100cqh;
    height: 100cqw;
    transform-origin: 0 0;
    transform: rotate(90deg);
  }
}

.town-render-notice { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; position: absolute; bottom: 44px; left: 50%; transform: translateX(-50%); max-width: 90%; padding: 8px 14px; border-radius: 12px; background: #fffaf2; color: #796957; font-size: 12px; }
.town-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  /* 手指落在画布上时交给我们的 pointer 逻辑处理：不滚动页面、不做浏览器手势，
     否则手势一被接管，pointermove 就断了，地图拖不动（点按由 onCanvasUp 自判）。
     长按菜单 / 文本选择另由 @touchstart preventDefault 拦截——那不在 touch-action
     的管辖内，平板浏览器会在长按时 pointercancel，拎起居民的手势直接被掐断。 */
  touch-action: none;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}

.town-canvas.is-hoverable { cursor: pointer; }
.town-canvas.is-carrying { cursor: grabbing; }
.carry-fade-enter-active, .carry-fade-leave-active { transition: opacity .3s ease; }
.carry-fade-enter-from, .carry-fade-leave-to { opacity: 0; }
.town-carry-hint {
  position: absolute; bottom: 22px; left: 50%; transform: translateX(-50%);
  max-width: calc(100% - 32px); padding: 9px 16px; z-index: 5;
  border: 2px solid var(--town-paper-line); border-radius: var(--radius-lg);
  background: var(--bg-secondary); color: var(--text-primary);
  box-shadow: var(--shadow-hard-sm); font-size: var(--fs-sm); text-align: center;
  pointer-events: none;
}
.town-canvas.is-editing { cursor: cell; }
.town-canvas.is-panning { cursor: grabbing; }
/* 过场期间画布彻底交出去：不接指针、不给悬停光标（输入闸门在 dialogueInputBlocked） */
.town-canvas.is-traveling { pointer-events: none; cursor: default; }

/* 动态面板：暖纸列表（复用主题文字色） */
.town-activity-panel { display: grid; gap: 8px; }
.tap-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.tap-hint { color: var(--text-secondary, #9a8a78); font-size: 12px; }
.tap-empty { color: var(--text-secondary, #9a8a78); font-size: 13px; padding: 20px 0; text-align: center; }
.tap-list {
  list-style: none; margin: 0; padding: 0;
  max-height: min(52vh, 420px); overflow-y: auto;
  display: grid; gap: 6px;
}
.tap-list li {
  display: flex; gap: 10px; align-items: baseline; font-size: 13px;
  padding: 7px 10px; border-radius: 10px;
  border: 1px solid rgba(232, 221, 208, 0.8);
  background: rgba(252, 250, 247, 0.65);
}
.tap-list time { flex: none; color: var(--text-secondary, #9a8a78); font-size: 11px; }
.tap-name { flex: none; font-weight: 600; color: var(--text-primary); }
.tap-text { color: var(--text-primary); opacity: .85; }
.tap-reason {
  flex: none; margin-left: auto; padding: 1px 6px; border-radius: 999px; font-size: 10px;
  color: #a1846e; border: 1px solid rgba(161, 132, 110, .4); background: rgba(255, 251, 243, .7);
}

/* ── 进入世界时的资源就绪遮罩 ── */
.town-boot-mask {
  position: absolute;
  inset: 0;
  z-index: 1050;
  display: grid;
  place-items: center;
  background: #f7f4ef;
}

.town-boot-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(260px, calc(100% - 48px));
  text-align: center;
}

.town-boot-loader {
  position: relative;
  width: 52px;
  height: 52px;
  border: 2px solid rgba(224, 123, 108, 0.16);
  border-radius: 50%;
  animation: town-boot-spin 1.1s linear infinite;
}

.town-boot-loader::after {
  content: "";
  position: absolute;
  top: -5px;
  left: 50%;
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  transform: translateX(-50%);
}

.town-boot-title {
  margin: 22px 0 0;
  color: var(--text-bright);
  font-size: 19px;
  font-weight: 700;
  line-height: 1.35;
}

.town-boot-desc {
  margin: 6px 0 0;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.55;
}

@keyframes town-boot-spin { to { transform: rotate(360deg); } }

@media (prefers-reduced-motion: reduce) {
  .town-boot-loader { animation-duration: 2.5s; }
}

/* ── 顶栏浮层 ── */
.town-topbar {
  position: absolute;
  top: 14px;
  /* 居中但按内容定宽：left:50% + translate 居中会把药丸压到容器一半宽，内容只好往内部折行 */
  left: 0;
  right: 0;
  margin-inline: auto;
  width: fit-content;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 16px;
  flex-wrap: wrap;
  box-sizing: border-box;
  background: var(--dialogue-paper);
  border: 1px solid var(--border-strong);
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
  max-width: calc(100% - 24px);
}

.town-title-row { display: flex; align-items: baseline; gap: 6px; white-space: nowrap; }

.town-title { font-size: 15px; font-weight: 700; color: var(--text-bright); }
.town-sub { font-size: 11px; color: var(--text-secondary); }

/* 天气 / 时段 / 人数始终平铺成一行，空间不够时整组换行，不在内部折行 */
.town-chips { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }

.town-chip {
  font-size: 11px;
  color: var(--text-primary);
  background: var(--bg-sunken);
  border-radius: 999px;
  padding: 3px 9px;
  white-space: nowrap;
}

.town-chip.is-warn { color: var(--accent-hover); }

.town-topbar-actions { display: flex; align-items: center; flex-shrink: 0; gap: 6px; }

/* ── BGM 音符钮：播放中旋转，静音变暗停转 ── */
.town-bgm-note {
  display: inline-block;
  width: 15px;
  height: 15px;
  color: var(--text-primary);
  transform-origin: center;
}
.town-bgm-note.is-playing { animation: town-bgm-spin 3.2s linear infinite; }
.town-bgm-btn:has(.town-bgm-note:not(.is-playing)) .town-bgm-note { opacity: 0.4; }
@keyframes town-bgm-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@container town-world (max-width: 930px) {
  .town-topbar { gap: 6px 10px; justify-content: center; padding: 6px 12px; }
}
@container town-world (max-width: 700px) {
  .town-topbar { width: calc(100% - 24px); box-sizing: border-box; gap: 6px; }
  .town-topbar-actions { width: 100%; flex-wrap: wrap; }
  /* 顶栏在此宽度会折成两行，编辑动作卡下移避让 */
  .town-edit-actions { top: 96px; }
  .town-hint { max-width: calc(100% - 28px); white-space: normal; text-align: center; }
}

/* ── 底部提示 ── */
.town-hint {
  position: absolute;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  color: rgba(90, 76, 60, 0.75);
  background: rgba(252, 250, 247, 0.82);
  padding: 4px 12px;
  border-radius: 999px;
  pointer-events: none;
  white-space: nowrap;
}

/* ── 未开镇 ── */
.town-empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.town-empty-card {
  background: #f4f1eeed;
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(54, 42, 38, 0.2);
  padding: 30px 34px;
  text-align: center;
  max-width: 340px;
}

.town-empty-title { font-size: 18px; font-weight: 700; color: var(--text-bright); }

.town-empty-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin: 10px 0 18px;
}

/* ── 编辑工具条 ── */
.town-toolbar {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 6px;
  background: rgba(252, 250, 247, 0.95);
  border: 1px solid rgba(232, 221, 208, 0.8);
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(54, 42, 38, 0.08);
}

.town-tool {
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  border-radius: 10px;
  cursor: pointer;
  user-select: none;
  transition: background 0.15s ease;
}

.town-tool:hover { background: rgba(224, 123, 108, 0.1); }
.town-tool.is-active { background: rgba(224, 123, 108, 0.18); box-shadow: inset 0 0 0 1.5px rgba(224, 123, 108, 0.55); }

/* ── 素材库面板 ── */
.town-library {
  position: absolute;
  left: 14px;
  top: 64px;
  bottom: 84px;
  width: 264px;
  display: flex;
  flex-direction: column;
  background: rgba(252, 250, 247, 0.95);
  border: 1px solid rgba(232, 221, 208, 0.8);
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(54, 42, 38, 0.08);
  overflow: hidden;
}

.tl-tabs {
  display: flex;
  gap: 4px;
  padding: 10px 10px 6px;
  flex-wrap: wrap;
}

.tl-grid {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 4px 10px 12px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  /* 行高必须按内容撑开：缩略图卡片带 overflow: hidden，网格项的自动最小尺寸会退化成 0，
     素材一多行高就被等分压扁（图片裁成窄条），内容总高又撑不满容器，滚动条永远不出现 */
  grid-auto-rows: min-content;
  gap: 8px;
  align-content: start;
}

.tl-item {
  position: relative;
  border-radius: 10px;
  background: #f6f1e8;
  border: 1.5px solid transparent;
  cursor: pointer;
  overflow: hidden;
}

.tl-item:hover { border-color: rgba(224, 123, 108, 0.35); }
.tl-item.is-selected { border-color: var(--accent); box-shadow: 0 0 0 2px rgba(224, 123, 108, 0.25); }
.tl-item.is-pending { opacity: 0.55; }

.tl-item img {
  width: 100%;
  height: 78%;
  object-fit: contain;
  image-rendering: pixelated;
}

.tl-item-state { font-size: 20px; }

.tl-item-name {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  font-size: 10px;
  color: var(--text-secondary);
  background: rgba(255, 253, 248, 0.85);
  text-align: center;
  padding: 1px 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tl-item-ops {
  position: absolute;
  top: 2px;
  right: 2px;
  display: none;
  gap: 2px;
}

.tl-item:hover .tl-item-ops { display: flex; }

.tl-op {
  width: 18px;
  height: 18px;
  border-radius: 6px;
  background: rgba(255, 253, 248, 0.92);
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
}

.tl-op.is-danger { color: #c0564a; }
.tl-op:hover { background: #fff; }

.tl-generate {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 6px;
}

.tl-gen-row { display: flex; gap: 6px; }
.tl-gen-size { width: 84px; flex: 0 0 auto; }
.tl-gen-go { flex: 1; }

.asset-viewer-mask {
  position: fixed;
  inset: 0;
  z-index: 1150;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
}

.asset-viewer-panel {
  width: min(560px, calc(100vw - 40px));
  max-height: min(88vh, 780px);
  overflow-y: auto;
  background: #f4f1eeed;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(54, 42, 38, 0.25);
  padding: 14px;
}

.asset-viewer-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
.asset-viewer-title { font-size: 14px; font-weight: 700; color: var(--text-bright); }
.asset-viewer-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }

/* ── 编辑动作 ── */
.town-editor-ui { position: absolute; inset: 0; pointer-events: none; }
.town-editor-ui > * { pointer-events: auto; }
.town-edit-actions {
  position: absolute;
  left: 50%;
  top: 70px;
  z-index: 40;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.town-edit-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: rgba(252, 250, 247, 0.96);
  border: 1px solid rgba(232, 221, 208, 0.85);
  border-radius: 16px;
  box-shadow: 0 8px 28px rgba(54, 42, 38, 0.14);
}

.town-edit-state {
  margin-right: 2px;
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-hover);
  white-space: nowrap;
}

/* ── POI 编辑小窗 ── */
.town-poi-form {
  position: absolute;
  top: 110px;
  right: 66px;
  width: 240px;
  background: #f4f1eeed;
  border-radius: 14px;
  box-shadow: 0 12px 40px rgba(54, 42, 38, 0.18);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.town-poi-form .row { display: flex; gap: 6px; justify-content: flex-end; }
.poi-title { font-size: 12px; font-weight: 700; color: var(--text-secondary); }

/* ── 加载失败 ── */
.town-loadstate {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  background: rgba(233, 237, 218, 0.9);
}

.town-loadstate p { font-size: 13px; color: var(--text-secondary); }

/* ── 遮罩与卡片（地图上的资料卡已弃用，这里只剩删除素材确认） ── */
.town-card-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.town-delete-confirm { max-width: 320px; }
.town-confirm-title { font-size: 16px; font-weight: 700; color: var(--text-bright); }
.town-confirm-text { margin: 8px 0 0; font-size: 13px; line-height: 1.6; color: var(--text-secondary); }
.town-confirm-error { margin: 8px 0 0; font-size: 12px; color: #b85343; }
.town-confirm-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }

.town-card {
  width: 300px;
  max-width: calc(100vw - 40px);
  background: #f4f1eeed;
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(54, 42, 38, 0.2);
  padding: 18px;
}

.town-modal-enter-active,
.town-modal-leave-active { transition: opacity 0.3s ease; }

.town-modal-enter-active .town-card,
.town-modal-leave-active .town-card { transition: transform 0.3s ease; }

.town-modal-enter-from,
.town-modal-leave-to { opacity: 0; }

.town-modal-enter-from .town-card,
.town-modal-leave-to .town-card { transform: scale(0.96); }

.town-editor-enter-active,
.town-editor-leave-active { transition: opacity 0.28s ease; }

.town-editor-enter-active .town-toolbar,
.town-editor-leave-active .town-toolbar,
.town-editor-enter-active .town-library,
.town-editor-leave-active .town-library,
.town-editor-enter-active .town-edit-actions,
.town-editor-leave-active .town-edit-actions,
.town-editor-enter-active .town-hint.is-edit,
.town-editor-leave-active .town-hint.is-edit { transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 0.61, 0.36, 1); }

.town-editor-enter-from,
.town-editor-leave-to { opacity: 0; }

.town-editor-enter-from .town-toolbar,
.town-editor-leave-to .town-toolbar { transform: translateX(16px); }

.town-editor-enter-from .town-library,
.town-editor-leave-to .town-library { transform: translateX(-16px); }

.town-editor-enter-from .town-edit-actions,
.town-editor-leave-to .town-edit-actions { transform: translate(-50%, -16px); }

.town-pop-enter-active,
.town-pop-leave-active { transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 0.61, 0.36, 1); }

.town-pop-enter-from,
.town-pop-leave-to { opacity: 0; transform: translateY(8px); }

@media (max-width: 767px) {
  .town-topbar { top: 8px; padding: 6px 12px; gap: 8px; }
  .town-title { font-size: 14px; }
  .town-hint { bottom: 10px; }
  .town-library { width: 220px; }
  .town-edit-card { max-width: calc(100vw - 24px); gap: 8px; }
  /* 手机上改名那行改成竖排，输入框才有整行宽度 */
  .travel-row.is-renaming { flex-direction: column; align-items: stretch; gap: 8px; }
  .travel-row.is-renaming .travel-row-side { justify-content: flex-end; }
}

@media (prefers-reduced-motion: reduce) {
  .town-editor-enter-active,
  .town-editor-leave-active,
  .town-editor-enter-active .town-toolbar,
  .town-editor-leave-active .town-toolbar,
  .town-editor-enter-active .town-library,
  .town-editor-leave-active .town-library,
  .town-editor-enter-active .town-edit-actions,
  .town-editor-leave-active .town-edit-actions,
  .town-editor-enter-active .town-hint.is-edit,
  .town-editor-leave-active .town-hint.is-edit,
  .town-pop-enter-active,
  .town-pop-leave-active { transition-duration: 0.001ms; }
}
</style>
