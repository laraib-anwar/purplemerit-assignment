import { useEffect, type ReactNode } from 'react'
import { Button } from '../components/Button'
import { topOffsetVar } from '../lib/layout'

interface ModalProps {
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
  children: ReactNode
}

export function Modal({ title, description, confirmLabel, onConfirm, onCancel, children }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-white/[0.17] px-4 pt-6 pb-12 md:pt-(--modal-top)"
      style={topOffsetVar('--modal-top', 160)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex w-full max-w-[440px] flex-col items-center gap-5 rounded-[20px] bg-white p-5 font-inter sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)]"
      >
        <h2 className="text-[22px] leading-[27px] font-bold text-[#353241]">{title}</h2>
        <p className="text-center text-[13px] leading-4 text-[#5f5f69]">{description}</p>
        {children}
        <div className="flex w-full items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-[45px] flex-1 text-[14px] leading-[17px] font-medium text-[#5f5f69]"
          >
            Cancel
          </button>
          <Button weight="medium" onClick={onConfirm} className="max-w-[206px] shrink-0 basis-[57%]">
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
