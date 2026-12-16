import { useRef } from 'react'
import { Icon } from './icons'
import { OptionMenu, type MenuOption } from './OptionMenu'
import { formatTime } from './time'
import { useDismiss } from './useDismiss'

interface TimeSelectProps {
  label: string
  value: number
  options: MenuOption<number>[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onChange: (value: number) => void
}

export function TimeSelect({ label, value, options, open, onOpenChange, onChange }: TimeSelectProps) {
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, () => open && onOpenChange(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => onOpenChange(!open)}
        className={`flex min-w-[92px] items-center justify-between gap-[6px] rounded-[8px] bg-white px-[10px] py-[7px] text-[13px] leading-[17px] font-medium text-[#18171d] ${
          open ? 'border-[1.5px] border-[#18171d]' : 'my-[0.5px] border border-[#e6e3de]'
        }`}
      >
        {formatTime(value)}
        <Icon name="caretDown" size={11} className="shrink-0 text-[#5f5f69]" />
      </button>
      {open && (
        <OptionMenu
          scrollable
          className="top-[79px] left-0 w-[190px]"
          options={options}
          value={value}
          onSelect={(next) => {
            onChange(next)
            onOpenChange(false)
          }}
          footnote="Times already in your hours are greyed out."
        />
      )}
    </div>
  )
}
