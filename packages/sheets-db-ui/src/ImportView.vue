<template>
  <Form @submit="submit" :loading="importLoading">
    <FormField label="Spreadsheet ID" required>
      <Input v-model="form.spreadsheetId" placeholder="1BxiMVs0XRA..." required />
    </FormField>
    <FormField label="Sheet Name">
      <Input v-model="form.sheet" placeholder="Sheet1 (blank = all sheets)" />
    </FormField>
    <FormField label="Key Column">
      <Input v-model="form.keyColumn" placeholder="Column used as primary key" />
    </FormField>
    <FormField label="Endpoint URL" required>
      <Input v-model="form.endpoint" placeholder="https://your-server.com" required />
    </FormField>
    <FormField label="API Key">
      <Input v-model="form.apiKey" type="password" />
    </FormField>
    <div class="vs-import__options">
      <label class="vs-import__checkbox">
        <input type="checkbox" v-model="form.recreate" /> Recreate table if exists
      </label>
      <label class="vs-import__checkbox">
        <input type="checkbox" v-model="form.rowNumber" /> Use row number as key
      </label>
    </div>
    <p v-if="importError" class="vs-sdb__error">{{ importError }}</p>
    <p v-if="importResult" class="vs-sdb__success">{{ importResult.message }}</p>
    <template #actions>
      <Button type="submit" :loading="importLoading">Import</Button>
    </template>
  </Form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Button, Input, Form, FormField } from '@vue-sheets/components'
import { useSheetsDb } from './composables/useSheetsDb.js'

const { importData, importLoading, importError, importResult } = useSheetsDb()
const form = reactive({ spreadsheetId: '', sheet: '', keyColumn: '', endpoint: '', apiKey: '', recreate: false, rowNumber: false })
const submit = () => importData(form)
</script>

<style scoped>
.vs-import__options { display: flex; flex-direction: column; gap: var(--vs-space-1); }
.vs-import__checkbox { display: flex; align-items: center; gap: var(--vs-space-2); font-size: var(--vs-font-size-sm); cursor: pointer; }
.vs-sdb__error { color: var(--vs-color-error); font-size: var(--vs-font-size-sm); margin: 0; }
.vs-sdb__success { color: var(--vs-color-success); font-size: var(--vs-font-size-sm); margin: 0; }
</style>
