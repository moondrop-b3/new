<template>
  <div class="vs-input-wrap">
    <label v-if="label" :for="inputId" class="vs-input__label">
      {{ label }}<span v-if="required" class="vs-input__required" aria-hidden="true"> *</span>
    </label>
    <div :class="['vs-input__field', { 'vs-input__field--error': !!error }]">
      <slot name="leading" />
      <input
        :id="inputId"
        v-bind="$attrs"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :aria-invalid="!!error"
        :aria-describedby="error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined"
        class="vs-input__native"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur')"
        @focus="$emit('focus')"
      />
      <slot name="trailing" />
    </div>
    <p v-if="error" :id="`${inputId}-error`" class="vs-input__error">{{ error }}</p>
    <p v-else-if="hint" :id="`${inputId}-hint`" class="vs-input__hint">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{
  modelValue?: string | number
  label?: string
  placeholder?: string
  error?: string
  hint?: string
  type?: string
  disabled?: boolean
  required?: boolean
}>(), { type: 'text', disabled: false, required: false })

defineEmits<{
  'update:modelValue': [string]
  blur: []
  focus: []
}>()

const inputId = computed(() => `vs-input-${Math.random().toString(36).slice(2, 8)}`)
</script>

<style scoped>
.vs-input-wrap { display: flex; flex-direction: column; gap: var(--vs-space-1); }
.vs-input__label { font-size: var(--vs-font-size-sm); color: var(--vs-text-secondary); font-family: var(--vs-font-family); }
.vs-input__required { color: var(--vs-color-error); }
.vs-input__field { display: flex; align-items: center; border: 1px solid var(--vs-border); border-radius: var(--vs-radius-sm); background: var(--vs-bg); transition: border-color 0.15s; }
.vs-input__field:focus-within { border-color: var(--vs-color-primary); outline: 2px solid var(--vs-color-primary-light); }
.vs-input__field--error { border-color: var(--vs-color-error); }
.vs-input__native { flex: 1; border: none; background: transparent; padding: 6px 8px; font-size: var(--vs-font-size-md); font-family: var(--vs-font-family); color: var(--vs-text); outline: none; }
.vs-input__native:disabled { color: var(--vs-text-disabled); }
.vs-input__error { margin: 0; font-size: var(--vs-font-size-sm); color: var(--vs-color-error); }
.vs-input__hint { margin: 0; font-size: var(--vs-font-size-sm); color: var(--vs-text-secondary); }
</style>
