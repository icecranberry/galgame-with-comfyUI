import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as api from '../api/index.js'
import { onEvent } from './unifiedStream.js'

export const useBackpackStore = defineStore('backpack', () => {
  const items = ref([])
  const pendingItems = ref([])
  const chest = ref({ canOpen: false, remainingSeconds: 0, cooldownHours: 16 })
  const chestLoaded = ref(false)
  const recovery = ref(null)
  const activeEffects = ref([])
  const loading = ref(false)

  let pollTimer = null
  let _unsubItemReady = null
  let _pollingRefs = 0
  let fetchSequence = 0

  const usableItems = computed(() => items.value.filter(i => i.status === 'ready'))
  // 红点默认不显示：完成一次真实查询、且确认宝箱就绪后才亮
  const chestReady = computed(() => chestLoaded.value && chest.value.canOpen)

  async function fetchItems() {
    const sequence = ++fetchSequence
    loading.value = true
    try {
      const data = await api.listItems()
      if (sequence !== fetchSequence) return
      // 生成中的道具不上架：图片就绪（status=ready）后才出现在背包
      items.value = (data.items || []).filter(i => i.status !== 'generating')
      // 待收下：开箱后尚未收下的道具，只在宝箱面板展示
      pendingItems.value = data.pendingItems || []
      chest.value = data.chest || chest.value
      chestLoaded.value = true
      recovery.value = data.recovery || null
      activeEffects.value = data.activeEffects || []
    } catch (err) {
      console.error('[backpack] fetchItems error:', err)
    } finally {
      if (sequence === fetchSequence) loading.value = false
    }
  }

  /** 从服务器提供的时间点计算，休眠或切到后台后也能追上进度。 */
  function _tickCooldown() {
    if (!chestLoaded.value) return
    const now = Date.now()
    const state = chest.value
    state.remainingSeconds = Math.max(0, Math.ceil(((state.readyAt ?? 0) - now) / 1000))
    state.canOpen = !state.generating && state.remainingSeconds === 0

    const card = recovery.value
    if (card?.nextChargeAt == null) return
    const interval = card.cooldownSeconds * 1000
    if (now >= card.nextChargeAt) {
      const added = Math.min(card.maxCharges - card.charges, Math.floor((now - card.nextChargeAt) / interval) + 1)
      card.charges += added
      card.nextChargeAt = card.charges === card.maxCharges ? null : card.nextChargeAt + added * interval
    }
    card.remainingSeconds = card.nextChargeAt == null ? 0 : Math.ceil((card.nextChargeAt - now) / 1000)
  }

  async function openChest() {
    try {
      const result = await api.openChest()
      chest.value = result.chest
      pendingItems.value = [result.item, ...pendingItems.value.filter(item => item.id !== result.item.id)]
      fetchItems()
      return result
    } catch (err) {
      fetchItems()
      throw err
    }
  }

  async function recoverUsedItem(itemId) {
    const result = await api.recoverUsedItem(itemId)
    recovery.value = result.recovery
    items.value = [result.item, ...items.value.filter(item => item.id !== result.item.id)]
    fetchItems()
    return result
  }

  async function useItem(itemId, characterId) {
    const result = await api.useItem(itemId, characterId)
    if (result.ok) {
      items.value = items.value.filter(i => i.id !== itemId)
      const activeEffect = result.activeEffect
      if (activeEffect) {
        const rest = activeEffects.value.filter(effect =>
          !(String(effect.character_id) === String(activeEffect.character_id)
            && effect.effect_key === activeEffect.effect_key)
        )
        activeEffects.value = [activeEffect, ...rest]
      }
    }
    return result
  }

  async function collectItem(itemId) {
    const result = await api.collectItem(itemId)
    if (result.ok) await fetchItems()
    return result
  }

  async function discardItem(itemId) {
    await api.discardItem(itemId)
    items.value = items.value.filter(i => i.id !== itemId)
    pendingItems.value = pendingItems.value.filter(i => i.id !== itemId)
  }

  async function removeActiveEffect(effectId) {
    const result = await api.removeActiveEffect(effectId)
    if (result.ok) {
      activeEffects.value = activeEffects.value.filter(effect => effect.id !== effectId)
    }
    return result
  }

  function _onItemReady(data) {
    const item = items.value.find(i => i.id === data.itemId)
    if (item) {
      item.status = 'ready'
      item.image_url = data.imageUrl || null
    }
    const pending = pendingItems.value.find(i => i.id === data.itemId)
    if (pending) {
      pending.status = 'ready'
      pending.image_url = data.imageUrl || null
    }
    // 保留外部道具图片更新通知。
    fetchItems()
  }

  function startPolling() {
    _pollingRefs++
    if (_pollingRefs > 1) return

    fetchItems()
    _unsubItemReady = onEvent('item_ready', _onItemReady)
    pollTimer = setInterval(fetchItems, 60000)
  }

  function stopPolling() {
    _pollingRefs = Math.max(0, _pollingRefs - 1)
    if (_pollingRefs > 0) return
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null }
    if (_unsubItemReady) { _unsubItemReady(); _unsubItemReady = null }
  }

  return {
    items, pendingItems, chest, chestLoaded, recovery, activeEffects, loading,
    usableItems, chestReady,
    fetchItems, openChest, collectItem, useItem, discardItem, removeActiveEffect, recoverUsedItem,
    startPolling, stopPolling, _tickCooldown,
  }
})
