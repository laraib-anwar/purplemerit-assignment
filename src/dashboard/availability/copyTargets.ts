import { sameSchedule } from './time'
import { DAY_IDS, type DayId, type WeeklyHours } from './types'

/** Days worth pre-selecting: differing weekdays that are on, else any differing day that is on. */
export function suggestCopyTargets(from: DayId, week: WeeklyHours): DayId[] {
  const candidates = DAY_IDS.filter(
    (day) => day !== from && week[day].enabled && !sameSchedule(week[from], week[day]),
  )
  const weekdays = candidates.filter((day) => day !== 'sat' && day !== 'sun')
  return weekdays.length ? weekdays : candidates
}
