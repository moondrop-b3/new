<template>
  <div class="vs-select-wrap">
    <label v-if="label" :for="selectId" class="vs-select__label">{{ label }}</label>
    <select
      :id="selectId"
      :class="['vs-select__native', { 'vs-select__native--error': !!error }]"
      :value="modelValue ?? ''"
      :disabled="disabled"
      :aria-invalid="!!error"
      v-bind="$attrs"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option
        v-for="opt in options"
        :key="String(opt.value)"
        :value="opt.value"
        :disabled="opt.disabled"
      >{{ opt.label }}</option>
    </select>
    <p v-if="error" class="vs-select__error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{
  modelValue?: string | number | null
  options: Array<{ label: string; value: string | number; disabled?: boolean }>
  label?: string
  error?: string
  placeholder?: string
  disabled?: boolean
}>(), { disabled: false })

defineEmits<{ 'update:modelValue': [string | number] }>()

const selectId = computed(() => `vs-select-${Math.random().toString(36).slice(2, 8)}`)
</script>

<style scoped>
.vs-select-wrap { display: flex; flex-direction: column; gap: var(--vs-space-1); }
.vs-select__label { font-size: var(--vs-font-size-sm); color: var(--vs-text-secondary); font-family: var(--vs-font-family); }
.vs-select__native { border: 1px solid var(--vs-border); border-radius: var(--vs-radius-sm); background: var(--vs-bg); padding: 6px 8px; font-size: var(--vs-font-size-md); font-family: var(--vs-font-family); color: var(--vs-text); outline: none; width: 100%; }
.vs-select__native:focus { border-color: var(--vs-color-primary); }
.vs-select__native--error { border-color: var(--vs-color-error); }
.vs-select__error { margin: 0; font-size: var(--vs-font-size-sm); color: var(--vs-color-error); }
</style>
