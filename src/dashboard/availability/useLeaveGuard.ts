import { useEffect } from 'react'

/**
 * While `active`, intercepts in-app link clicks that would leave the page and
 * hands the destination to `onAttempt` instead. Also warns on tab close.
 */
export function useLeaveGuard(active: boolean, onAttempt: (to: string) => void) {
  useEffect(() => {
    if (!active) return

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest?.('a[href]')
      if (!(anchor instanceof HTMLAnchorElement) || anchor.target === '_blank') return
      const url = new URL(anchor.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname === window.location.pathname) return
      event.preventDefault()
      event.stopPropagation()
      onAttempt(url.pathname + url.search)
    }
    const onBeforeUnload = (event: BeforeUnloadEvent) => event.preventDefault()

    document.addEventListener('click', onClick, true)
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('beforeunload', onBeforeUnload)
    }
  }, [active, onAttempt])
}
