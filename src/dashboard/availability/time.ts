import type { DaySchedule, Slot } from './types'

export const STEP_MINUTES = 30
const DAY_MINUTES = 24 * 60

export const TIME_OPTIONS: number[] = Array.from(
  { length: DAY_MINUTES / STEP_MINUTES },
  (_, i) => i * STEP_MINUTES,
)

const meridiem = (minutes: number) => (minutes < 12 * 60 ? 'AM' : 'PM')

function clock(minutes: number) {
  const hours = Math.floor(minutes / 60) % 12 || 12
  return `${hours}:${String(minutes % 60).padStart(2, '0')}`
}

export function formatTime(minutes: number) {
  return `${clock(minutes)} ${meridiem(minutes)}`
}

/** "10:00 AM – 1:00 PM", or "3:00 – 6:00 PM" when both ends share a meridiem. */
export function formatSlot({ start, end }: Slot) {
  const from = meridiem(start) === meridiem(end) ? clock(start) : formatTime(start)
  return `${from} – ${formatTime(end)}`
}

export function formatSlots(slots: Slot[]) {
  return slots.map(formatSlot).join(', ')
}

export function sortSlots(slots: Slot[]) {
  return [...slots].sort((a, b) => a.start - b.start)
}

export function isTimeInUse(minutes: number, slots: Slot[]) {
  return slots.some((slot) => minutes >= slot.start && minutes <= slot.end)
}

export function overlapsAny(candidate: Slot, slots: Slot[]) {
  return slots.some((slot) => candidate.start < slot.end && candidate.end > slot.start)
}

export function isValidSlot(candidate: Slot, others: Slot[]) {
  return candidate.start < candidate.end && !overlapsAny(candidate, others)
}

/** First free two-hour window, starting an hour after the day's last slot. */
export function suggestSlot(slots: Slot[]): Slot {
  const lastOption = TIME_OPTIONS[TIME_OPTIONS.length - 1]
  const latestEnd = slots.reduce((max, slot) => Math.max(max, slot.end), 0)
  const preferred = slots.length ? latestEnd + 60 : 10 * 60
  const start =
    TIME_OPTIONS.find((t) => t >= preferred && t < lastOption && !isTimeInUse(t, slots)) ??
    TIME_OPTIONS.find((t) => t < lastOption && !isTimeInUse(t, slots)) ??
    0
  const nextStart = slots
    .map((slot) => slot.start)
    .filter((s) => s > start)
    .reduce((min, s) => Math.min(min, s), lastOption + STEP_MINUTES)
  const end = Math.min(start + 120, nextStart - STEP_MINUTES, lastOption)
  return { start, end: Math.max(end, start + STEP_MINUTES) }
}

export function sameSchedule(a: DaySchedule, b: DaySchedule) {
  if (a.enabled !== b.enabled) return false
  if (!a.enabled) return true
  return (
    a.slots.length === b.slots.length &&
    a.slots.every((slot, i) => slot.start === b.slots[i].start && slot.end === b.slots[i].end)
  )
}
