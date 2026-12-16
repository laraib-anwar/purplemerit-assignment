import { useRef } from 'react'
import { Checkbox } from './Checkbox'
import { CopyPopover } from './CopyPopover'
import { CloseIcon } from './icons'
import { SlotEditor } from './SlotEditor'
import { formatSlot, suggestSlot } from './time'
import {
  DAY_NAMES,
  type CopyDraft,
  type DayId,
  type Slot,
  type SlotDraft,
  type WeeklyHours,
} from './types'
import { useDismiss } from './useDismiss'

interface DayRowProps {
  day: DayId
  week: WeeklyHours
  /** The slot being added or edited on this day, if any. */
  slotDraft: SlotDraft | null
  /** The open copy popover, when it is anchored to this day. */
  copyDraft: CopyDraft | null
  onToggle: () => void
  onEditSlot: (draft: SlotDraft | null) => void
  onSaveSlot: (slot: Slot, index: number | null) => void
  onRemoveSlot: (index: number) => void
  onOpenCopy: () => void
  onCloseCopy: () => void
  onCopy: (targets: DayId[]) => void
}

export function DayRow({
  day,
  week,
  slotDraft,
  copyDraft,
  onToggle,
  onEditSlot,
  onSaveSlot,
  onRemoveSlot,
  onOpenCopy,
  onCloseCopy,
  onCopy,
}: DayRowProps) {
  const { enabled, slots } = week[day]
  const name = DAY_NAMES[day].long
  const copyRef = useRef<HTMLDivElement>(null)
  useDismiss(copyRef, () => copyDraft && onCloseCopy())

  return (
    <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2 py-3 sm:flex-nowrap">
      <Checkbox checked={enabled} onChange={onToggle} label={`${name} available`} />
      <span
        className={`flex-1 text-[14px] leading-[18px] sm:w-[100px] sm:flex-none ${
          enabled ? 'font-semibold text-[#18171d]' : 'font-medium text-[#8a8a96]'
        }`}
      >
        {name}
      </span>

      <div className="order-last flex min-w-0 basis-full flex-col gap-2 sm:order-none sm:flex-1 sm:basis-auto">
        {enabled ? (
          <div className="flex flex-wrap items-center gap-2">
            {slots.map((slot, index) => (
              <SlotChip
                key={`${slot.start}-${slot.end}`}
                slot={slot}
                active={slotDraft?.index === index}
                onEdit={() => onEditSlot({ day, index, ...slot })}
                onRemove={() => onRemoveSlot(index)}
              />
            ))}
            {!slotDraft && (
              <button
                type="button"
                aria-label={`Add hours on ${name}`}
                onClick={() => onEditSlot({ day, index: null, ...suggestSlot(slots) })}
                className="flex h-[30px] w-[30px] items-center justify-center rounded-[8px] border border-[#e2e0e6] text-[16px] leading-[21px] font-medium text-[#353241] hover:bg-[#f5f6f9]"
              >
                +
              </button>
            )}
          </div>
        ) : (
          <span className="text-[13px] leading-[17px] text-[#8a8a96]">Unavailable</span>
        )}

        {enabled && slotDraft && (
          <SlotEditor
            key={slotDraft.index ?? 'new'}
            draft={slotDraft}
            taken={slots.filter((_, index) => index !== slotDraft.index)}
            onConfirm={(slot) => onSaveSlot(slot, slotDraft.index)}
            onCancel={() => onEditSlot(null)}
          />
        )}
      </div>

      <div ref={copyRef} className="contents">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-expanded={copyDraft !== null}
          onClick={onOpenCopy}
          className={`text-[12px] leading-4 ${
            copyDraft ? 'font-semibold text-[#18171d]' : 'font-medium text-[#8a8a96] hover:text-[#18171d]'
          }`}
        >
          Copy
        </button>

        {copyDraft && (
          <CopyPopover
            from={day}
            week={week}
            initialTargets={copyDraft.targets}
            onCancel={onCloseCopy}
            onCopy={onCopy}
          />
        )}
      </div>
    </div>
  )
}

interface SlotChipProps {
  slot: Slot
  active: boolean
  onEdit: () => void
  onRemove: () => void
}

function SlotChip({ slot, active, onEdit, onRemove }: SlotChipProps) {
  const label = formatSlot(slot)
  return (
    <span className="group relative flex">
      <button
        type="button"
        title="Edit hours"
        onClick={onEdit}
        className={`h-[33px] rounded-[8px] border bg-white px-3 text-[13px] leading-[17px] font-medium whitespace-nowrap text-[#18171d] ${
          active ? 'border-[#18171d]' : 'border-[#d8d5cf] hover:border-[#8a8a96]'
        }`}
      >
        {label}
      </button>
      <button
        type="button"
        aria-label={`Remove ${label}`}
        onClick={onRemove}
        className="absolute -top-[6px] -right-[6px] hidden h-4 w-4 items-center justify-center rounded-full bg-[#18171d] text-white group-focus-within:flex group-hover:flex"
      >
        <CloseIcon size={8} />
      </button>
    </span>
  )
}
