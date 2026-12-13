<template>
  <div class="vs-table-wrap">
    <div v-if="loading" class="vs-table__loading">
      <slot name="loading"><span class="vs-table__spinner" /></slot>
    </div>
    <table v-else class="vs-table">
      <thead :class="{ 'vs-table__head--sticky': stickyHeader }">
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :style="col.width ? { width: col.width } : {}"
            :class="['vs-table__th', `vs-table__th--${col.align ?? 'left'}`, { 'vs-table__th--sortable': col.sortable }]"
            @click="col.sortable ? emitSort(col.key) : undefined"
          >
            {{ col.label }}
            <span v-if="col.sortable && sortBy === col.key" class="vs-table__sort-icon">
              {{ sortDir === 'asc' ? '↑' : '↓' }}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="rows.length === 0">
          <td :colspan="columns.length" class="vs-table__empty">
            <slot name="empty">{{ emptyText }}</slot>
          </td>
        </tr>
        <tr v-for="(row, index) in rows" :key="index" class="vs-table__row">
          <td
            v-for="col in columns"
            :key="col.key"
            :class="['vs-table__td', `vs-table__td--${col.align ?? 'left'}`]"
          >
            <slot :name="`cell(${col.key})`" :row="row" :value="row[col.key]" :index="index">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Column {
  key: string
  label: string
  width?: string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
}

withDefaults(defineProps<{
  columns: Column[]
  rows: Record<string, unknown>[]
  loading?: boolean
  emptyText?: string
  stickyHeader?: boolean
  sortBy?: string
  sortDir?: 'asc' | 'desc'
}>(), { loading: false, emptyText: 'No data', stickyHeader: true, sortDir: 'asc' })

const emit = defineEmits<{ sort: [{ key: string; dir: 'asc' | 'desc' }] }>()

function emitSort(key: string) {
  emit('sort', { key, dir: 'asc' })
}
</script>

<style scoped>
.vs-table-wrap { overflow-x: auto; border: 1px solid var(--vs-border); border-radius: var(--vs-radius-sm); }
.vs-table { width: 100%; border-collapse: collapse; font-family: var(--vs-font-family); font-size: var(--vs-font-size-sm); }
.vs-table__head--sticky thead { position: sticky; top: 0; z-index: 1; }
.vs-table__th { padding: var(--vs-space-2) var(--vs-space-3); background: var(--vs-bg-subtle); color: var(--vs-text-secondary); font-weight: 500; border-bottom: 1px solid var(--vs-border); text-align: left; white-space: nowrap; }
.vs-table__th--center { text-align: center; }
.vs-table__th--right { text-align: right; }
.vs-table__th--sortable { cursor: pointer; user-select: none; }
.vs-table__th--sortable:hover { background: var(--vs-bg-hover); }
.vs-table__td { padding: var(--vs-space-2) var(--vs-space-3); border-bottom: 1px solid var(--vs-border); color: var(--vs-text); }
.vs-table__td--center { text-align: center; }
.vs-table__td--right { text-align: right; }
.vs-table__row:last-child .vs-table__td { border-bottom: none; }
.vs-table__row:hover { background: var(--vs-bg-subtle); }
.vs-table__empty { padding: var(--vs-space-6); text-align: center; color: var(--vs-text-secondary); }
.vs-table__loading { display: flex; justify-content: center; padding: var(--vs-space-6); }
.vs-table__spinner { width: 24px; height: 24px; border: 3px solid var(--vs-border); border-top-color: var(--vs-color-primary); border-radius: 50%; animation: vs-spin 0.6s linear infinite; }
@keyframes vs-spin { to { transform: rotate(360deg); } }
</style>
