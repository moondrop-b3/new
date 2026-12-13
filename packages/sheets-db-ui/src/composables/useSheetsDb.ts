import { useGoogleScript } from '@vue-sheets/core'

export interface ImportConfig {
  endpoint: string
  apiKey: string
  spreadsheetId: string
  sheet?: string
  keyColumn?: string
  rowNumber?: boolean
  recreate?: boolean
}

export interface SyncConfig extends ImportConfig {
  keyColumn: string
}

export interface SheetInfo {
  name: string
  rowCount: number
  colCount: number
}

export interface SheetsDbResult {
  success: boolean
  message: string
  rowsAffected?: number
}

export function useSheetsDb() {
  const importOp = useGoogleScript<SheetsDbResult>('sheetsDbImport')
  const syncOp = useGoogleScript<SheetsDbResult>('sheetsDbSync')
  const listOp = useGoogleScript<SheetInfo[]>('sheetsDbList')

  return {
    importData: importOp.execute,
    importLoading: importOp.loading,
    importError: importOp.error,
    importResult: importOp.data,

    syncData: syncOp.execute,
    syncLoading: syncOp.loading,
    syncError: syncOp.error,
    syncResult: syncOp.data,

    listSheets: listOp.execute,
    listLoading: listOp.loading,
    listError: listOp.error,
    sheets: listOp.data,
  }
}
