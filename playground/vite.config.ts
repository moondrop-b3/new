import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { vueSheetsPlugin } from '@vue-sheets/vite-plugin'

export default defineConfig({
  plugins: [
    vue(),
    vueSheetsPlugin({
      mode: 'sidebar',
      sidebarTitle: 'vue-sheets demo',
      serverFunctions: ['getSheetData', 'getActiveCell', 'getCurrentUser'],
      generateGsFile: true,
    }),
  ],
})
