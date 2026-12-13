import { useGoogleScript } from './useGoogleScript.js'

interface UseRangeOptions {
  getFn?: string
  setFn?: string
}

export function useRange(rangeA1: string, options: UseRangeOptions = {}) {
  const { getFn = 'getRange', setFn = 'setRange' } = options
  const { data: value, error, loading, execute: get } = useGoogleScript<unknown>(getFn)
  const { execute: setExec, loading: setLoading, error: setError } = useGoogleScript<void>(setFn)

  const refresh = () => get(rangeA1)
  const set = (newValue: unknown) => setExec(rangeA1, newValue)

  return { value, error, loading, refresh, set, setLoading, setError }
}
