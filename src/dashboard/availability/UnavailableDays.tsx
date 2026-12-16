import { CloseIcon } from './icons'
import { formatDaySpan, monthShort, parts } from './dates'
import type { UnavailablePeriod } from './types'

interface UnavailableDaysProps {
  periods: UnavailablePeriod[]
  onRemove: (id: string) => void
  onAdd: () => void
}

export function UnavailableDays({ periods, onRemove, onAdd }: UnavailableDaysProps) {
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-[#e2e0e6] p-5">
      <h2 className="text-[15px] leading-5 font-semibold text-[#18171d]">Unavailable days</h2>
      <p className="text-[12px] leading-4 text-[#5f5f69]">
        No one can book you on these days. If your AI agent is on, it still takes brand calls.
      </p>

      {periods.map((period) => (
        <div
          key={period.id}
          className="flex items-center gap-3 rounded-[10px] bg-[#f5f6f9] px-3 py-[10px]"
        >
          <div className="flex min-w-[44px] flex-col items-center">
            <span className="text-[10px] leading-[13px] font-semibold text-[#8a8a96] uppercase">
              {monthShort(parts(period.start).month)}
            </span>
            <span className="text-[15px] leading-5 font-semibold whitespace-nowrap text-[#18171d]">
              {formatDaySpan(period)}
            </span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
            <span className="truncate text-[13px] leading-[17px] font-semibold text-[#18171d]">
              {period.note || 'Unavailable'}
            </span>
            <span className="text-[12px] leading-4 text-[#5f5f69]">Unavailable all day</span>
          </div>
          <button
            type="button"
            aria-label={`Remove ${period.note || 'unavailable days'}`}
            onClick={() => onRemove(period.id)}
            className="flex h-4 w-[11px] items-center justify-center text-[#8a8a96] hover:text-[#18171d]"
          >
            <CloseIcon size={13} />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={onAdd}
        className="rounded-[10px] border border-[#e2e0e6] bg-white px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-[#18171d] hover:bg-[#f5f6f9]"
      >
        Add unavailable days
      </button>
    </section>
  )
}
