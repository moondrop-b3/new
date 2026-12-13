declare namespace google {
  namespace script {
    interface Runner {
      withSuccessHandler(fn: (result: unknown) => void): Runner
      withFailureHandler(fn: (error: Error) => void): Runner
      withUserObject(obj: unknown): Runner
      [fnName: string]: ((...args: unknown[]) => void) & Runner
    }
    const run: Runner
  }
}
