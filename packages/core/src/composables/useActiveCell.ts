import { ref, onMounted, onUnmounted } from 'vue'

interface ActiveCell {
  row: number
  col: number
  value: unknown
  a1: string
}

interface UseActiveCellOptions {
  interval?: number
  fn?: string
}

export function useActiveCell(options: UseActiveCellOptions = {}) {
  const { interval = 1000, fn = 'getActiveCell' } = options
  const cell = ref<ActiveCell | null>(null)
  let timer: ReturnType<typeof setInterval> | null = null

  const refresh = () => {
    ;(google.script.run as google.script.Runner)
      .withSuccessHandler((result: unknown) => {
        cell.value = result as ActiveCell
      })
      .withFailureHandler(() => {})
      [fn]()
  }

  onMounted(() => {
    refresh()
    timer = setInterval(refresh, interval)
  })

  onUnmounted(() => {
    if (timer !== null) clearInterval(timer)
  })

  return { cell, refresh }
}
