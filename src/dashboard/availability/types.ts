export const DAY_IDS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const
export type DayId = (typeof DAY_IDS)[number]

export const DAY_NAMES: Record<DayId, { long: string; short: string }> = {
  mon: { long: 'Monday', short: 'Mon' },
  tue: { long: 'Tuesday', short: 'Tue' },
  wed: { long: 'Wednesday', short: 'Wed' },
  thu: { long: 'Thursday', short: 'Thu' },
  fri: { long: 'Friday', short: 'Fri' },
  sat: { long: 'Saturday', short: 'Sat' },
  sun: { long: 'Sunday', short: 'Sun' },
}

/** Minutes from midnight. */
export interface Slot {
  start: number
  end: number
}

export interface DaySchedule {
  enabled: boolean
  slots: Slot[]
}

export type WeeklyHours = Record<DayId, DaySchedule>

/** Inclusive range of ISO dates (YYYY-MM-DD). */
export interface DateRange {
  start: string
  end: string
}

export interface UnavailablePeriod extends DateRange {
  id: string
  note: string
}

export interface BookingRulesValue {
  breakMinutes: number
  noticeHours: number
  horizonDays: number
}

export interface AvailabilitySettings {
  timezone: string
  weekly: WeeklyHours
  unavailable: UnavailablePeriod[]
  rules: BookingRulesValue
}

export type SaveStatus = 'idle' | 'saving' | 'saved'

export interface SlotDraft {
  day: DayId
  /** Index of the slot being edited, or null when adding a new one. */
  index: number | null
  start: number
  end: number
  openField?: 'start' | 'end'
}

export interface CopyDraft {
  from: DayId
  targets: DayId[]
}

export interface UnavailableDraft {
  start: string | null
  end: string | null
  note: string
}

export type LeavePrompt = { kind: 'leave'; to: string } | { kind: 'switch-tab' }

export type TabId = 'availability' | 'pricing'
