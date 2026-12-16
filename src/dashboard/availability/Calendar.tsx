import { Icon } from './icons'
import { monthGrid, monthTitle, parts, type MonthRef } from './dates'
import type { DateRange } from './types'

const WEEKDAY_LABELS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

type DayTone = 'past' | 'blocked' | 'start' | 'end' | 'single' | 'between' | 'open'

interface CalendarProps {
  month: MonthRef
  onMonthChange: (delta: number) => void
  /** Selected range; `end` equals `start` while only one day is picked. */
  selection: DateRange | null
  /** Earliest selectable day. */
  minDate: string
  isBlocked: (iso: string) => boolean
  onPick: (iso: string) => void
  footnote?: string
}

const TONE_CLASS: Record<DayTone, string> = {
  past: 'text-[#bebdc4]',
  blocked: 'text-[#8a8a96]',
  open: 'rounded-[8px] text-[#18171d] hover:bg-[#f3f2f0]',
  between: 'bg-[#e2e0e6] font-semibold text-[#18171d]',
  start: 'rounded-l-[8px] bg-[#18171d] font-semibold text-white',
  end: 'rounded-r-[8px] bg-[#18171d] font-semibold text-white',
  single: 'rounded-[8px] bg-[#18171d] font-semibold text-white',
}

export function Calendar({
  month,
  onMonthChange,
  selection,
  minDate,
  isBlocked,
  onPick,
  footnote,
}: CalendarProps) {
  const toneOf = (iso: string): DayTone => {
    if (iso < minDate) return 'past'
    if (isBlocked(iso)) return 'blocked'
    if (!selection || iso < selection.start || iso > selection.end) return 'open'
    if (selection.start === selection.end) return 'single'
    if (iso === selection.start) return 'start'
    if (iso === selection.end) return 'end'
    return 'between'
  }

  return (
    <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#e6e3de] p-4">
      <div className="flex items-center text-[#5f5f69]">
        <button type="button" aria-label="Previous month" onClick={() => onMonthChange(-1)}>
          <Icon name="caretLeft" />
        </button>
        <span className="flex-1 text-center text-[14px] leading-[18px] font-semibold text-[#18171d]">
          {monthTitle(month)}
        </span>
        <button type="button" aria-label="Next month" onClick={() => onMonthChange(1)}>
          <Icon name="caretRight" />
        </button>
      </div>

      <div className="grid grid-cols-7">
        {WEEKDAY_LABELS.map((label) => (
          <span
            key={label}
            className="flex h-6 items-center justify-center text-[11px] leading-[14px] font-medium text-[#8a8a96]"
          >
            {label}
          </span>
        ))}
      </div>

      {monthGrid(month).map((week, index) => (
        <div key={index} className="grid grid-cols-7">
          {week.map((iso, column) => {
            if (!iso) return <span key={column} className="h-9" />
            const tone = toneOf(iso)
            return (
              <button
                key={iso}
                type="button"
                disabled={tone === 'past' || tone === 'blocked'}
                aria-pressed={tone !== 'past' && tone !== 'blocked' && tone !== 'open'}
                onClick={() => onPick(iso)}
                className={`flex h-9 items-center justify-center text-[13px] leading-[17px] ${TONE_CLASS[tone]}`}
              >
                {parts(iso).day}
              </button>
            )
          })}
        </div>
      ))}

      {footnote && <p className="text-[11px] leading-[14px] text-[#8a8a96]">{footnote}</p>}
    </div>
  )
}
