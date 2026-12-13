<template>
  <SidebarLayout>
    <SidebarHeader title="vue-sheets" subtitle="Demo sidebar" />
    <SidebarContent>
      <div class="demo-tabs">
        <button
          v-for="tab in tabs"
          :key="tab"
          :class="['demo-tab', { 'demo-tab--active': activeTab === tab }]"
          @click="activeTab = tab"
        >{{ tab }}</button>
      </div>

      <div v-if="activeTab === 'Components'" class="demo-section">
        <h3>Buttons</h3>
        <div class="demo-row">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete</Button>
          <Button :loading="true">Loading</Button>
        </div>

        <h3>Badges</h3>
        <div class="demo-row">
          <Badge>Default</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="error">Error</Badge>
          <Badge variant="info">Info</Badge>
        </div>

        <h3>Inputs</h3>
        <Input v-model="inputVal" label="Name" placeholder="Enter name..." />
        <Select
          v-model="selectVal"
          label="Role"
          :options="[
            { label: 'Admin', value: 'admin' },
            { label: 'Editor', value: 'editor' },
            { label: 'Viewer', value: 'viewer' },
          ]"
        />

        <h3>Table</h3>
        <Table :columns="tableCols" :rows="tableRows" />
      </div>

      <div v-else-if="activeTab === 'Sheet Data'" class="demo-section">
        <Button :loading="loading" @click="refresh">Load Sheet Data</Button>
        <p v-if="error" style="color: var(--vs-color-error)">{{ error }}</p>
        <Table
          v-if="rows.length"
          :columns="headers.map(h => ({ key: h, label: h }))"
          :rows="rows.map(r => Object.fromEntries(headers.map((h, i) => [h, r[i]])))"
        />
      </div>

      <div v-else-if="activeTab === 'Sheets DB'" class="demo-section">
        <SheetsDbPanel />
      </div>
    </SidebarContent>
  </SidebarLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  SidebarLayout, SidebarHeader, SidebarContent,
  Button, Badge, Input, Select, Table,
} from '@vue-sheets/components'
import { useSheetData } from '@vue-sheets/core'
import { SheetsDbPanel } from '@vue-sheets/sheets-db-ui'

const tabs = ['Components', 'Sheet Data', 'Sheets DB'] as const
const activeTab = ref<(typeof tabs)[number]>('Components')
const inputVal = ref('')
const selectVal = ref<string | number>('')

const tableCols = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
]
const tableRows = [
  { name: 'Alice', email: 'alice@example.com', role: 'Admin' },
  { name: 'Bob', email: 'bob@example.com', role: 'Editor' },
]

const { headers, rows, loading, error, refresh } = useSheetData('A1:Z100')
</script>

<style>
@import '@vue-sheets/components/src/theme/tokens.css';

* { box-sizing: border-box; }
body { margin: 0; font-family: var(--vs-font-family); }

.demo-tabs { display: flex; border-bottom: 1px solid var(--vs-border); margin-bottom: var(--vs-space-4); }
.demo-tab { flex: 1; padding: var(--vs-space-2); background: none; border: none; border-bottom: 2px solid transparent; font-size: var(--vs-font-size-sm); font-weight: 500; color: var(--vs-text-secondary); cursor: pointer; }
.demo-tab--active { color: var(--vs-color-primary); border-bottom-color: var(--vs-color-primary); }
.demo-section { display: flex; flex-direction: column; gap: var(--vs-space-3); }
.demo-section h3 { margin: 0; font-size: var(--vs-font-size-sm); font-weight: 600; color: var(--vs-text-secondary); }
.demo-row { display: flex; flex-wrap: wrap; gap: var(--vs-space-2); align-items: center; }
</style>
