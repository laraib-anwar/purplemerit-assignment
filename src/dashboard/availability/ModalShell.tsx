import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface ModalShellProps {
  onClose: () => void
  /** `top` pins the dialog 60px from the top; `center` centres it vertically. */
  align?: 'center' | 'top'
  labelledBy: string
  className: string
  children: ReactNode
}

export function ModalShell({
  onClose,
  align = 'center',
  labelledBy,
  className,
  children,
}: ModalShellProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-[#18171d]/45 font-geist">
      <div
        className={`flex min-h-full justify-center px-4 ${
          align === 'center' ? 'items-center py-6' : 'items-start py-[60px]'
        }`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          className={`max-w-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] ${className}`}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}
