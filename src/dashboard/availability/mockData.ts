import type { AvailabilitySettings, BookingRulesValue, DaySchedule, WeeklyHours } from './types'

/** The mock "current date": earlier days can't be marked unavailable. */
export const TODAY = '2026-10-12'

export const BOOKING_PAGE = { label: 'creator.link/aisha', url: 'https://creator.link/aisha' }

export const SETUP_STORAGE_KEY = 'bookings.setup'

export const TIMEZONES = [
  'Asia/Kolkata (IST)',
  'Asia/Dubai (GST)',
  'Asia/Singapore (SGT)',
  'Europe/London (BST)',
  'America/New_York (EDT)',
  'America/Los_Angeles (PDT)',
]

export const RECOMMENDED_RULES: BookingRulesValue = {
  breakMinutes: 15,
  noticeHours: 24,
  horizonDays: 30,
}

export interface BookedCall {
  id: string
  name: string
  date: string
  time: string
  medium: 'Voice' | 'Video'
}

export const BOOKED_CALLS: BookedCall[] = [
  { id: 'call-ananya', name: 'Ananya Rao', date: '2026-10-21', time: '6:00 PM', medium: 'Voice' },
  { id: 'call-mamaearth', name: 'Mamaearth', date: '2026-10-22', time: '2:00 PM', medium: 'Video' },
]

const hours = (...ranges: [number, number][]): DaySchedule => ({
  enabled: true,
  slots: ranges.map(([start, end]) => ({ start: start * 60, end: end * 60 })),
})

const OFF: DaySchedule = { enabled: false, slots: [] }

export const DEFAULT_WEEK: WeeklyHours = {
  mon: hours([10, 13], [15, 18]),
  tue: hours([10, 13], [14, 18]),
  wed: hours([10, 18]),
  thu: hours([11, 13], [14, 18]),
  fri: hours([10, 16]),
  sat: hours([11, 14]),
  sun: OFF,
}

export const TRIMMED_WEEK: WeeklyHours = {
  ...DEFAULT_WEEK,
  wed: hours([10, 14]),
  thu: hours([11, 13]),
}

const SPLIT_DAY = hours([10, 13], [15, 18])

export const MATCHED_WEEK: WeeklyHours = {
  ...DEFAULT_WEEK,
  mon: SPLIT_DAY,
  tue: SPLIT_DAY,
  wed: SPLIT_DAY,
  thu: SPLIT_DAY,
  fri: SPLIT_DAY,
}

export function settingsWith(weekly: WeeklyHours): AvailabilitySettings {
  return {
    timezone: TIMEZONES[0],
    weekly,
    unavailable: [{ id: 'travelling', start: '2026-10-15', end: '2026-10-18', note: 'Travelling' }],
    rules: RECOMMENDED_RULES,
  }
}
