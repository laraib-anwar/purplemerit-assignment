import { useRef, useState } from 'react'
import { Icon } from './icons'
import { OptionMenu, type MenuOption } from './OptionMenu'
import type { BookingRulesValue } from './types'
import { useDismiss } from './useDismiss'

interface RuleConfig {
  key: keyof BookingRulesValue
  label: string
  options: MenuOption<number>[]
}

const RULES: RuleConfig[] = [
  {
    key: 'breakMinutes',
    label: 'Break between calls',
    options: [0, 5, 10, 15, 30].map((n) => ({ value: n, label: n ? `${n} min` : 'No break' })),
  },
  {
    key: 'noticeHours',
    label: 'Notice before a booking',
    options: [2, 4, 12, 24, 48].map((n) => ({ value: n, label: `${n} hours` })),
  },
  {
    key: 'horizonDays',
    label: 'Book up to',
    options: [7, 14, 30, 60, 90].map((n) => ({ value: n, label: `${n} days ahead` })),
  },
]

interface BookingRulesProps {
  value: BookingRulesValue
  onChange: <K extends keyof BookingRulesValue>(key: K, next: BookingRulesValue[K]) => void
  onReset: () => void
}

export function BookingRules({ value, onChange, onReset }: BookingRulesProps) {
  return (
    <section className="flex flex-col gap-[14px] rounded-[14px] border border-[#e2e0e6] p-5">
      <h2 className="text-[15px] leading-5 font-semibold text-[#18171d]">Booking rules</h2>
      <p className="text-[12px] leading-4 text-[#5f5f69]">
        Recommended settings — most creators keep these.
      </p>
      {RULES.map((rule) => (
        <div key={rule.key} className="flex items-center gap-[10px]">
          <span className="flex-1 text-[13px] leading-[17px] font-medium text-[#353241]">
            {rule.label}
          </span>
          <RuleSelect
            label={rule.label}
            options={rule.options}
            value={value[rule.key]}
            onChange={(next) => onChange(rule.key, next)}
          />
        </div>
      ))}
      <button
        type="button"
        onClick={onReset}
        className="self-start text-[12px] leading-4 font-semibold text-[#353241] hover:text-[#18171d]"
      >
        Reset to recommended
      </button>
    </section>
  )
}

interface RuleSelectProps {
  label: string
  options: MenuOption<number>[]
  value: number
  onChange: (value: number) => void
}

function RuleSelect({ label, options, value, onChange }: RuleSelectProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(ref, () => open && setOpen(false))

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-[6px] rounded-[8px] bg-[#f5f6f9] px-[10px] py-[7px] text-[13px] leading-[17px] font-medium text-[#18171d]"
      >
        {options.find((option) => option.value === value)?.label}
        <Icon name="caretDown" size={11} className="text-[#5f5f69]" />
      </button>
      {open && (
        <OptionMenu
          className="top-[calc(100%+6px)] right-0 min-w-[150px]"
          options={options}
          value={value}
          onSelect={(next) => {
            onChange(next)
            setOpen(false)
          }}
        />
      )}
    </div>
  )
}
