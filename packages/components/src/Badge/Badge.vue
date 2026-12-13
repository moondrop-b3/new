<template>
  <span :class="['vs-badge', `vs-badge--${variant}`, `vs-badge--${size}`]">
    <slot />
  </span>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  size?: 'sm' | 'md'
}>(), { variant: 'default', size: 'md' })
</script>

<style scoped>
.vs-badge { display: inline-flex; align-items: center; border-radius: var(--vs-radius-pill); font-family: var(--vs-font-family); font-weight: 500; }
.vs-badge--md { padding: 2px 10px; font-size: var(--vs-font-size-sm); }
.vs-badge--sm { padding: 1px 6px; font-size: 11px; }
.vs-badge--default { background: var(--vs-bg-hover); color: var(--vs-text-secondary); }
.vs-badge--success { background: #e6f4ea; color: #137333; }
.vs-badge--warning { background: #fef7e0; color: #b06000; }
.vs-badge--error { background: #fce8e6; color: #c5221f; }
.vs-badge--info { background: var(--vs-color-primary-light); color: var(--vs-color-primary); }
</style>
