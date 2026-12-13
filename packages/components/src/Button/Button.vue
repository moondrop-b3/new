<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="['vs-btn', `vs-btn--${variant}`, `vs-btn--${size}`, { 'vs-btn--loading': loading }]"
    v-bind="$attrs"
  >
    <span v-if="loading" class="vs-btn__spinner" aria-hidden="true" />
    <slot name="leading-icon" />
    <slot />
    <slot name="trailing-icon" />
  </button>
</template>

<script setup lang="ts">
defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
  size?: 'sm' | 'md'
  loading?: boolean
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  type: 'button',
})
</script>

<style scoped>
.vs-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--vs-space-1);
  border: none;
  border-radius: var(--vs-radius-pill);
  font-family: var(--vs-font-family);
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, box-shadow 0.15s;
  white-space: nowrap;
}
.vs-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.vs-btn--md { padding: 6px 16px; font-size: var(--vs-font-size-md); height: 32px; }
.vs-btn--sm { padding: 4px 12px; font-size: var(--vs-font-size-sm); height: 24px; }
.vs-btn--primary { background: var(--vs-color-primary); color: #fff; }
.vs-btn--primary:not(:disabled):hover { background: var(--vs-color-primary-hover); }
.vs-btn--secondary { background: transparent; color: var(--vs-color-primary); border: 1px solid var(--vs-border); }
.vs-btn--secondary:not(:disabled):hover { background: var(--vs-bg-hover); }
.vs-btn--ghost { background: transparent; color: var(--vs-color-secondary); }
.vs-btn--ghost:not(:disabled):hover { background: var(--vs-bg-hover); }
.vs-btn--destructive { background: var(--vs-color-error); color: #fff; }
.vs-btn--destructive:not(:disabled):hover { background: #c5221f; }
.vs-btn__spinner {
  width: 14px; height: 14px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: vs-spin 0.6s linear infinite;
}
@keyframes vs-spin { to { transform: rotate(360deg); } }
</style>
