import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es', 'cjs'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['vue', '@vue-sheets/core'],
      output: {
        globals: {
          vue: 'Vue',
          '@vue-sheets/core': 'VueSheetsCore',
        },
      },
    },
    cssCodeSplit: false,
  },
})
