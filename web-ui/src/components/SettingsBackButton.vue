<template>
  <linshe-button
    variant="icon" tone="back" size="lg" :hover-motion="false"
    aria-label="返回系统参数" @click="router.push('/settings')"
  >
    <svg
      width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
    >
      <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
    </svg>
  </linshe-button>
</template>

<script setup>
import { useRouter } from 'vue-router'
import LinsheButton from './ui/LinsheButton.vue'

const router = useRouter()
</script>
