import { inject } from 'vue'

export const TOAST_INJECTION_KEY = Symbol('vs-toast')

interface ToastAPI {
  show(message: string, options?: { type?: 'success' | 'error' | 'info'; duration?: number }): void
}

export function useToast(): ToastAPI {
  const toast = inject<ToastAPI>(TOAST_INJECTION_KEY)
  if (!toast) {
    return { show: (msg) => console.warn('[useToast] No SidebarLayout found. Toast:', msg) }
  }
  return toast
}
