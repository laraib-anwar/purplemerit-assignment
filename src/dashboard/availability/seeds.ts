import type { FrameState } from './frames'
import { DEFAULT_WEEK, MATCHED_WEEK, TRIMMED_WEEK, settingsWith } from './mockData'
import type {
  AvailabilitySettings,
  CopyDraft,
  LeavePrompt,
  SaveStatus,
  SlotDraft,
  UnavailableDraft,
} from './types'

export interface PageSeed {
  settings: AvailabilitySettings
  /** Last saved settings; differs from `settings` when there are unsaved changes. */
  baseline: AvailabilitySettings
  status: SaveStatus
  showTabs: boolean
  showBarter: boolean
  slotDraft: SlotDraft | null
  copyDraft: CopyDraft | null
  unavailableDraft: UnavailableDraft | null
  leavePrompt: LeavePrompt | null
}

const clean: PageSeed = {
  settings: settingsWith(DEFAULT_WEEK),
  baseline: settingsWith(DEFAULT_WEEK),
  status: 'idle',
  showTabs: false,
  showBarter: false,
  slotDraft: null,
  copyDraft: null,
  unavailableDraft: null,
  leavePrompt: null,
}

const edited: PageSeed = { ...clean, baseline: settingsWith(TRIMMED_WEEK) }

const SEEDS: Record<FrameState, PageSeed> = {
  default: { ...clean, showBarter: true },
  'add-hours': {
    ...edited,
    slotDraft: { day: 'mon', index: null, start: 19 * 60, end: 21 * 60, openField: 'start' },
  },
  copy: { ...edited, copyDraft: { from: 'mon', targets: ['tue', 'wed', 'thu', 'fri'] } },
  'copy-again': {
    ...clean,
    settings: settingsWith(MATCHED_WEEK),
    copyDraft: { from: 'tue', targets: ['sat'] },
  },
  unavailable: {
    ...edited,
    showTabs: true,
    unavailableDraft: { start: '2026-10-20', end: '2026-10-22', note: 'Goa shoot' },
  },
  saving: { ...clean, settings: settingsWith(TRIMMED_WEEK), status: 'saving' },
  saved: {
    ...clean,
    settings: settingsWith(TRIMMED_WEEK),
    baseline: settingsWith(TRIMMED_WEEK),
    status: 'saved',
  },
  unsaved: { ...edited, showTabs: true, leavePrompt: { kind: 'leave', to: '/bookings' } },
  'switch-tab': { ...edited, showTabs: true, leavePrompt: { kind: 'switch-tab' } },
}

export function seedFor(state: FrameState | null, showTabs: boolean): PageSeed {
  if (state) return SEEDS[state]
  return { ...clean, showBarter: true, showTabs }
}
