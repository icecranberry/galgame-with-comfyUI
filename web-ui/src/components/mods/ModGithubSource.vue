<template>
  <a
    v-if="source" class="mod-origin"
    :href="'https://github.com/' + source.repo + '/tree/' + source.commit" target="_blank" rel="noopener noreferrer"
    :title="(publication ? '查看已发布版本' : '查看安装来源') + ' · ' + source.commit"
  ><slot>{{ source.repo }} · {{ publication ? '已发布 v' + source.version : source.commit.slice(0, 8) }}</slot> ↗</a>
</template>

<script setup>
defineProps({ source: { type: Object, default: null }, publication: Boolean })
</script>

<style scoped>
.mod-origin { color: var(--accent-hover); font-size: var(--fs-base); overflow-wrap: anywhere; text-decoration: none; }
.mod-origin:hover, .mod-origin:focus-visible { text-decoration: underline; }
</style>
