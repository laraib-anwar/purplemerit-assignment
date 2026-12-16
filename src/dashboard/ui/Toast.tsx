import { useEffect } from 'react'
import { Icon } from './Icon'

type ToastProps = {
  message: string
  actionLabel?: string
  onAction?: () => void
  onDismiss: () => void
  /** Auto-dismiss delay in ms; pass 0 to keep the toast on screen. */
  duration?: number
}

export function Toast({ message, actionLabel, onAction, onDismiss, duration = 6000 }: ToastProps) {
  useEffect(() => {
    if (!duration) return
    const timer = window.setTimeout(onDismiss, duration)
    return () => window.clearTimeout(timer)
  }, [duration, onDismiss, message])

  return (
    <div
      role="status"
      className="fixed bottom-8 left-1/2 z-50 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-[#1a9e58] px-4 py-3 font-geist text-[13px] leading-[17px] text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
    >
      <Icon name="check" className="text-white" />
      <span className="font-medium sm:whitespace-nowrap">{message}</span>
      {actionLabel && (
        <button type="button" onClick={onAction} className="font-bold underline">
          {actionLabel}
        </button>
      )}
    </div>
  )
}
