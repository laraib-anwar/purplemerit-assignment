import { useState } from 'react'
import { Checkbox } from './Checkbox'
import { formatSlots, sameSchedule } from './time'
import { DAY_IDS, DAY_NAMES, type DayId, type WeeklyHours } from './types'

interface CopyPopoverProps {
  from: DayId
  week: WeeklyHours
  initialTargets: DayId[]
  onCancel: () => void
  onCopy: (targets: DayId[]) => void
}

function listNames(names: string[]) {
  if (names.length <= 1) return names.join('')
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

function copyLabel(targets: DayId[]) {
  if (targets.length === 0) return 'Copy'
  if (targets.length === 1) return `Copy to ${DAY_NAMES[targets[0]].long}`
  return `Copy to ${targets.length} days`
}

export function CopyPopover({ from, week, initialTargets, onCancel, onCopy }: CopyPopoverProps) {
  const [targets, setTargets] = useState(initialTargets)

  const source = week[from]
  const others = DAY_IDS.filter((day) => day !== from)
  const matching = others.filter((day) => sameSchedule(source, week[day]))
  const ordered = DAY_IDS.filter((day) => targets.includes(day))

  const toggle = (day: DayId) =>
    setTargets((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]))

  const hintFor = (day: DayId) => {
    if (matching.includes(day)) return 'Same hours'
    if (source.enabled && !week[day].enabled) return 'Turns it on'
    if (!source.enabled && week[day].enabled) return 'Turns it off'
    return null
  }

  return (
    <div
      role="dialog"
      aria-label={`Copy ${DAY_NAMES[from].long}’s hours`}
      className="absolute top-10 right-0 sm:top-[84px] z-20 flex w-[280px] flex-col gap-[10px] rounded-[12px] border border-[#e6e3de] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
    >
      <h3 className="text-[14px] leading-[18px] font-semibold text-[#18171d]">
        Copy {DAY_NAMES[from].long}’s hours to
      </h3>
      <p className="text-[12px] leading-4 text-[#5f5f69]">
        {source.enabled ? formatSlots(source.slots) : 'Unavailable'}
      </p>

      {matching.length > 0 && (
        <p className="rounded-[8px] bg-[#f3f2f0] px-[10px] py-2 text-[12px] leading-4 text-[#353241]">
          {listNames(matching.map((day) => DAY_NAMES[day].short))} already{' '}
          {matching.length === 1 ? 'has' : 'have'} these hours — nothing to copy there.
        </p>
      )}

      {others.map((day) => {
        const locked = matching.includes(day)
        const hint = hintFor(day)
        return (
          <div key={day} className="flex items-center gap-[10px] py-1">
            <Checkbox
              size="sm"
              label={DAY_NAMES[day].long}
              checked={targets.includes(day)}
              locked={locked}
              onChange={() => toggle(day)}
            />
            <span
              className={`flex-1 text-[13px] leading-[17px] font-medium ${
                locked ? 'text-[#8a8a96]' : 'cursor-pointer text-[#353241]'
              }`}
              onClick={locked ? undefined : () => toggle(day)}
            >
              {DAY_NAMES[day].long}
            </span>
            {hint && (
              <span className="text-[11px] leading-[14px] font-medium text-[#8a8a96]">{hint}</span>
            )}
          </div>
        )
      })}

      <p className="text-[11px] leading-[14px] text-[#8a8a96]">
        Replaces the hours on the days you pick.
      </p>

      <div className="flex items-start justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-[10px] border border-[#e6e3de] bg-white px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-[#18171d]"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={ordered.length === 0}
          onClick={() => onCopy(ordered)}
          className="rounded-[10px] bg-[#18171d] px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-white disabled:bg-[#eceae7] disabled:text-[#a09fa8]"
        >
          {copyLabel(ordered)}
        </button>
      </div>
    </div>
  )
}
