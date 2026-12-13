import { computed, onMounted } from 'vue'
import { useGoogleScript } from './useGoogleScript.js'

interface UseSheetDataOptions {
  fn?: string
  immediate?: boolean
}

export function useSheetData(range: string, options: UseSheetDataOptions = {}) {
  const { fn = 'getSheetData', immediate = true } = options
  const { data, error, loading, execute } = useGoogleScript<string[][]>(fn)

  const headers = computed(() => data.value?.[0] ?? [])
  const rows = computed(() => data.value?.slice(1) ?? [])

  const refresh = () => execute(range)

  if (immediate) onMounted(refresh)

  return { headers, rows, loading, error, refresh }
}
