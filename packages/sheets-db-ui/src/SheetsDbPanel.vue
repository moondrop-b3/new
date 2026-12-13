<template>
  <SidebarLayout>
    <SidebarHeader title="Sheets DB" subtitle="Import & sync sheets to PostgreSQL" />
    <SidebarContent>
      <div class="vs-sdb-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="['vs-sdb-tab', { 'vs-sdb-tab--active': activeTab === tab.id }]"
          @click="activeTab = tab.id"
        >{{ tab.label }}</button>
      </div>
      <div class="vs-sdb-panel">
        <ImportView v-if="activeTab === 'import'" />
        <SyncView v-else-if="activeTab === 'sync'" />
        <ListSheetsView v-else-if="activeTab === 'list'" />
      </div>
    </SidebarContent>
  </SidebarLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { SidebarLayout, SidebarHeader, SidebarContent } from '@vue-sheets/components'
import ImportView from './ImportView.vue'
import SyncView from './SyncView.vue'
import ListSheetsView from './ListSheetsView.vue'

const tabs = [
  { id: 'import', label: 'Import' },
  { id: 'sync', label: 'Sync' },
  { id: 'list', label: 'List' },
] as const

type TabId = (typeof tabs)[number]['id']
const activeTab = ref<TabId>('import')
</script>

<style scoped>
.vs-sdb-tabs { display: flex; border-bottom: 1px solid var(--vs-border); margin-bottom: var(--vs-space-4); }
.vs-sdb-tab { flex: 1; padding: var(--vs-space-2); background: none; border: none; border-bottom: 2px solid transparent; font-family: var(--vs-font-family); font-size: var(--vs-font-size-sm); font-weight: 500; color: var(--vs-text-secondary); cursor: pointer; transition: color 0.15s, border-color 0.15s; }
.vs-sdb-tab--active { color: var(--vs-color-primary); border-bottom-color: var(--vs-color-primary); }
.vs-sdb-tab:hover:not(.vs-sdb-tab--active) { color: var(--vs-text); }
.vs-sdb-panel { padding-top: var(--vs-space-2); }
</style>
