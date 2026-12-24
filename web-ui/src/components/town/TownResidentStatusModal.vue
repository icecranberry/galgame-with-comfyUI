<template>
  <LinsheModal :model-value="modelValue" :title="`${name || '居民'} · 状态`" @update:model-value="$emit('update:modelValue', $event)">
    <!-- <template #header-extra>
      <linshe-button variant="link" size="sm" :disabled="loading" @click="$emit('refresh')">{{ loading ? '刷新中…' : '刷新' }}</linshe-button>
    </template> -->
    <p v-if="loading && !status" class="trs-muted" role="status">正在读取状态…</p>
    <p v-else-if="!status" class="trs-muted">还没有这位居民的状态记录。</p>
    <div v-else class="trs-sheet">
      <section v-if="status.mood" class="trs-block">
        <span class="trs-mood-chip">{{ status.mood.label }}</span>
        <span class="trs-sub">综合心情 {{ status.mood.value }}</span>
      </section>
      <section v-if="life?.memory" class="trs-block">
        <h3>对你的印象 · {{ life.memory.attitude }}</h3>
        <span class="trs-sub">「{{ life.memory.text }}」</span>
      </section>
      <section v-if="life && (life.home || life.favorite || life.reason || life.group || life.pocket)" class="trs-block">
        <h3>镇上生活</h3>
        <ul class="trs-list">
          <li v-if="life.group || life.home"><span>{{ life.group || '住处' }}</span><span>{{ life.home }}</span></li>
          <li v-if="life.pocket?.available != null"><span>零花钱 {{ life.pocket.available }} 金币</span><span>近一天工资 {{ life.pocket.wages }} 金币</span></li>
          <li v-if="life.favorite"><span>平时喜欢</span><span>{{ life.favorite }}</span></li>
          <li v-if="life.reason"><span>{{ life.destination }} · {{ life.label }}</span><span>{{ life.reason }}</span></li>
        </ul>
      </section>
      <section v-if="life?.wish" class="trs-block">
        <h3>人生愿望 · {{ life.wish.name }}</h3>
        <div class="trs-progress">
          <span class="trs-need-bar" role="progressbar" :aria-label="life.wish.name" :aria-valuenow="life.wish.progress"
            :aria-valuemax="life.wish.target"><i :style="{ width: (100 * life.wish.progress / life.wish.target) + '%' }"></i></span>
          <span>{{ life.wish.progress }}/{{ life.wish.target }} {{ life.wish.unit }}</span>
        </div>
        <span class="trs-sub">{{ life.wish.task }}</span>
        <span v-if="life.wish.memory" class="trs-sub">{{ life.wish.memory.reason }}，{{ life.wish.memory.success ? '实现了' : '暂时搁下了' }}「{{ life.wish.memory.name }}」</span>
      </section>
      <section v-if="life?.career || life?.aim || life?.introduction || life?.household || life?.lifestyle?.mode && life.lifestyle.mode !== 'steady'" class="trs-block">
        <h3>最近的日子</h3>
        <ul class="trs-list">
          <template v-if="life.career">
            <li><span>{{ life.career.workplace }} · {{ life.career.title }}</span><span>每班 {{ life.career.wage }} 金币</span></li>
            <li><span>已当班 {{ life.career.days }} 天 · {{ life.career.skill }} {{ life.career.level }}</span>
              <span v-if="life.career.next">{{ life.career.next.title }}需 {{ life.career.next.days }} 天 · {{ life.career.skill }} {{ life.career.next.skill }}</span>
            </li>
          </template>
          <li v-if="life.business"><span>{{ life.business.label }}</span>
            <span>{{ life.business.reason || (life.business.owner ? life.business.owner + '打理' : '暂时无人打理') }}</span>
          </li>
          <li v-if="life.aim"><span>想学做{{ life.aim.title }}</span><span>去{{ life.aim.workplace }}学{{ life.aim.skill }}</span></li>
          <li v-if="life.introduction"><span>带着你的引荐信</span><span>想找{{ life.introduction }}请教</span></li>
          <li v-if="life.household"><span>和{{ life.household.peer }}同住</span>
            <span>{{ life.household.tension ? '最近闹了点别扭' : life.household.time + life.household.action }}</span>
          </li>
          <template v-if="family">
            <li><span>今天负责{{ family.duty }}</span><span v-if="family.strain">{{ family.strain >= 2 ? '分工不均，闹了矛盾' : '最近家务有点多' }}</span></li>
            <li v-if="family.assisted"><span>你帮忙备好了工具</span><span>一起动手能省一道工序</span></li>
            <li v-if="family.welcomed"><span>收到了暖房祝福</span><span>相聚时更放松</span></li>
            <li><span>{{ family.project }} · {{ ['筹备中', '已建好', '已改善'][family.level] }}</span>
              <span v-if="family.level >= family.max">相聚时多恢复{{ family.benefit }}</span>
              <span v-else>{{ family.ready ? '准备去买' + family.material : family.cost ? '共同储蓄 ' + family.saved + '/' + family.cost + ' 金币' : '两人动手改善' }}</span>
            </li>
          </template>
          <li v-if="life.lifestyle && (life.lifestyle.mode !== 'steady' || life.lifestyle.market && life.lifestyle.market !== 'steady')"><span>{{ life.lifestyle.label }}</span>
            <span>买特产前留出 {{ life.lifestyle.meals }} 顿饭钱</span>
          </li>
        </ul>
      </section>
      <section v-if="life?.conditions?.length" class="trs-block trs-needs">
        <h3>当地生活</h3>
        <div v-for="n in life.conditions" :key="n.group" class="trs-condition">
          <div class="trs-need-row">
            <span class="trs-need-label">{{ n.name }}</span>
            <span class="trs-need-bar" role="img" :aria-label="`${n.name} ${n.value}/100`"><i :class="{ 'is-low': n.low }" :style="{ width: n.value + '%' }"></i></span>
            <span class="trs-need-value">{{ n.value }}</span>
          </div>
          <span class="trs-sub">{{ n.wait ? n.wait + ' · ' : '' }}{{ n.place }} · {{ n.label }}{{ n.stress ? ' · 正在加快消耗' : '' }}{{ n.low ? ' · 影响' + n.affects : '' }}{{ n.taboo ? ' · ' + n.taboo : '' }}</span>
        </div>
      </section>
      <section v-if="status.needs" class="trs-block trs-needs">
        <div v-for="(need, key) in status.needs" :key="key" class="trs-need-row">
          <span class="trs-need-label">{{ need.label }}</span>
          <span class="trs-need-bar" role="img" :aria-label="`${need.label} ${need.value}/100`"><i :class="{ 'is-low': need.value < 40 }" :style="{ width: need.value + '%' }"></i></span>
          <span class="trs-need-value">{{ need.value }}</span>
        </div>
      </section>
      <section v-if="status.routine?.length || life?.routine?.length" class="trs-block">
        <h3>今日日程</h3>
        <ul class="trs-list trs-routine">
          <li v-for="(slot, index) in (life?.routine?.length ? life.routine : status.routine)" :key="index">
            <span class="trs-slot-time">{{ slot.start }}–{{ slot.end }}</span>
            <span class="trs-slot-activity">{{ slot.actionType === 'work_shift' && life?.career?.venueKey === slot.locationKey ? life.career.workplace + ' · ' + life.career.title : slot.activity }}</span>
          </li>
        </ul>
      </section>
      <section v-if="status.goals && status.goals.length" class="trs-block">
        <h3>日常目标</h3>
        <ul class="trs-list">
          <li v-for="goal in status.goals" :key="goal.slot">
            <span>{{ goal.title }}</span>
            <span class="trs-sub">{{ goal.progress }}<template v-if="goal.amount">/{{ goal.amount }}</template><template v-if="goal.status === 'completed'"> · 已完成</template></span>
          </li>
        </ul>
      </section>
      <section v-if="status.skills && status.skills.length" class="trs-block">
        <h3>技能与习惯</h3>
        <ul class="trs-list">
          <li v-for="skill in status.skills" :key="skill.key">
            <span>{{ skill.label }}</span>
            <span class="trs-sub">Lv.{{ skill.level }}</span>
          </li>
        </ul>
      </section>
      <section v-if="life?.ties?.length" class="trs-block">
        <h3>街坊交情</h3>
        <ul class="trs-list">
          <li v-for="r in life.ties" :key="r.actorId">
            <span>{{ r.name }} · {{ r.label }}</span>
            <span class="trs-sub">熟悉 {{ r.familiarity || 0 }} · 信任 {{ r.trust || 0 }} · 好感 {{ r.affection || 0 }}<template v-if="r.conflict"> · 矛盾 {{ r.conflict }}</template></span>
          </li>
        </ul>
      </section>
      <section v-if="otherContacts.length" class="trs-block">
        <h3>最近来往</h3>
        <ul class="trs-list">
          <li v-for="rel in otherContacts" :key="rel.actorId || rel.name">
            <span>{{ rel.name }}</span>
            <span class="trs-sub">熟悉 {{ rel.familiarity }}<template v-if="rel.affection"> · 好感 {{ rel.affection }}</template></span>
          </li>
        </ul>
      </section>
    </div>
  </LinsheModal>
</template>

<script setup>
import { computed } from 'vue'
import LinsheModal from '../ui/LinsheModal.vue'
import LinsheButton from '../ui/LinsheButton.vue'

const props = defineProps({
  modelValue: Boolean,
  name: { type: String, default: '' },
  status: { type: Object, default: null },
  life: { type: Object, default: null },
  loading: Boolean,
})
defineEmits(['update:modelValue', 'refresh'])
const family = computed(() => props.life?.household?.family)
const otherContacts = computed(() => (props.status?.relationships || [])
  .filter(r => !props.life?.ties?.some(t => t.actorId === r.actorId)))
</script>

<style scoped>
.trs-muted { color: var(--text-secondary); font-size: var(--fs-sm); padding: 18px 0; text-align: center; margin: 0; }
.trs-sheet { display: grid; gap: 12px; color: var(--text-primary); }
.trs-block, .trs-condition { display: grid; gap: 6px; min-width: 0; }
.trs-block h3 { margin: 0; font-size: var(--fs-sm); font-weight: 600; color: var(--text-primary); }
.trs-sub { color: var(--text-secondary); font-size: var(--fs-xs); line-height: 1.6; }
.trs-mood-chip { justify-self: start; padding: 3px 10px; border-radius: 999px; font-size: var(--fs-xs); background: var(--bg-sunken); }
.trs-needs { gap: 7px; }
.trs-need-row { display: grid; grid-template-columns: minmax(52px, 26%) 1fr 30px; align-items: center; gap: 8px; font-size: var(--fs-xs); }
.trs-progress { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 8px; font-size: var(--fs-xs); font-variant-numeric: tabular-nums; }
.trs-need-label { overflow-wrap: anywhere; }
.trs-need-value { text-align: right; font-variant-numeric: tabular-nums; }
.trs-need-bar { height: 6px; border-radius: 999px; background: var(--bg-sunken); overflow: hidden; }
.trs-need-bar i { display: block; height: 100%; border-radius: inherit; background: var(--success); transition: width .3s ease; }
.trs-need-bar i.is-low { background: var(--danger); }
.trs-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.trs-list li {
  display: flex; justify-content: space-between; gap: 4px 10px; flex-wrap: wrap; font-size: var(--fs-xs); overflow-wrap: anywhere;
  padding: 5px 10px; border-radius: var(--radius-md); background: var(--bg-sunken);
}
.trs-routine li { justify-content: flex-start; }
.trs-slot-time { flex: none; color: var(--text-secondary); font-variant-numeric: tabular-nums; }
</style>
