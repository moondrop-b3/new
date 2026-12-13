type MockHandlers = Record<string, (...args: unknown[]) => Promise<unknown> | unknown>

export function installGoogleScriptMock(handlers: MockHandlers = {}): void {
  const defaultHandlers: MockHandlers = {
    getSheetData: async () => [['Name', 'Value'], ['Row 1', 'Data 1']],
    getActiveCell: async () => ({ row: 1, col: 1, value: '', a1: 'A1' }),
    getCurrentUser: async () => ({ email: 'dev@example.com', name: 'Developer' }),
    getRange: async () => null,
    setRange: async () => undefined,
  }

  const merged = { ...defaultHandlers, ...handlers }

  let successHandler: ((result: unknown) => void) | null = null
  let failureHandler: ((err: Error) => void) | null = null

  const runner = new Proxy({} as google.script.Runner, {
    get(_, prop: string) {
      if (prop === 'withSuccessHandler') {
        return (fn: (result: unknown) => void) => {
          successHandler = fn
          return runner
        }
      }
      if (prop === 'withFailureHandler') {
        return (fn: (err: Error) => void) => {
          failureHandler = fn
          return runner
        }
      }
      if (prop === 'withUserObject') {
        return () => runner
      }
      return (...args: unknown[]) => {
        const sh = successHandler
        const fh = failureHandler
        successHandler = null
        failureHandler = null

        const handler = merged[prop]
        if (handler) {
          Promise.resolve(handler(...args))
            .then(result => sh?.(result))
            .catch(err => fh?.(err instanceof Error ? err : new Error(String(err))))
        } else {
          fh?.(new Error(`Mock: no handler for '${prop}'`))
        }
      }
    },
  })

  ;(globalThis as unknown as { google: { script: { run: google.script.Runner } } }).google = {
    script: { run: runner },
  }
}
