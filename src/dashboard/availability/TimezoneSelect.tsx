import { useRef, useState } from 'react'
import { Icon } from './icons'
import { TIMEZONES } from './mockData'
import { OptionMenu } from './OptionMenu'
import { useDismiss } from './useDismiss'

const OPTIONS = TIMEZONES.map((zone) => ({ value: zone, label: zone }))

export function TimezoneSelect({ value, onChange }: { value: string; onChange: (zone: string) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, () => open && setOpen(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Timezone"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-[10px] text-[13px] leading-[17px] font-medium whitespace-nowrap text-[#353241]"
      >
        <Icon name="globe" className="text-[#5f5f69]" />
        {value}
        <Icon name="caretDown" className="text-[#5f5f69]" />
      </button>
      {open && (
        <OptionMenu
          className="top-[calc(100%+6px)] right-0 min-w-full"
          options={OPTIONS}
          value={value}
          onSelect={(zone) => {
            onChange(zone)
            setOpen(false)
          }}
        />
      )}
    </div>
  )
}
