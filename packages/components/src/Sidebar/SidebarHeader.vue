<template>
  <div class="vs-sidebar-header">
    <div class="vs-sidebar-header__main">
      <h1 v-if="title" class="vs-sidebar-header__title">{{ title }}</h1>
      <p v-if="subtitle" class="vs-sidebar-header__subtitle">{{ subtitle }}</p>
    </div>
    <div v-if="$slots.actions" class="vs-sidebar-header__actions">
      <slot name="actions" />
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title?: string; subtitle?: string }>()
</script>

<style scoped>
.vs-sidebar-header { display: flex; align-items: flex-start; justify-content: space-between; padding: var(--vs-space-3) var(--vs-space-4); border-bottom: 1px solid var(--vs-border); background: var(--vs-bg); }
.vs-sidebar-header__main { flex: 1; }
.vs-sidebar-header__title { margin: 0; font-size: var(--vs-font-size-md); font-weight: 500; color: var(--vs-text); line-height: 1.4; }
.vs-sidebar-header__subtitle { margin: 2px 0 0; font-size: var(--vs-font-size-sm); color: var(--vs-text-secondary); }
.vs-sidebar-header__actions { display: flex; align-items: center; gap: var(--vs-space-1); }
</style>
