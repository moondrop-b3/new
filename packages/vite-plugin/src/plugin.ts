import { readFileSync, writeFileSync, rmSync, readdirSync, statSync } from 'fs'
import { join } from 'path'
import type { Plugin, ResolvedConfig } from 'vite'
import { inlineAssets } from './inlineAssets.js'
import { generateGsFile } from './generateGsFile.js'
import type { VueSheetsPluginOptions } from './types.js'

export function vueSheetsPlugin(options: VueSheetsPluginOptions): Plugin {
  let resolvedConfig: ResolvedConfig

  return {
    name: 'vue-sheets',
    apply: 'build',
    enforce: 'post',

    config() {
      return {
        build: {
          rollupOptions: {
            output: {
              inlineDynamicImports: true,
            },
          },
          cssCodeSplit: false,
          assetsInlineLimit: 0,
        },
      }
    },

    configResolved(config) {
      resolvedConfig = config
    },

    async closeBundle() {
      const outDir = resolvedConfig.build.outDir
      const htmlPath = join(outDir, 'index.html')

      let html: string
      try {
        html = readFileSync(htmlPath, 'utf-8')
      } catch {
        console.error('[vue-sheets] Could not read index.html from', outDir)
        return
      }

      const inlined = await inlineAssets(html, outDir, options.maxInlineImageBytes)

      const outFileName = options.outputFileName ?? 'index.html'
      writeFileSync(join(outDir, outFileName), inlined, 'utf-8')

      if (options.generateGsFile !== false) {
        const gs = generateGsFile(options)
        writeFileSync(join(outDir, 'Code.gs'), gs, 'utf-8')
        console.log('[vue-sheets] Generated Code.gs')
      }

      cleanAssets(outDir, outFileName)
      console.log(`[vue-sheets] Built to ${join(outDir, outFileName)} (single file)`)
    },
  }
}

function cleanAssets(outDir: string, keepFile: string): void {
  const assetsDir = join(outDir, 'assets')
  try {
    const files = readdirSync(assetsDir)
    for (const f of files) {
      const fp = join(assetsDir, f)
      if (statSync(fp).isFile()) rmSync(fp)
    }
    rmSync(assetsDir, { recursive: true, force: true })
  } catch {
    // assets dir may not exist
  }
}
