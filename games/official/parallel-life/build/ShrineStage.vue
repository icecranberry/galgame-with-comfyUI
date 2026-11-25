<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { ReLifeShrineScene } from './ReLifeShrineScene.js'
const props = defineProps({
  phase: String,
  offered: Array,
  selected: Array,
  allocation: Object,
  dealt: Boolean,
  speed: Number,
  frameKey: String,
  filmSrc: String,
  audio: Object
})
const emit = defineEmits(['pick', 'shake', 'weight', 'preview', 'landed'])
const host = ref(null),
  unavailable = ref(false)
let scene
function syncDeal(instant = false) {
  if (!props.dealt) return
  if (!scene) {
    emit('landed')
    return
  }
  scene.deal(props.offered, instant)
  scene.select(props.selected)
}
onMounted(() => {
  try {
    scene = new ReLifeShrineScene(host.value, {
      audio: props.audio,
      onPick: (k) => emit('pick', k),
      onShake: () => emit('shake'),
      onWeight: (k) => emit('weight', k),
      onPreview: () => emit('preview'),
      onLanded: () => {
        emit('landed')
        scene?.select(props.selected)
      }
    })
    scene.setPhase(props.phase)
    syncDeal(true)
    scene.setWeights(props.allocation)
    scene.setSpeed(props.speed)
    if (props.frameKey) scene.film(props.frameKey, props.filmSrc)
  } catch {
    unavailable.value = true
    scene?.dispose()
    scene = null
    if (props.dealt) emit('landed')
  }
})
watch(
  () => props.dealt,
  () => syncDeal()
)
watch(
  () => props.phase,
  (p) => scene?.setPhase(p)
)
watch(
  () => props.selected,
  (ids) => scene?.select(ids),
  { deep: true }
)
watch(
  () => props.allocation,
  (a) => scene?.setWeights(a),
  { deep: true }
)
watch(
  () => props.speed,
  (n) => scene?.setSpeed(n)
)
watch(
  () => [props.frameKey, props.filmSrc],
  ([key, src]) => scene?.film(key, src)
)
onBeforeUnmount(() => scene?.dispose())
</script>
<template>
  <div
    ref="host"
    class="shrine"
    :class="{ 'flat-stage': unavailable }"
    role="group"
    :aria-label="phase === 'draw' ? '御神签筒与定命木签' : phase === 'weights' ? '四象配重盘' : '胶片卷轴台'"
  >
    <div v-if="unavailable && phase === 'weights'" class="flat-trays">
      <div v-for="(n, k) in allocation" :key="k">
        <b>{{ n }}</b
        ><small>{{ { chr: '颜值', int: '智力', str: '体质', mny: '家境' }[k] }}</small>
      </div>
    </div>
    <div v-else-if="unavailable && phase === 'draw' && dealt" class="flat-sticks">
      <button v-for="t in offered" :key="t.id" :aria-pressed="selected.includes(t.id)" @click="emit('pick', t.id)">
        {{ t.name }}
      </button>
    </div>
    <button v-else-if="unavailable && phase === 'film' && filmSrc" class="flat-film" @click="emit('preview')">
      <img :src="filmSrc" alt="人生定格" />
    </button>
  </div>
</template>
