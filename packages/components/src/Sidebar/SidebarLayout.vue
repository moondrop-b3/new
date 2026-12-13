<template>
  <div class="vs-sidebar-layout">
    <slot />
    <div class="vs-toast-container">
      <TransitionGroup name="vs-toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="['vs-toast', `vs-toast--${toast.type}`]"
        >{{ toast.message }}</div>
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, provide } from 'vue'
import { TOAST_INJECTION_KEY } from '../Toast/useToast.js'

interface ToastItem {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

const toasts = ref<ToastItem[]>([])
let nextId = 0

provide(TOAST_INJECTION_KEY, {
  show(message: string, options: { type?: 'success' | 'error' | 'info'; duration?: number } = {}) {
    const id = nextId++
    toasts.value.push({ id, message, type: options.type ?? 'info' })
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, options.duration ?? 3000)
  },
})
</script>

<style scoped>
.vs-sidebar-layout { display: flex; flex-direction: column; min-height: 100vh; font-family: var(--vs-font-family); background: var(--vs-bg); color: var(--vs-text); position: relative; }
.vs-toast-container { position: fixed; bottom: var(--vs-space-4); left: var(--vs-space-3); right: var(--vs-space-3); display: flex; flex-direction: column; gap: var(--vs-space-2); z-index: 9999; }
.vs-toast { padding: var(--vs-space-2) var(--vs-space-3); border-radius: var(--vs-radius-sm); font-size: var(--vs-font-size-sm); font-weight: 500; box-shadow: 0 2px 8px rgba(0,0,0,0.15); }
.vs-toast--success { background: #34a853; color: #fff; }
.vs-toast--error { background: var(--vs-color-error); color: #fff; }
.vs-toast--info { background: var(--vs-color-primary); color: #fff; }
.vs-toast-enter-active, .vs-toast-leave-active { transition: all 0.2s; }
.vs-toast-enter-from, .vs-toast-leave-to { opacity: 0; transform: translateY(8px); }
</style>
