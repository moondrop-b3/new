<template>
  <Form @submit="submit" :loading="syncLoading">
    <FormField label="Spreadsheet ID" required>
      <Input v-model="form.spreadsheetId" placeholder="1BxiMVs0XRA..." required />
    </FormField>
    <FormField label="Sheet Name">
      <Input v-model="form.sheet" placeholder="Sheet1 (blank = all sheets)" />
    </FormField>
    <FormField label="Key Column" required>
      <Input v-model="form.keyColumn" placeholder="Column used as upsert key" required />
    </FormField>
    <FormField label="Endpoint URL" required>
      <Input v-model="form.endpoint" placeholder="https://your-server.com" required />
    </FormField>
    <FormField label="API Key">
      <Input v-model="form.apiKey" type="password" />
    </FormField>
    <p v-if="syncError" class="vs-sdb__error">{{ syncError }}</p>
    <p v-if="syncResult" class="vs-sdb__success">{{ syncResult.message }}</p>
    <template #actions>
      <Button type="submit" :loading="syncLoading">Sync</Button>
    </template>
  </Form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Button, Input, Form, FormField } from '@vue-sheets/components'
import { useSheetsDb } from './composables/useSheetsDb.js'

const { syncData, syncLoading, syncError, syncResult } = useSheetsDb()
const form = reactive({ spreadsheetId: '', sheet: '', keyColumn: '', endpoint: '', apiKey: '' })
const submit = () => syncData(form)
</script>

<style scoped>
.vs-sdb__error { color: var(--vs-color-error); font-size: var(--vs-font-size-sm); margin: 0; }
.vs-sdb__success { color: var(--vs-color-success); font-size: var(--vs-font-size-sm); margin: 0; }
</style>
