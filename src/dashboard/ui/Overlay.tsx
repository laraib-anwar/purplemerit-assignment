import { useEffect, type ReactNode } from 'react'

type OverlayProps = {
  onClose: () => void
  /** Scrim opacity over #18171d. */
  dim?: number
  align?: 'center' | 'right'
  children: ReactNode
}

/** Full-screen scrim that closes on outside click or Escape. */
export function Overlay({ onClose, dim = 0.45, align = 'center', children }: OverlayProps) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className={`fixed inset-0 z-40 flex ${
        align === 'center' ? 'items-center justify-center p-4' : 'justify-end'
      }`}
      style={{ backgroundColor: `rgba(24, 23, 29, ${dim})` }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </div>
  )
}
