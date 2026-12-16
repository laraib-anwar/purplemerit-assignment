import { ModalShell } from './ModalShell'
import type { LeavePrompt } from './types'

interface UnsavedChangesModalProps {
  kind: LeavePrompt['kind']
  onDiscard: () => void
  onSave: () => void
  onStay: () => void
}

const COPY: Record<LeavePrompt['kind'], { body: string; save: string; stay: string }> = {
  leave: {
    body: 'You changed your weekly hours. If you leave now, these changes won’t be saved.',
    save: 'Save and leave',
    stay: 'Keep editing',
  },
  'switch-tab': {
    body: 'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.',
    save: 'Save availability',
    stay: 'Stay on Availability',
  },
}

const TITLE_ID = 'unsaved-changes-title'

export function UnsavedChangesModal({ kind, onDiscard, onSave, onStay }: UnsavedChangesModalProps) {
  const copy = COPY[kind]

  return (
    <ModalShell
      onClose={onStay}
      labelledBy={TITLE_ID}
      className="flex w-[440px] flex-col gap-[14px] rounded-[18px] p-6"
    >
      <h2 id={TITLE_ID} className="text-[18px] leading-[23px] font-semibold text-[#18171d]">
        Save changes to availability?
      </h2>
      <p className="text-[14px] leading-[21px] text-[#5f5f69]">{copy.body}</p>
      <div className="flex items-start gap-[10px]">
        <button
          type="button"
          onClick={onDiscard}
          className="w-[192px] shrink rounded-[10px] border border-[#e2e0e6] bg-white px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold text-[#18171d]"
        >
          Discard
        </button>
        <button
          type="button"
          onClick={onSave}
          className="flex-1 rounded-[10px] bg-[#18171d] px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold whitespace-nowrap text-white"
        >
          {copy.save}
        </button>
      </div>
      <button
        type="button"
        onClick={onStay}
        className="text-center text-[13px] leading-[17px] font-semibold text-[#353241]"
      >
        {copy.stay}
      </button>
    </ModalShell>
  )
}
