<template>
  <div class="vs-form-field">
    <label v-if="label" class="vs-form-field__label">
      {{ label }}<span v-if="required" aria-hidden="true" class="vs-form-field__required"> *</span>
    </label>
    <slot />
    <p v-if="error" class="vs-form-field__error">{{ error }}</p>
    <p v-else-if="hint" class="vs-form-field__hint">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
  required?: boolean
  error?: string
  hint?: string
}>(), { required: false })
</script>

<style scoped>
.vs-form-field { display: flex; flex-direction: column; gap: var(--vs-space-1); }
.vs-form-field__label { font-size: var(--vs-font-size-sm); font-weight: 500; color: var(--vs-text); font-family: var(--vs-font-family); }
.vs-form-field__required { color: var(--vs-color-error); }
.vs-form-field__error { margin: 0; font-size: var(--vs-font-size-sm); color: var(--vs-color-error); }
.vs-form-field__hint { margin: 0; font-size: var(--vs-font-size-sm); color: var(--vs-text-secondary); }
</style>
