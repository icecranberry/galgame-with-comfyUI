<template>
  <section class="world-needs">
    <div v-for="n in view.worldNeeds" :key="n.group" class="world-need">
      <div class="need-head">
        <img v-if="imageFor(n)" :src="imageFor(n)" alt="" loading="lazy">
        <div class="need-body">
          <strong>{{ n.group || '全镇' }} · {{ n.name }}{{ n.disabled ? ' · 已暂停' : '' }}</strong>
          <span>{{ where(n) }}</span>
          <small>{{ n.strain !== 'steady' ? view.choices.strains[n.strain] + '消耗更快，' : '' }}不足会影响{{ view.choices.pressure[n.affects] }}</small>
          <small v-if="n.taboo.action" class="need-taboo">「{{ n.taboo.name }}」{{ n.taboo.when === 'steady' ? '' : view.choices.strains[n.taboo.when] }}避开{{ action(n.taboo.action) }}</small>
        </div>
        <linshe-button variant="link" size="sm" :disabled="busy" :aria-expanded="editing === n.group"
          :aria-label="(editing === n.group ? '收起' : '微调') + n.name" @click="editing = editing === n.group ? null : n.group">
          {{ editing === n.group ? '收起' : '微调' }}
        </linshe-button>
      </div>
      <Transition name="need-open">
        <div v-if="editing === n.group" class="need-edit">
          <linshe-switch class="need-wide" size="sm" :model-value="!n.disabled" :aria-label="'启用' + n.name"
            on-text="启用这项需求与禁忌" off-text="已暂停消耗和禁忌" :disabled="busy" @update:model-value="update(n, { disabled: !$event })" />
          <label>需求名<linshe-input size="sm" :model-value="n.name" :maxlength="12" :disabled="busy"
            @update:model-value="update(n, { name: $event })" /></label>
          <label>影响<linshe-select size="sm" :options="options(view.choices.pressure)" :model-value="n.affects"
            :disabled="busy" @update:model-value="update(n, { affects: $event })" /></label>
          <label>消耗速度<linshe-select size="sm" :options="options(view.choices.pace)" :model-value="n.pace"
            :disabled="busy" @update:model-value="update(n, { pace: $event })" /></label>
          <label>加速时机<linshe-select size="sm" :options="strains" :model-value="n.strain"
            :disabled="busy" @update:model-value="update(n, { strain: $event })" /></label>
          <label>补充时机<linshe-select size="sm" :options="options(view.choices.recoveryTimes)" :model-value="n.restoreWhen"
            :disabled="busy" @update:model-value="update(n, { restoreWhen: $event })" /></label>
          <label class="need-wide">如何补充<linshe-select size="sm" :options="targets" :model-value="n.placeKey || '*' + n.restore"
            :disabled="busy" @update:model-value="setPlace(n, $event)" /></label>
          <label class="need-wide">专属动作<linshe-input size="sm" :model-value="n.restoreLabel" :maxlength="16"
            placeholder="留空沿用地点活动" :disabled="busy" @update:model-value="update(n, { restoreLabel: $event })" /></label>
          <label>回避活动<linshe-select size="sm" :options="avoidOptions(n)" :model-value="n.taboo.action"
            :disabled="busy" @update:model-value="avoid(n, $event)" /></label>
          <label v-if="n.taboo.action">回避时机<linshe-select size="sm" :options="times" :model-value="n.taboo.when"
            :disabled="busy" @update:model-value="update(n, { taboo: { ...n.taboo, when: $event } })" /></label>
          <label v-if="n.taboo.action" class="need-wide">禁忌名<linshe-input size="sm" :model-value="n.taboo.name" :maxlength="16" :disabled="busy"
            @update:model-value="update(n, { taboo: { ...n.taboo, name: $event } })" /></label>
        </div>
      </Transition>
    </div>
    <template v-if="sites.length && (view.groups.length < 12 || unused.length)">
      <linshe-button variant="link" size="sm" :disabled="busy" :aria-expanded="adding" @click="adding = !adding">
        {{ adding ? '收起' : '添加群体需求' }}
      </linshe-button>
      <Transition name="need-open">
        <div v-if="adding" class="need-add">
          <linshe-select v-if="unused.length" v-model="group" size="sm" :options="unused"
            :allow-free-input="view.groups.length < 12" placeholder="选择或填写群体名" :disabled="busy" aria-label="群体名" />
          <linshe-input v-else v-model.trim="group" size="sm" :maxlength="16" placeholder="群体名" :disabled="busy" aria-label="群体名" />
          <linshe-input v-model.trim="need" :maxlength="12" size="sm" placeholder="需求名" :disabled="busy" aria-label="新增需求名" />
          <linshe-button size="sm" :disabled="busy || !canAdd" @click="add">添加</linshe-button>
        </div>
      </Transition>
    </template>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import LinsheSwitch from '../ui/LinsheSwitch.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'

const props = defineProps({ view: { type: Object, required: true }, busy: Boolean, images: { type: Map, required: true } })
const emit = defineEmits(['update', 'add'])
const editing = ref(null), adding = ref(false), group = ref(''), need = ref('')
const options = dict => Object.entries(dict).map(([value, label]) => ({ value, label }))
const action = key => props.view.choices.actions[key]
const times = computed(() => options({ ...props.view.choices.strains, steady: '始终' }))
const strains = computed(() => options({ ...props.view.choices.strains, steady: '不加速' }))
const sites = computed(() => props.view.sites.filter(s => s.reachable && props.view.choices.favorites.includes(s.rule.action)))
const available = computed(() => [...new Set(sites.value.map(s => s.rule.action))])
const targets = computed(() => [
  ...available.value.map(k => ({ value: '*' + k, label: action(k) + ' · 不限地点' })),
  ...sites.value.map(s => ({ value: s.key, label: s.name + ' · ' + s.rule.label })),
])
const unused = computed(() => props.view.groups.filter(g => !props.view.worldNeeds.some(n => n.group === g.name))
  .map(g => ({ value: g.name, label: g.name })))
const canAdd = computed(() => group.value?.trim() && group.value.trim().length <= 16 && need.value.trim()
  && !props.view.worldNeeds.some(n => n.group === group.value.trim()))
const match = n => sites.value.filter(s => s.rule.action === n.restore && (!n.placeKey || n.placeKey === s.key))
const imageFor = n => props.images.get(match(n)[0]?.assetKey)
function where(n) {
  const places = match(n)
  if (!places.length) return '没有可达的去处，暂不消耗'
  const time = n.restoreWhen && n.restoreWhen !== 'any' ? props.view.choices.recoveryTimes[n.restoreWhen] + ' · ' : ''
  return time + places[0].name + (places.length > 1 ? '等 ' + places.length + ' 处' : '') + ' · ' + (n.restoreLabel || places[0].rule.label)
}
function avoidOptions(n) {
  return [{ value: '', label: '无禁忌' }, ...available.value.filter(v => v !== n.restore).map(value => ({ value, label: action(value) }))]
}
const update = (n, patch) => emit('update', n, patch)
function setPlace(n, value) {
  const site = sites.value.find(s => s.key === value)
  const restore = site?.rule.action || value.slice(1)
  update(n, { restore, placeKey: site?.key || '', restoreLabel: '' })
  if (n.taboo.action === restore) avoid(n, '')
}
function avoid(n, value) {
  update(n, { taboo: { action: value, name: value ? '忌' + action(value) : '', when: n.taboo.when } })
}
function add() {
  if (!canAdd.value) return
  const key = group.value.trim()
  const restore = props.view.groups.find(g => g.name === key)?.favorite || props.view.worldNeeds.find(n => !n.group)?.restore
  emit('add', { group: key, name: need.value.trim(), restore: available.value.includes(restore) ? restore : available.value[0],
    manual: true, placeKey: '', restoreLabel: '', restoreWhen: 'any', strain: 'steady', pace: 'steady', affects: 'comfort', taboo: { name: '', when: 'steady', action: '' } })
  editing.value = key
  adding.value = false
  group.value = need.value = ''
}
</script>

<style scoped>
.world-need { padding: 10px 0; border-bottom: 1px dashed var(--town-paper-line); }
.need-head { display: flex; gap: 12px; align-items: center; }
.need-head img { width: 52px; height: 52px; flex: none; image-rendering: pixelated; object-fit: contain; }
.need-body { flex: 1; display: grid; min-width: 0; overflow-wrap: anywhere; }
.need-body span, .need-body small, .need-edit label { font-size: var(--fs-xs); color: var(--town-paper-muted); }
.need-body .need-taboo { color: var(--town-paper-accent); }
.need-edit, .need-add { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 12px; margin-top: 8px; }
.need-edit label { display: grid; gap: 3px; min-width: 0; }
.need-wide { grid-column: 1 / -1; }
.need-add { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; }
.need-open-enter-active, .need-open-leave-active { transition: opacity .3s ease, transform .3s ease; }
.need-open-enter-from, .need-open-leave-to { opacity: 0; transform: translateY(-4px); }
@media (max-width: 520px) {
  .need-head { gap: 8px; }
  .need-head img { width: 36px; height: 40px; }
  .need-add { grid-template-columns: minmax(0, 1fr); }
}
</style>
