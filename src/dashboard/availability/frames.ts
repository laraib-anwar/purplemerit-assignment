export interface FrameLink {
  label: string
  path: string
  figmaFrame: string
}

const BASE = '/bookings/availability'

export const FRAME_STATES = [
  'default',
  'add-hours',
  'copy',
  'copy-again',
  'unavailable',
  'saving',
  'saved',
  'unsaved',
  'switch-tab',
] as const

export type FrameState = (typeof FRAME_STATES)[number]

const FRAME_META: Record<FrameState, { label: string; figmaFrame: string }> = {
  default: { label: 'Availability tab', figmaFrame: 'C5' },
  'add-hours': { label: 'Add hours (inline edit)', figmaFrame: 'C25' },
  copy: { label: 'Copy hours popover', figmaFrame: 'C26' },
  'copy-again': { label: 'Copy again, days already match', figmaFrame: 'C26b' },
  unavailable: { label: 'Add unavailable days modal', figmaFrame: 'C27' },
  saving: { label: 'Saving', figmaFrame: 'C40' },
  saved: { label: 'Changes saved toast', figmaFrame: 'C40b' },
  unsaved: { label: 'Unsaved changes modal', figmaFrame: 'C41' },
  'switch-tab': { label: 'Switching tab with unsaved changes', figmaFrame: 'C42' },
}

export const frames: FrameLink[] = FRAME_STATES.map((state) => ({
  ...FRAME_META[state],
  path: `${BASE}?state=${state}`,
}))

export function parseFrameState(value: string | null): FrameState | null {
  return FRAME_STATES.find((state) => state === value) ?? null
}
