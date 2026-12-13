<template>
  <div class="vs-sdb-list">
    <div class="vs-sdb-list__actions">
      <Input v-model="spreadsheetId" label="Spreadsheet ID" placeholder="1BxiMVs0XRA..." />
      <Button :loading="listLoading" @click="load">Load Sheets</Button>
    </div>
    <p v-if="listError" class="vs-sdb__error">{{ listError }}</p>
    <Table
      v-if="sheets"
      :columns="[
        { key: 'name', label: 'Sheet Name' },
        { key: 'rowCount', label: 'Rows', align: 'right' },
        { key: 'colCount', label: 'Columns', align: 'right' },
      ]"
      :rows="(sheets as any[])"
      :loading="listLoading"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Input, Table } from '@vue-sheets/components'
import { useSheetsDb } from './composables/useSheetsDb.js'

const spreadsheetId = ref('')
const { listSheets, listLoading, listError, sheets } = useSheetsDb()
const load = () => listSheets(spreadsheetId.value)
</script>

<style scoped>
.vs-sdb-list { display: flex; flex-direction: column; gap: var(--vs-space-3); }
.vs-sdb-list__actions { display: flex; flex-direction: column; gap: var(--vs-space-2); }
.vs-sdb__error { color: var(--vs-color-error); font-size: var(--vs-font-size-sm); margin: 0; }
</style>
