import { readFileSync } from 'fs'
import { join } from 'path'

const CSS_LINK_RE = /<link[^>]+rel=["']stylesheet["'][^>]+href=["']([^"']+)["'][^>]*\/?>/gi
const MODULE_SCRIPT_RE = /<script[^>]+type=["']module["'][^>]+src=["']([^"']+)["'][^>]*><\/script>/gi
const MODULEPRELOAD_RE = /<link[^>]+rel=["']modulepreload["'][^>]+href=["']([^"']+)["'][^>]*\/?>/gi
const INLINE_SCRIPT_RE = /<script[^>]+type=["']module["'][^>]*>([\s\S]*?)<\/script>/gi

export async function inlineAssets(
  html: string,
  outDir: string,
  maxInlineImageBytes = 50 * 1024,
): Promise<string> {
  let result = html

  result = result.replace(MODULEPRELOAD_RE, '')

  result = result.replace(CSS_LINK_RE, (_match, href) => {
    const filePath = join(outDir, href.replace(/^\//, ''))
    try {
      const css = readFileSync(filePath, 'utf-8')
      return `<style>${css}</style>`
    } catch {
      console.warn(`[vue-sheets] Could not inline CSS: ${href}`)
      return _match
    }
  })

  result = result.replace(MODULE_SCRIPT_RE, (_match, src) => {
    const filePath = join(outDir, src.replace(/^\//, ''))
    try {
      const js = readFileSync(filePath, 'utf-8')
      return `<script>${js}</script>`
    } catch {
      console.warn(`[vue-sheets] Could not inline JS: ${src}`)
      return _match
    }
  })

  result = result.replace(INLINE_SCRIPT_RE, (_match, content) => {
    return `<script>${content}</script>`
  })

  result = inlineImageUrls(result, outDir, maxInlineImageBytes)

  return result
}

function inlineImageUrls(html: string, outDir: string, maxBytes: number): string {
  return html.replace(/url\(["']?(\/[^"')]+)["']?\)/g, (_match, path) => {
    const filePath = join(outDir, path.replace(/^\//, ''))
    try {
      const buf = readFileSync(filePath)
      if (buf.byteLength > maxBytes) {
        console.warn(`[vue-sheets] Image too large to inline (${buf.byteLength} bytes): ${path}`)
        return _match
      }
      const ext = path.split('.').pop()?.toLowerCase() ?? 'png'
      const mime = ext === 'svg' ? 'image/svg+xml' : `image/${ext}`
      return `url("data:${mime};base64,${buf.toString('base64')}")`
    } catch {
      return _match
    }
  })
}
