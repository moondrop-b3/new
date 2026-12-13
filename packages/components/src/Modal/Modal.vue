<template>
  <Teleport to="body" :disabled="true">
    <Transition name="vs-modal">
      <div v-if="modelValue" class="vs-modal-overlay" @click.self="closeOnBackdrop && close()">
        <div :class="['vs-modal', `vs-modal--${size}`]" role="dialog" :aria-label="title">
          <div class="vs-modal__header">
            <slot name="title"><h2 class="vs-modal__title">{{ title }}</h2></slot>
            <button v-if="showClose" class="vs-modal__close" aria-label="Close" @click="close">✕</button>
          </div>
          <div class="vs-modal__body"><slot /></div>
          <div v-if="$slots.footer" class="vs-modal__footer"><slot name="footer" /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  modelValue: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg'
  closeOnBackdrop?: boolean
  showClose?: boolean
}>(), { size: 'md', closeOnBackdrop: true, showClose: true })

const emit = defineEmits<{ 'update:modelValue': [boolean]; close: [] }>()
const close = () => { emit('update:modelValue', false); emit('close') }
</script>

<style scoped>
.vs-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 1000; }
.vs-modal { background: var(--vs-bg); border-radius: var(--vs-radius-md); box-shadow: 0 8px 24px rgba(0,0,0,0.15); display: flex; flex-direction: column; max-height: 90vh; }
.vs-modal--sm { width: 320px; }
.vs-modal--md { width: 480px; }
.vs-modal--lg { width: 640px; }
.vs-modal__header { display: flex; align-items: center; justify-content: space-between; padding: var(--vs-space-4) var(--vs-space-5); border-bottom: 1px solid var(--vs-border); }
.vs-modal__title { margin: 0; font-size: var(--vs-font-size-lg); font-weight: 500; font-family: var(--vs-font-family); color: var(--vs-text); }
.vs-modal__close { background: none; border: none; cursor: pointer; font-size: 16px; color: var(--vs-text-secondary); padding: 4px; border-radius: var(--vs-radius-sm); line-height: 1; }
.vs-modal__close:hover { background: var(--vs-bg-hover); }
.vs-modal__body { padding: var(--vs-space-5); overflow-y: auto; flex: 1; }
.vs-modal__footer { padding: var(--vs-space-3) var(--vs-space-5); border-top: 1px solid var(--vs-border); display: flex; justify-content: flex-end; gap: var(--vs-space-2); }
.vs-modal-enter-active, .vs-modal-leave-active { transition: opacity 0.15s; }
.vs-modal-enter-from, .vs-modal-leave-to { opacity: 0; }
</style>
