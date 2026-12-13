<template>
  <form class="vs-form" @submit.prevent="handleSubmit">
    <slot />
    <div v-if="$slots.actions" class="vs-form__actions">
      <slot name="actions" />
    </div>
  </form>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ loading?: boolean }>(), { loading: false })
const emit = defineEmits<{ submit: [Event] }>()
const handleSubmit = (e: Event) => emit('submit', e)
</script>

<style scoped>
.vs-form { display: flex; flex-direction: column; gap: var(--vs-space-4); }
.vs-form__actions { display: flex; gap: var(--vs-space-2); justify-content: flex-end; padding-top: var(--vs-space-2); }
</style>
