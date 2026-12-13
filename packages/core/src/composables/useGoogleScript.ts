import { ref, shallowRef } from 'vue'
import type { Ref, ShallowRef } from 'vue'

export interface UseGoogleScriptReturn<T> {
  data: ShallowRef<T | null>
  error: Ref<string | null>
  loading: Ref<boolean>
  execute: (...args: unknown[]) => Promise<T>
}

export function useGoogleScript<T = unknown>(
  fnName: string,
): UseGoogleScriptReturn<T> {
  const data = shallowRef<T | null>(null)
  const error = ref<string | null>(null)
  const loading = ref(false)

  const execute = (...args: unknown[]): Promise<T> => {
    loading.value = true
    error.value = null

    return new Promise<T>((resolve, reject) => {
      const runner = (google.script.run as google.script.Runner)
        .withSuccessHandler((result: unknown) => {
          data.value = result as T
          loading.value = false
          resolve(result as T)
        })
        .withFailureHandler((err: Error) => {
          error.value = err.message ?? String(err)
          loading.value = false
          reject(err)
        })

      ;(runner as Record<string, (...a: unknown[]) => void>)[fnName](...args)
    })
  }

  return { data, error, loading, execute }
}
