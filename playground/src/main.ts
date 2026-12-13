import { createApp } from 'vue'
import { installGoogleScriptMock } from '@vue-sheets/core/mock'
import App from './App.vue'

if (import.meta.env.DEV) {
  installGoogleScriptMock({
    getSheetData: async () => [
      ['Name', 'Email', 'Role', 'Active'],
      ['Alice', 'alice@example.com', 'Admin', 'true'],
      ['Bob', 'bob@example.com', 'Editor', 'true'],
      ['Carol', 'carol@example.com', 'Viewer', 'false'],
    ],
    getActiveCell: async () => ({ row: 1, col: 1, value: 'Alice', a1: 'A1' }),
    getCurrentUser: async () => ({ email: 'dev@example.com', name: 'Developer' }),
    sheetsDbImport: async () => ({ success: true, message: 'Imported 3 rows', rowsAffected: 3 }),
    sheetsDbSync: async () => ({ success: true, message: 'Synced 3 rows', rowsAffected: 3 }),
    sheetsDbList: async () => [
      { name: 'Users', rowCount: 100, colCount: 4 },
      { name: 'Products', rowCount: 50, colCount: 6 },
    ],
  })
}

createApp(App).mount('#app')
