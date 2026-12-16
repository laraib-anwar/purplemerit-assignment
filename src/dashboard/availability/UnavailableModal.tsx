import { useState } from 'react'
import { Calendar } from './Calendar'
import { CloseIcon, Icon } from './icons'
import {
  dayCount,
  formatDay,
  formatRangeShort,
  inRange,
  monthOf,
  rangesOverlap,
  shiftMonth,
  toIso,
} from './dates'
import { BOOKED_CALLS, TODAY, type BookedCall } from './mockData'
import { ModalShell } from './ModalShell'
import type { DateRange, UnavailableDraft, UnavailablePeriod } from './types'

interface UnavailableModalProps {
  draft: UnavailableDraft
  existing: UnavailablePeriod[]
  onCancel: () => void
  onAdd: (period: UnavailablePeriod) => void
}

const TITLE_ID = 'unavailable-days-title'

export function UnavailableModal({ draft, existing, onCancel, onAdd }: UnavailableModalProps) {
  const [start, setStart] = useState(draft.start)
  const [end, setEnd] = useState(draft.end)
  const [note, setNote] = useState(draft.note)
  const [month, setMonth] = useState(() => monthOf(draft.start ?? TODAY))

  const selection: DateRange | null = start ? { start, end: end ?? start } : null
  const isBlocked = (iso: string) => existing.some((period) => inRange(iso, period))

  const pick = (iso: string) => {
    const extendsRange = start !== null && end === null && iso >= start
    const crossesBlocked =
      extendsRange && existing.some((period) => rangesOverlap(period, { start, end: iso }))
    if (extendsRange && !crossesBlocked) {
      setEnd(iso)
    } else {
      setStart(iso)
      setEnd(null)
    }
  }

  const visibleMonth: DateRange = {
    start: toIso(month.year, month.month, 1),
    end: toIso(month.year, month.month, 31),
  }
  const footnote = existing
    .filter((period) => rangesOverlap(period, visibleMonth))
    .map((period) => {
      const reason = period.note ? ` (${period.note})` : ''
      return `${formatRangeShort(period)} is already unavailable${reason}`
    })
    .join(' · ')

  const affected = selection ? BOOKED_CALLS.filter((call) => inRange(call.date, selection)) : []

  const submit = () => {
    if (!selection) return
    onAdd({ id: `off-${selection.start}-${selection.end}`, ...selection, note: note.trim() })
  }

  return (
    <ModalShell
      onClose={onCancel}
      align="top"
      labelledBy={TITLE_ID}
      className="flex w-[560px] flex-col gap-[18px] rounded-[18px] p-7"
    >
      <header className="flex items-start gap-3">
        <div className="flex flex-1 flex-col gap-1">
          <h2 id={TITLE_ID} className="text-[20px] leading-[26px] font-semibold text-[#18171d]">
            Add unavailable days
          </h2>
          <p className="text-[13px] leading-[17px] text-[#5f5f69]">
            Pick the days you’re not available. No one can book you on these days.
          </p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onCancel}
          className="flex h-5 w-[13px] items-center justify-center text-[#5f5f69]"
        >
          <CloseIcon size={16} />
        </button>
      </header>

      <Calendar
        month={month}
        onMonthChange={(delta) => setMonth((current) => shiftMonth(current, delta))}
        selection={selection}
        minDate={TODAY}
        isBlocked={isBlocked}
        onPick={pick}
        footnote={footnote || undefined}
      />

      <div className="flex items-center gap-2 rounded-[10px] bg-[#f3f2f0] px-3 py-[10px]">
        <Icon name="calendar" size={14} className="text-[#353241]" />
        <p className="text-[13px] leading-[17px] font-semibold text-[#18171d]">
          {selection ? summarize(selection) : 'Pick a start and end date'}
        </p>
      </div>

      <label className="flex flex-col gap-[6px]">
        <span className="text-[12px] leading-4 font-semibold text-[#353241]">
          Note for yourself (optional)
        </span>
        <input
          type="text"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="e.g. Family wedding"
          className="h-10 rounded-[10px] border border-[#e6e3de] px-3 text-[14px] leading-[18px] text-[#18171d] outline-none placeholder:text-[#a09fa8] focus:border-[#18171d]"
        />
      </label>

      {affected.length > 0 && <AffectedCalls calls={affected} />}

      <footer className="flex items-start justify-end gap-[10px]">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-[10px] border border-[#e6e3de] bg-white px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold text-[#18171d]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={!selection}
          onClick={submit}
          className="rounded-[10px] bg-[#18171d] px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold text-white disabled:bg-[#eceae7] disabled:text-[#a09fa8]"
        >
          Add unavailable days
        </button>
      </footer>
    </ModalShell>
  )
}

function summarize(selection: DateRange) {
  const days = dayCount(selection)
  const span =
    days === 1
      ? formatDay(selection.start)
      : `${formatDay(selection.start)} – ${formatDay(selection.end)}`
  return `${span} · ${days} ${days === 1 ? 'day' : 'days'} unavailable`
}

function AffectedCalls({ calls }: { calls: BookedCall[] }) {
  return (
    <div className="flex flex-col gap-[10px] rounded-[12px] bg-[#fff4e5] px-4 py-[14px]">
      <div className="flex items-center gap-2 text-[#b06810]">
        <Icon name="warning" />
        <p className="text-[13px] leading-[17px] font-semibold">
          {calls.length === 1
            ? '1 booked call falls on these days'
            : `${calls.length} booked calls fall on these days`}
        </p>
      </div>
      {calls.map((call) => (
        <div key={call.id} className="flex items-center gap-2">
          <span className="text-[13px] leading-[17px] font-semibold text-[#18171d]">
            {call.name}
          </span>
          <span className="text-[12px] leading-4 text-[#5f5f69]">
            {formatDay(call.date)} · {call.time} · {call.medium}
          </span>
        </div>
      ))}
      <p className="text-[13px] leading-[19px] text-[#b06810]">
        {calls.length === 1 ? 'This call stays' : 'These calls stay'} booked. If you can’t make
        one, cancel it from Upcoming — they’ll get your booking link to pick another time.
      </p>
    </div>
  )
}
