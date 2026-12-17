<template>
  <linshe-modal
    v-model="open" title="按功能分配模型" wide body-class="modal-workspace-body"
    :close-disabled="saving" :suspended="confirming" :before-close="canDiscard"
  >
    <div class="routing">
      <div class="routing-toolbar">
        <div class="routing-default">
          <span>全局默认</span>
          <strong>{{ defaultLabel }}</strong>
        </div>
        <linshe-tabs v-model="filter" size="sm" :options="filterOptions" aria-label="分配筛选" />
      </div>
      <div ref="scrollArea" class="routing-scroll">
        <Transition name="routing-filter" mode="out-in">
          <div :key="filter" class="routing-content">
            <section v-for="group in moduleGroups" :key="group.id" :aria-label="group.name" class="routing-group">
              <h4 v-if="group.secondary" class="routing-secondary-heading">
                <linshe-button variant="link" tone="muted" :aria-expanded="secondaryOpen[filter]" aria-controls="routing-secondary-modules" @click="secondaryOpen[filter] = !secondaryOpen[filter]">
                  {{ group.name }}
                  <svg class="routing-chevron" :class="{ expanded: secondaryOpen[filter] }" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                </linshe-button>
              </h4>
              <CollapseTransition :show="!group.secondary || secondaryOpen[filter]">
                <div :id="group.secondary ? 'routing-secondary-modules' : undefined" class="routing-cards">
                  <template v-for="{ module, features } in group.modules" :key="module.id">
                    <article class="routing-card" :class="{ assigned: moduleValue(module.id) }" :aria-label="module.name">
                      <div class="routing-card-title">
                        <h4 class="routing-heading"><llm-module-icon :module-id="module.id" />{{ module.name }}</h4>
                        <linshe-button v-if="features.length" class="routing-details-toggle" variant="link" tone="muted" size="sm" :aria-label="module.name + '功能明细'" :aria-expanded="detailsExpanded(module.id)" :aria-controls="detailsExpanded(module.id) ? 'routing-features-' + module.id : undefined" @click="detailsOpen[filter][module.id] = !detailsExpanded(module.id)">
                          功能明细
                          <svg class="routing-chevron" :class="{ expanded: detailsExpanded(module.id) }" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                        </linshe-button>
                      </div>
                      <linshe-select :model-value="moduleValue(module.id)" :options="legacyModules.has(module.id) ? legacyOptions : globalOptions" :disabled="saving" size="sm" :aria-label="module.name + (module.features.length ? '默认配置' : '模块默认配置')" @update:model-value="setModule(module.id, $event)" />
                    </article>
                    <CollapseTransition v-if="features.length" :show="detailsExpanded(module.id)">
                      <section :id="'routing-features-' + module.id" class="routing-detail" :aria-labelledby="'routing-detail-title-' + module.id">
                        <div class="routing-detail-body">
                          <h5 :id="'routing-detail-title-' + module.id">{{ module.name }}功能</h5>
                          <div class="routing-features">
                            <div v-for="feature in features" :key="feature.id" class="routing-feature" :class="{ assigned: featureProfiles[feature.id] }">
                              <span>{{ feature.name }}</span>
                              <linshe-select :model-value="featureProfiles[feature.id] || ''" :options="inheritOptions(module.name, moduleProfiles[module.id] || defaultId)" :disabled="saving" size="sm" :aria-label="module.name + ' · ' + feature.name + '配置'" @update:model-value="setOverride(featureProfiles, feature.id, $event)" />
                            </div>
                          </div>
                        </div>
                      </section>
                    </CollapseTransition>
                  </template>
                </div>
              </CollapseTransition>
            </section>
            <p v-if="!moduleGroups.length" class="routing-message" role="status">所有模块和功能都在继承上级配置。</p>
          </div>
        </Transition>
      </div>
      <p v-if="error" class="routing-message routing-error" role="alert">{{ error }}</p>
    </div>
    <template #footer>
      <linshe-button variant="secondary" :disabled="saving || confirming" @click="cancel">取消</linshe-button>
      <linshe-button variant="primary" :disabled="!dirty || conflict || confirming" :loading="saving" @click="save">保存分配</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, inject, ref, watch } from 'vue'
import { setLlmRouting } from '../api/index.js'
import CollapseTransition from './CollapseTransition.vue'
import LlmModuleIcon from './LlmModuleIcon.vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheSelect from './ui/LinsheSelect.vue'
import LinsheTabs from './ui/LinsheTabs.vue'

const open = defineModel({ type: Boolean })
const props = defineProps({
  routing: { type: Object, required: true },
  profiles: { type: Array, required: true },
})
const emit = defineEmits(['saved'])
const confirm = inject('confirm', null)
const defaultId = computed(() => props.routing.defaultProfileId)
const moduleProfiles = ref({})
const featureProfiles = ref({})
const clearedLegacyModules = ref(new Set())
const filter = ref('all')
const detailsOpen = ref({ all: {}, custom: {} })
const secondaryOpen = ref({ all: false, custom: true })
const scrollArea = ref(null)
const saving = ref(false)
const confirming = ref(false)
const conflict = ref(false)
const error = ref('')

const filterOptions = [{ value: 'all', label: '全部' }, { value: 'custom', label: '已单独指定' }]
const profileOptions = computed(() => props.profiles.map(({ id, name, model, connectionType }) => ({
  value: id, label: model && connectionType !== 'magpie' ? `${name} · ${model}` : name,
})))
const defaultLabel = computed(() => profileOptions.value.find(option => option.value === defaultId.value)?.label || '未选择')
const globalOptions = computed(() => inheritOptions('全局', defaultId.value))
// Profile IDs are strings. This dropdown-only value is never sent as a profile ID.
const legacyOption = { value: -1, label: '沿用升级前分配' }
const legacyModules = computed(() => new Set(props.routing.legacyFastModuleIds || []))
const legacyOptions = computed(() => [legacyOption, ...inheritOptions('全局', defaultId.value, '跟随')])
const onlyAssigned = computed(() => filter.value === 'custom')
function detailsExpanded(moduleId) {
  return detailsOpen.value[filter.value][moduleId] ?? onlyAssigned.value
}
const moduleGroups = computed(() => {
  const primary = { id: 'primary', name: '常用模块', secondary: false, modules: [] }
  const secondary = { id: 'secondary', name: '系统与桥接', secondary: true, modules: [] }
  for (const module of props.routing.modules || []) {
    const features = onlyAssigned.value ? module.features.filter(feature => featureProfiles.value[feature.id]) : module.features
    if (onlyAssigned.value && !moduleValue(module.id) && !features.length) continue
    const group = module.secondary ? secondary : primary
    group.modules.push({ module, features })
  }
  return [primary, secondary].filter(group => group.modules.length)
})
const dirty = computed(() => clearedLegacyModules.value.size > 0
  || mapsDiffer(moduleProfiles.value, props.routing.moduleProfiles)
  || mapsDiffer(featureProfiles.value, props.routing.featureProfiles))

function mapsDiffer(draft, saved) {
  return Object.keys(draft).length !== Object.keys(saved || {}).length
    || Object.keys(draft).some(key => draft[key] !== saved?.[key])
}

watch(open, value => {
  if (!value) return
  moduleProfiles.value = { ...props.routing.moduleProfiles }
  featureProfiles.value = { ...props.routing.featureProfiles }
  clearedLegacyModules.value = new Set()
  filter.value = 'all'
  detailsOpen.value = { all: {}, custom: {} }
  secondaryOpen.value = { all: props.routing.modules?.some(module => module.secondary && moduleProfiles.value[module.id]), custom: true }
  error.value = ''
  conflict.value = false
})

watch(filter, () => { if (scrollArea.value) scrollArea.value.scrollTop = 0 })

function inheritOptions(source, profileId, action = '继承') {
  const inherited = props.profiles.find(profile => profile.id === profileId)
  return [{ value: '', label: `${action}${source} · ${inherited?.name || '未选择'}` }, ...profileOptions.value]
}

function moduleValue(id) {
  if (moduleProfiles.value[id]) return moduleProfiles.value[id]
  return legacyModules.value.has(id) && !clearedLegacyModules.value.has(id) ? legacyOption.value : ''
}

function setModule(id, value) {
  if (legacyModules.value.has(id) && value === '') clearedLegacyModules.value.add(id)
  else clearedLegacyModules.value.delete(id)
  setOverride(moduleProfiles.value, id, value === legacyOption.value ? '' : value)
}

function setOverride(map, id, value) {
  if (value) map[id] = value
  else delete map[id]
}

async function canDiscard() {
  if (saving.value || confirming.value) return false
  if (!dirty.value) return true
  confirming.value = true
  try {
    const message = '关闭后会放弃本次模型分配修改。'
    return confirm ? await confirm({ title: '放弃分配修改？', message, okText: '放弃修改', cancelText: '继续编辑' }) : window.confirm(message)
  } finally {
    confirming.value = false
  }
}

async function cancel() {
  if (await canDiscard()) open.value = false
}

async function save() {
  if (!dirty.value || saving.value || conflict.value) return
  saving.value = true
  error.value = ''
  try {
    const result = await setLlmRouting({
      moduleProfiles: moduleProfiles.value,
      featureProfiles: featureProfiles.value,
      ...(clearedLegacyModules.value.size && { clearLegacyFastModuleIds: [...clearedLegacyModules.value] }),
      revision: props.routing.revision,
    })
    emit('saved', result)
    open.value = false
  } catch (cause) {
    conflict.value = cause.status === 409
    error.value = conflict.value ? '分配已在其他窗口更新。请取消并重新打开，查看最新分配后再修改。' : cause.message || '模型分配保存失败。'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.routing { container-type: inline-size; display: flex; flex-direction: column; min-height: 0; height: min(66dvh, 610px); color: var(--text-primary); }
.routing-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 24px; padding: 14px 18px; border-bottom: 1px solid var(--border); }
.routing-default { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; min-width: 0; gap: 10px; flex: 1 1 240px; font-size: var(--fs-md); line-height: 1.4; }
.routing-default > span { color: var(--text-secondary); font-size: var(--fs-sm); }
.routing-default > strong { font-weight: 600; overflow-wrap: anywhere; }
.routing-scroll { flex: 1; min-height: 0; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--border-strong) transparent; padding: 14px 18px; }
.routing-content { display: grid; gap: 14px; }
.routing-cards, .routing-features { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.routing-card { display: grid; min-width: 0; gap: 8px; align-content: space-between; padding: 10px 14px 14px; background: color-mix(in srgb, var(--bg-secondary) 68%, var(--bg-sunken)); border: 1px solid var(--border); border-radius: var(--radius-md); }
.routing-heading { display: flex; align-items: center; gap: 8px; margin: 0; min-height: 28px; font-size: var(--fs-md); line-height: 1.4; font-weight: 600; }
.routing-heading > svg, .routing-chevron { flex: none; }
.routing-card-title { display: flex; align-items: center; flex-wrap: wrap; gap: 0 8px; }
.routing-details-toggle { margin-inline-start: auto; }
/* Let the next card fill the other half of a row before its full-width details. */
.routing-cards { grid-auto-flow: row dense; }
.routing-detail { grid-column: 1 / -1; min-width: 0; }
.routing-detail-body { border-inline-start: 2px solid var(--border-strong); margin-inline: 6px; padding: 3px 10px 5px 14px; }
.routing-detail-body h5 { margin: 0 0 6px; font-size: var(--fs-sm); color: var(--text-secondary); }
.routing-features { column-gap: 20px; row-gap: 4px; }
.routing-feature { display: grid; grid-template-columns: minmax(0, 0.76fr) minmax(0, 1.24fr); align-items: center; min-width: 0; gap: 8px; padding: 8px 0 2px; border-top: 1px solid var(--border); font-size: var(--fs-base); line-height: 1.45; }
.assigned { border-color: color-mix(in srgb, var(--accent) 64%, var(--border)); }
.routing-secondary-heading { display: flex; margin: 0; align-items: center; }
.routing-secondary-heading + div { padding-top: 8px; }
.routing-chevron { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; transition: transform 300ms var(--ease-standard); }
.routing-chevron.expanded { transform: rotate(180deg); }
.routing-message { margin: 10px 0; font-size: var(--fs-sm); line-height: 1.6; color: var(--text-secondary); }
.routing-error { margin-inline: 18px; color: var(--danger); }
.routing-filter-enter-active, .routing-filter-leave-active { transition: opacity 150ms var(--ease-standard); }
.routing-filter-enter-from, .routing-filter-leave-to { opacity: 0; }
@container (max-width: 560px) {
  .routing-toolbar { padding: 10px; gap: 8px; }
  .routing-scroll { padding: 10px; }
  .routing-cards, .routing-features { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .routing-card { padding: 8px 12px 12px; gap: 6px; }
  .routing-features { row-gap: 4px; }
}
@media (prefers-reduced-motion: reduce) {
  .routing-filter-enter-active, .routing-filter-leave-active, .routing-chevron { transition: none; }
}
</style>
