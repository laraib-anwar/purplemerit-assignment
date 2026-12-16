import { useSearchParams } from 'react-router-dom'

/**
 * Reads the `?state=` query param that lets every design state be opened
 * directly by URL (e.g. `/login?state=error`).
 */
export function useFrameState(): string | null {
  const [params] = useSearchParams()
  return params.get('state')
}
