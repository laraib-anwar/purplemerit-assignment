import { Fragment } from 'react'
import { suggestCopyTargets } from './copyTargets'
import { DayRow } from './DayRow'
import { Icon } from './icons'
import { DAY_IDS, type CopyDraft, type SlotDraft } from './types'
import type { AvailabilityStore } from './useAvailability'

interface WeeklyHoursProps {
  store: AvailabilityStore
  slotDraft: SlotDraft | null
  onSlotDraftChange: (draft: SlotDraft | null) => void
  copyDraft: CopyDraft | null
  onCopyDraftChange: (draft: CopyDraft | null) => void
}

export function WeeklyHours({
  store,
  slotDraft,
  onSlotDraftChange,
  copyDraft,
  onCopyDraftChange,
}: WeeklyHoursProps) {
  const week = store.settings.weekly

  return (
    <section className="flex flex-col gap-[18px] rounded-[14px] border border-[#e2e0e6] p-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-[16px] leading-[21px] font-semibold text-[#18171d]">Weekly hours</h2>
        <p className="text-[13px] leading-[18px] text-[#5f5f69]">
          Set when you’re free. Fans and brands book from these hours — you approve every request.
          Brand calls follow your AI agent’s hours while it’s on.
        </p>
      </header>

      <div className="flex flex-col">
        {DAY_IDS.map((day, index) => (
          <Fragment key={day}>
            {index > 0 && <div className="h-px bg-[#e2e0e6]" />}
            <DayRow
              day={day}
              week={week}
              slotDraft={slotDraft?.day === day ? slotDraft : null}
              copyDraft={copyDraft?.from === day ? copyDraft : null}
              onToggle={() => {
                if (slotDraft?.day === day) onSlotDraftChange(null)
                store.toggleDay(day)
              }}
              onEditSlot={onSlotDraftChange}
              onSaveSlot={(slot, slotIndex) => {
                store.saveSlot(day, slot, slotIndex)
                onSlotDraftChange(null)
              }}
              onRemoveSlot={(slotIndex) => {
                if (slotDraft?.day === day) onSlotDraftChange(null)
                store.removeSlot(day, slotIndex)
              }}
              onOpenCopy={() =>
                onCopyDraftChange(
                  copyDraft?.from === day ? null : { from: day, targets: suggestCopyTargets(day, week) },
                )
              }
              onCloseCopy={() => onCopyDraftChange(null)}
              onCopy={(targets) => {
                store.copyHours(day, targets)
                onCopyDraftChange(null)
                if (slotDraft && targets.includes(slotDraft.day)) onSlotDraftChange(null)
              }}
            />
          </Fragment>
        ))}
      </div>

      <div className="flex gap-[10px] rounded-[10px] bg-[#f5f6f9] px-[14px] py-3">
        <Icon name="shield" className="mt-px shrink-0 text-[#353241]" />
        <p className="text-[12px] leading-[18px] text-[#353241]">
          Changes to your hours only apply to new bookings — calls already booked won’t change.
          Every request needs your approval, and unanswered requests expire after 48h or 2h before
          the call.
        </p>
      </div>
    </section>
  )
}
