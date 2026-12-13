<template>
  <div :class="['vs-sidebar-content', { 'vs-sidebar-content--padded': padded }]">
    <slot />
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ padded?: boolean }>(), { padded: true })
</script>

<style scoped>
.vs-sidebar-content { flex: 1; overflow-y: auto; }
.vs-sidebar-content--padded { padding: var(--vs-space-4); }
</style>
