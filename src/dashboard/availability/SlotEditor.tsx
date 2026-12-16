import { useState } from 'react'
import { CloseIcon, Icon } from './icons'
import type { MenuOption } from './OptionMenu'
import { TimeSelect } from './TimeSelect'
import { STEP_MINUTES, TIME_OPTIONS, formatTime, isTimeInUse, isValidSlot } from './time'
import type { Slot, SlotDraft } from './types'

interface SlotEditorProps {
  draft: SlotDraft
  /** The day's other slots; their times are offered greyed out. */
  taken: Slot[]
  onConfirm: (slot: Slot) => void
  onCancel: () => void
}

const LAST_TIME = TIME_OPTIONS[TIME_OPTIONS.length - 1]

export function SlotEditor({ draft, taken, onConfirm, onCancel }: SlotEditorProps) {
  const [start, setStart] = useState(draft.start)
  const [end, setEnd] = useState(draft.end)
  const [openField, setOpenField] = useState(draft.openField ?? null)

  const toOption = (minutes: number, tooEarly = false): MenuOption<number> => {
    const inUse = isTimeInUse(minutes, taken)
    return {
      value: minutes,
      label: formatTime(minutes),
      disabled: inUse || tooEarly,
      hint: inUse ? 'In use' : undefined,
    }
  }

  const changeStart = (next: number) => {
    setStart(next)
    if (end <= next) setEnd(Math.min(next + 2 * STEP_MINUTES, LAST_TIME))
  }

  const valid = isValidSlot({ start, end }, taken)

  return (
    <div className="flex w-fit items-center gap-[6px] rounded-[10px] bg-[#f3f2f0] px-[6px] py-1">
      <TimeSelect
        label="Start time"
        value={start}
        options={TIME_OPTIONS.map((minutes) => toOption(minutes))}
        open={openField === 'start'}
        onOpenChange={(open) => setOpenField(open ? 'start' : null)}
        onChange={changeStart}
      />
      <span className="text-[13px] leading-[17px] text-[#5f5f69]">–</span>
      <TimeSelect
        label="End time"
        value={end}
        options={TIME_OPTIONS.map((minutes) => toOption(minutes, minutes <= start))}
        open={openField === 'end'}
        onOpenChange={(open) => setOpenField(open ? 'end' : null)}
        onChange={setEnd}
      />
      <button
        type="button"
        aria-label="Add these hours"
        disabled={!valid}
        onClick={() => onConfirm({ start, end })}
        className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#18171d] text-white disabled:opacity-40"
      >
        <Icon name="check" size={14} />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={onCancel}
        className="flex h-7 w-7 items-center justify-center rounded-[8px] border border-[#e6e3de] text-[#5f5f69]"
      >
        <CloseIcon size={12} />
      </button>
    </div>
  )
}
