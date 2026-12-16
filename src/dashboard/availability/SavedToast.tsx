import { Icon } from './icons'

export function SavedToast() {
  return (
    <div
      role="status"
      className="fixed bottom-8 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-[12px] bg-[#2e9260] px-4 py-3 text-white shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
    >
      <Icon name="check" size={16} />
      <p className="text-[13px] leading-[17px] font-medium whitespace-nowrap">
        Availability saved · Your booked calls stay as they are
      </p>
    </div>
  )
}
