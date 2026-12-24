<template>
  <section class="resident-actions" :aria-label="building ? '场所功能' : '与居民互动'">
    <div class="resident-page" :key="menu || 'main'">
      <template v-if="!menu">
        <div class="resident-choices">
          <TownVnChoice v-if="data?.activeStory" :disabled="locked" @select="$emit('story', data.activeStory.id)">{{ data.activeStory.status === 'open' && String(data.activeStory.id).startsWith('life:') ? '查看口信' : '继续' }}「{{ data.activeStory.title }}」</TownVnChoice>
          <TownVnChoice v-if="!building" :disabled="topicLocked" @select="askAboutDay">✦ 聊聊近况</TownVnChoice>
          <TownVnChoice v-if="!building && data?.aiEnabled" :disabled="locked" @select="$emit('talk', '')">自由交谈 · AI</TownVnChoice>
          <TownVnChoice v-if="outing && !data.activeStory && !['offered', 'generating'].includes(invitation?.status)" :disabled="locked" @select="offer(outing)">一起{{ outing.title }}</TownVnChoice>
          <!-- 这位居民已有进行中的奇遇时，入口只留「继续」：特殊奇遇与服务线索都走同一条生成管线，再开只会撞 STORY_BUSY -->
          <!-- 店铺没有特殊奇遇：这条入口只在面对居民时出现 -->
          <TownVnChoice v-if="!building && data?.aiEnabled && data.capabilities?.includes('service') && !data.activeStory" :disabled="locked" @select="menu = 'story'">✦ 特殊奇遇 · AI</TownVnChoice>
          <TownVnChoice v-if="data?.aiEnabled && data.aiImages && services.length && !data.activeStory" :disabled="locked" @select="menu = 'service'">{{ serviceMenuLabel }}</TownVnChoice>
          <TownVnChoice v-if="data?.aiEnabled && data.aiImages && works.length" :disabled="locked" @select="menu = 'work'">打工</TownVnChoice>
          <TownVnChoice v-if="canTrade" :disabled="locked" @select="openTrade">交易</TownVnChoice>
        </div>
        <p v-if="data && data.serviceHint">{{ data.serviceHint }}</p>
        <div v-if="invitation && !receiptMatchesActiveStory" class="resident-invitation" aria-live="polite">
          <strong>{{ invitation.title }}</strong>
          <p>{{ invitation.description }}</p>
          <div v-if="invitation.status === 'offered'" class="resident-choices">
            <TownVnChoice primary :busy="busy" :disabled="locked" @select="respond('accept')">{{ invitation.outing ? '一起商量去处' : invitation.kind === 'service' ? '展开这段奇遇' : invitation.kind === 'story' ? '沿着线索展开奇遇' : `支付 ${invitation.price} 金币购买` }}</TownVnChoice>
            <TownVnChoice :disabled="locked" @select="respond('decline')">暂时不了</TownVnChoice>
          </div>
          <p v-else-if="invitation.status === 'generating'" role="status">故事正在展开，可以稍后重新读取，或先回到小镇。</p>
          <div v-else-if="invitation.status === 'accepted'" class="resident-choices">
            <span>{{ invitation.kind === 'trade' ? '交易已完成，钱物已结算。' : '这段奇遇已经展开。' }}</span>
            <TownVnChoice v-if="invitation.result?.kind === 'story'" :disabled="locked" @select="$emit('story', invitation.result.eventId)">继续这段奇遇</TownVnChoice>
          </div>
          <p v-else>{{ invitation.status === 'declined' ? '已婉拒，今天先聊点别的吧。' : '这份邀请已过期，改天再来聊聊。' }}</p>
        </div>
        <p v-if="error" role="alert">{{ error }}</p>
        <p v-if="busy && (invitation?.kind === 'story' || invitation?.kind === 'service')" role="status">正在展开故事，需要一点时间。可以先关闭对话，稍后回来继续。</p>
        <div v-if="error || invitation?.status === 'generating'" class="resident-options">
          <linshe-button variant="link" size="sm" :disabled="busy || loading" @click="refresh">重新读取邀请</linshe-button>
        </div>
      </template>
      <template v-else-if="menu === 'recent'">
        <TownVnChoice v-if="topics.length > 1" :disabled="topicLocked" @select="nextTopic">再聊一句</TownVnChoice>
        <TownVnChoice @select="menu = ''">返回</TownVnChoice>
      </template>
      <template v-else>
        <Transition name="ra-swap" mode="out-in">
          <div :key="menu" class="resident-sub">
            <TownVnChoice class="resident-back" :disabled="busy" @select="menu = ''">返回</TownVnChoice>
            <p class="resident-page-title">{{ menuTitle }}</p>
            <div v-if="choices.length" class="resident-choices">
              <TownVnChoice v-for="item in choices" :key="item.key" :disabled="locked" :hint="item.wage > 0 ? `+${item.wage} 金币` : item.price != null ? `-${item.price} 金币` : ''" @select="offer(item)">{{ choiceLabel(item) }}</TownVnChoice>
            </div>
            <p v-else class="resident-empty">{{ data?.storyHint || '暂时没有可展开的剧情线索。' }}</p>
            <p v-if="error" role="alert">{{ error }}</p>
            <p v-if="busy" role="status">正在准备…</p>
          </div>
        </Transition>
      </template>
    </div>
  </section>
  <TownNpcTradePanel
v-if="tradeOpen" :npc-id="data?.npcId" :actor-key="actorKey" :display-name="data?.name" :world-id="worldId" :world-epoch="worldEpoch"
    :open="tradeOpen" @close="tradeOpen = false" @traded="refresh"
/>
  <TownServiceStage
:open="stageOpen" :session="stageSession" :world-id="worldId" :world-epoch="worldEpoch"
    @close="stageOpen = false" @money="onServiceMoney"
/>
</template>
<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import TownVnChoice from './TownVnChoice.vue'
import TownNpcTradePanel from './TownNpcTradePanel.vue'
import TownServiceStage from './TownServiceStage.vue'
import { fetchTownInteractions, offerTownInteraction, respondTownInteraction, startNpcService } from '../../api/townLife.js'
const props = defineProps({ actorKey: String, worldId: String, worldEpoch: Number, blocked: Boolean, revision: [Number, String],
  openingLine: String, canReadTopics: Boolean })
const emit = defineEmits(['talk', 'story', 'busy', 'feature', 'topic'])
const tradeOpen = ref(false)
const stageOpen = ref(false)
const stageSession = ref(null)
const building = computed(() => props.actorKey?.startsWith('location:'))
// 居民和建筑都要有真实货品才开交易面板：建筑 Capability 位里有 trade 不代表有货，
// 店内买卖早已走功能模板的货架（店铺舞台），旧交易目录为空时入口只会误导。
const canTrade = computed(() => !!data.value?.capabilities?.includes('trade')
  && (data.value?.catalog || []).some(item => item.kind === 'trade'))
// 入驻角色的近况是已读到的本地话题，不等待聊天历史或 AI 配置。会写消息的 NPC 仍等记录就绪。
const topic = ref(-1)
const localTopics = computed(() => props.actorKey?.startsWith('char:'))
const topics = computed(() => (data.value?.recent || []).filter(line => line && line !== props.openingLine))
const topicLocked = computed(() => localTopics.value
  ? !props.canReadTopics || !data.value || !!error.value || loading.value || busy.value
  : locked.value)
function nextTopic() {
  if (topicLocked.value) return
  topic.value = (topic.value + 1) % (topics.value.length || 1)
  emit('topic', topics.value[topic.value] || '这会儿有点忙，晚点再来找我吧。')
}
function askAboutDay() {
  if (topicLocked.value) return
  if (localTopics.value) {
    nextTopic()
    menu.value = 'recent'
  } else emit('talk', '最近过得怎么样？')
}
function openTrade() {
  if (locked.value) return
  if (canTrade.value) tradeOpen.value = true
}
const data = ref(null), invitation = ref(null), menu = ref(''), error = ref(''), loading = ref(false), busy = ref(false)
const locked = computed(() => props.blocked || loading.value || busy.value)
// 店铺服务全部由建筑功能面板承载，建筑不再提供走奇遇的服务线索（catalog 里的 service
// 条目只作展示，不再被拾取）；NPC 的「服务 / 打工」项目走独立的 offers（瞄一眼出图）。
const services = computed(() => (data.value?.offers || []).filter(item => item.kind === 'service'))
const workOffers = computed(() => (data.value?.offers || []).filter(item => item.kind === 'work'))
const works = workOffers
const serviceMenuLabel = computed(() => '那你能帮帮我吗？')
// 子页面标题：进入哪一页就用哪一页的名字
const menuTitle = computed(() => menu.value === 'story' ? '特殊奇遇' : serviceMenuLabel.value)
// 已接受的奇遇回执和顶部「继续『标题』」指向同一段奇遇时，只保留顶部按钮。
const receiptMatchesActiveStory = computed(() => invitation.value?.status === 'accepted'
  && invitation.value.result?.kind === 'story' && !!data.value?.activeStory
  && String(invitation.value.result.eventId) === String(data.value.activeStory.id))
const outing = computed(() => data.value?.catalog?.find(o => o.outing))
const choices = computed(() => menu.value === 'service' ? services.value
  : menu.value === 'work' ? workOffers.value
  : (data.value?.catalog || []).filter(item => !item.outing && item.kind === menu.value))
const scope = () => ({ worldId: props.worldId, worldEpoch: props.worldEpoch })
let generation = 0, reads = 0
function showError(err) {
  error.value = ({
    INSUFFICIENT_FUNDS: '可用金币不足，暂时办不了这一项。', REQUEST_EXPIRED: '邀请已过期，请重新读取。',
    REQUEST_UNAVAILABLE: '这件事的条件已变化，请重新读取邀请。', STORY_BUSY: '这位角色的故事正在生成，稍后再来。',
    OFFER_NOT_FOUND: '这个项目已经更新，请重新打开菜单。', SERVICE_SESSION_NOT_FOUND: '这段服务已经结束，请重新选择。',
    SERVICE_IMAGE_FAILED: '画面没能画出来，请重试。', NPC_NOT_FOUND: '这位居民已经不在镇上了。',
    STALE_EPOCH: '小镇已变化，请关闭对话后重新进入。' })[err.code] || (err.uncertain ? '结果尚未确认。可以重新读取；再次确认同一份邀请不会重复结算。' : '这件事暂时没办成，请稍后重试。')
}
async function refresh() {
  const current = generation, read = ++reads
  loading.value = true
  try {
    const result = await fetchTownInteractions(props.actorKey)
    if (current !== generation || read !== reads) return
    if (result.worldId !== props.worldId || result.worldEpoch !== props.worldEpoch) throw Object.assign(new Error(), { code: 'STALE_EPOCH' })
    data.value = result
    invitation.value = result.requests.find(item => item.requestId === invitation.value?.requestId)
      || result.requests.find(item => ['offered', 'generating'].includes(item.status))
      || result.requests.find(item => item.status === 'accepted') || null
    error.value = ''
  } catch (err) { if (current === generation && read === reads) showError(err) }
  finally { if (current === generation && read === reads) loading.value = false }
}

/** 品类标注：店铺要在每一个选项目前标出它属于什么服务（【服装】【发型】【BUFF】） */
function choiceLabel(item) {
  return item.categoryLabel ? `【${item.categoryLabel}】${item.title}` : item.title
}

async function offer(item) {
  if (locked.value) return
  if (item.offerId) return startService(item)
  const current = generation
  busy.value = true; error.value = ''; emit('busy', true)
  try {
    const result = await offerTownInteraction(props.actorKey, item.key, scope())
    if (current === generation) { invitation.value = result; menu.value = '' }
  } catch (err) { if (current === generation) showError(err) }
  finally { if (current === generation) { busy.value = false; emit('busy', false) } }
}
// 点选服务 / 打工：开一次「瞄一眼」式的图片叙事，金币在结果返回时结算。
async function startService(item) {
  const current = generation
  busy.value = true; error.value = ''; emit('busy', true)
  try {
    const result = await startNpcService(item.npcId ?? data.value?.npcId, { offerId: item.offerId, ...scope() })
    if (current !== generation) return
    menu.value = ''
    stageSession.value = { ...result, kind: item.kind, npcName: data.value?.name || result.npcName, offerTitle: item.title }
    stageOpen.value = true
  } catch (err) { if (current === generation) showError(err) }
  finally { if (current === generation) { busy.value = false; emit('busy', false) } }
}
function onServiceMoney() { /* 金币提示由全局 toast 呈现；完成后刷新一次目录以同步货架状态 */ }
async function respond(decision) {
  if (locked.value || !invitation.value) return
  const current = generation, id = invitation.value.requestId
  busy.value = true; error.value = ''; emit('busy', true)
  try {
    const result = await respondTownInteraction(props.actorKey, id, decision, scope())
    if (current !== generation) return
    invitation.value = result
    if (result.status === 'accepted' && result.result?.kind === 'story') emit('story', result.result.eventId)
  } catch (err) { if (current === generation) showError(err) }
  finally { if (current === generation) { busy.value = false; emit('busy', false) } }
}
watch(menu, (next, prev) => { if (prev === 'recent' && next !== prev) emit('topic', '') })
watch(() => [props.actorKey, props.worldId, props.worldEpoch], () => {
  topic.value = -1
  generation++; data.value = null; invitation.value = null; menu.value = ''; tradeOpen.value = false; stageOpen.value = false; busy.value = false; emit('busy', false); refresh()
}, { immediate: true })
watch(() => props.revision, () => { if (!busy.value) { invitation.value = null; refresh() } })
watch([busy, tradeOpen, stageOpen], ([working, trading, staging]) => emit('busy', working || trading || staging))
onBeforeUnmount(() => { generation++; emit('busy', false); if (menu.value === 'recent') emit('topic', '') })
</script>

<style scoped>
/* overflow-y:auto 会把 overflow-x 一并算成 auto；选项 hover 的位移会把贴边元素推出容器 1~2px，
   横向滚动条随之闪现并挤占布局高度，把选项顶离鼠标再弹回来，形成灰条抖动的循环。
   横向直接 clip，余量交给 clip-margin。 */
.resident-actions { font-size: var(--fs-xs); margin-top: 8px; max-height: 32vh; overflow-y: auto; overflow-x: clip; overflow-clip-margin: 24px; }
.resident-options { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
/* 视觉小说选项：横向长条竖排，一屏一眼看完所有可做的事 */
.resident-choices { display: flex; flex-direction: column; gap: 8px; margin: 2px 0 4px; }
/* 功能页切换：当前页立刻消失，新页从 20px / 透明滑入 */
@container town-dialogue (max-height: 560px) {
  .resident-actions { max-height: 48cqh; margin-top: 4px; }
  .resident-choices { gap: 6px; }
}
.resident-page { animation: resident-page-in .3s var(--ease-out) both; }
@keyframes resident-page-in { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: none; } }
.resident-page-title { margin: 8px 0 2px; font-size: var(--fs-sm); color: var(--town-paper-muted, #76665a); }
.resident-back { opacity: .9; }
.resident-empty { margin: 6px 0; }
.resident-invitation { padding: 8px 0; border-top: 1px solid var(--border-strong); margin-top: 8px; }
.resident-actions p { margin: 5px 0; line-height: 1.5; }
.resident-actions [role='alert'] { color: #ad5147; }
/* 子页内容切换：旧内容淡出、新内容上滑入场（0.3s 内完成，避免生硬跳变） */
.ra-swap-enter-active { transition: opacity .3s ease, transform .3s cubic-bezier(.22,.61,.36,1); }
.ra-swap-leave-active { transition: opacity .3s ease; }
.ra-swap-enter-from { opacity: 0; transform: translateY(10px); }
.ra-swap-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .ra-swap-enter-active, .ra-swap-leave-active { transition: none; } }

</style>
