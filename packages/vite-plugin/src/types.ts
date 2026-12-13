export interface VueSheetsPluginOptions {
  mode: 'sidebar' | 'dialog' | 'webapp'
  sidebarTitle?: string
  serverFunctions?: string[]
  generateGsFile?: boolean
  outputFileName?: string
  dialogWidth?: number
  dialogHeight?: number
  maxInlineImageBytes?: number
  claspId?: string
}
