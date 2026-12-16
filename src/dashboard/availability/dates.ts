import type { DateRange } from './types'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAY_MS = 24 * 60 * 60 * 1000

export interface MonthRef {
  year: number
  month: number
}

const pad = (n: number) => String(n).padStart(2, '0')

export const toIso = (year: number, month: number, day: number) =>
  `${year}-${pad(month + 1)}-${pad(day)}`

const toUtc = (iso: string) => new Date(`${iso}T00:00:00Z`)

export function parts(iso: string) {
  const date = toUtc(iso)
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth(),
    day: date.getUTCDate(),
    weekday: WEEKDAYS[date.getUTCDay()],
  }
}

export const monthOf = (iso: string): MonthRef => {
  const { year, month } = parts(iso)
  return { year, month }
}

export function shiftMonth({ year, month }: MonthRef, delta: number): MonthRef {
  const date = new Date(Date.UTC(year, month + delta, 1))
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() }
}

export const monthTitle = ({ year, month }: MonthRef) => `${MONTHS[month]} ${year}`
export const monthShort = (month: number) => MONTHS[month].slice(0, 3)

/** Weeks of the month, Monday first; cells outside the month are null. */
export function monthGrid({ year, month }: MonthRef): (string | null)[][] {
  const leading = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7
  const total = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const cells: (string | null)[] = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: total }, (_, i) => toIso(year, month, i + 1)),
  ]
  while (cells.length % 7) cells.push(null)
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7))
}

export const inRange = (iso: string, { start, end }: DateRange) => iso >= start && iso <= end

export const rangesOverlap = (a: DateRange, b: DateRange) => a.start <= b.end && a.end >= b.start

export const dayCount = ({ start, end }: DateRange) =>
  Math.round((toUtc(end).getTime() - toUtc(start).getTime()) / DAY_MS) + 1

/** "Tue, Oct 20" */
export function formatDay(iso: string) {
  const { weekday, month, day } = parts(iso)
  return `${weekday}, ${monthShort(month)} ${day}`
}

/** "15–18", "20", or "30–2" when the range crosses into another month. */
export function formatDaySpan({ start, end }: DateRange) {
  const from = parts(start).day
  return start === end ? String(from) : `${from}–${parts(end).day}`
}

/** "Oct 15–18", "Oct 20" or "Oct 30 – Nov 2". */
export function formatRangeShort(range: DateRange) {
  const from = parts(range.start)
  const to = parts(range.end)
  if (from.month === to.month && from.year === to.year) {
    return `${monthShort(from.month)} ${formatDaySpan(range)}`
  }
  return `${monthShort(from.month)} ${from.day} – ${monthShort(to.month)} ${to.day}`
}
