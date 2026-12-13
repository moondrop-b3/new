import { onMounted } from 'vue'
import { useGoogleScript } from './useGoogleScript.js'

interface CurrentUser {
  email: string
  name?: string
}

export function useCurrentUser(fn = 'getCurrentUser') {
  const { data: user, error, loading, execute } = useGoogleScript<CurrentUser>(fn)
  onMounted(() => execute())
  return { user, error, loading }
}
