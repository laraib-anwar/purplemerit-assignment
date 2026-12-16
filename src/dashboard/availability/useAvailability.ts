import { useCallback, useEffect, useRef, useState } from 'react'
import { RECOMMENDED_RULES, SETUP_STORAGE_KEY } from './mockData'
import { sortSlots, suggestSlot } from './time'
import type {
  AvailabilitySettings,
  BookingRulesValue,
  DayId,
  DaySchedule,
  SaveStatus,
  Slot,
  UnavailablePeriod,
} from './types'

const SAVE_DELAY_MS = 900
const TOAST_MS = 3200

interface Seed {
  settings: AvailabilitySettings
  baseline: AvailabilitySettings
  status: SaveStatus
}

export function useAvailability(seed: Seed) {
  const [settings, setSettings] = useState(seed.settings)
  const [baseline, setBaseline] = useState(seed.baseline)
  const [status, setStatus] = useState<SaveStatus>(seed.status)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((id) => window.clearTimeout(id))
  }, [])

  const dirty = JSON.stringify(settings) !== JSON.stringify(baseline)

  const updateDay = useCallback((day: DayId, change: (current: DaySchedule) => DaySchedule) => {
    setSettings((prev) => ({ ...prev, weekly: { ...prev.weekly, [day]: change(prev.weekly[day]) } }))
  }, [])

  const toggleDay = (day: DayId) =>
    updateDay(day, (current) =>
      current.enabled
        ? { ...current, enabled: false }
        : { enabled: true, slots: current.slots.length ? current.slots : [suggestSlot([])] },
    )

  /** Adds a slot, or replaces the one at `index` when given. */
  const saveSlot = (day: DayId, slot: Slot, index: number | null) =>
    updateDay(day, (current) => {
      const others = current.slots.filter((_, i) => i !== index)
      return { enabled: true, slots: sortSlots([...others, slot]) }
    })

  const removeSlot = (day: DayId, index: number) =>
    updateDay(day, (current) => {
      const slots = current.slots.filter((_, i) => i !== index)
      return { enabled: slots.length > 0, slots }
    })

  const copyHours = (from: DayId, targets: DayId[]) =>
    setSettings((prev) => {
      const source = prev.weekly[from]
      const weekly = { ...prev.weekly }
      targets.forEach((day) => {
        weekly[day] = { enabled: source.enabled, slots: [...source.slots] }
      })
      return { ...prev, weekly }
    })

  const addUnavailable = (period: UnavailablePeriod) =>
    setSettings((prev) => ({
      ...prev,
      unavailable: [...prev.unavailable, period].sort((a, b) => a.start.localeCompare(b.start)),
    }))

  const removeUnavailable = (id: string) =>
    setSettings((prev) => ({
      ...prev,
      unavailable: prev.unavailable.filter((period) => period.id !== id),
    }))

  const setRule = <K extends keyof BookingRulesValue>(key: K, value: BookingRulesValue[K]) =>
    setSettings((prev) => ({ ...prev, rules: { ...prev.rules, [key]: value } }))

  const resetRules = () => setSettings((prev) => ({ ...prev, rules: RECOMMENDED_RULES }))

  const setTimezone = (timezone: string) => setSettings((prev) => ({ ...prev, timezone }))

  const discard = () => setSettings(baseline)

  const dismissToast = () => setStatus((current) => (current === 'saved' ? 'idle' : current))

  /** Mock save: resolves once the settings are persisted. */
  const save = () =>
    new Promise<void>((resolve) => {
      const snapshot = settings
      setStatus('saving')
      timers.current.push(
        window.setTimeout(() => {
          setBaseline(snapshot)
          setStatus('saved')
          window.localStorage.setItem(SETUP_STORAGE_KEY, '1')
          timers.current.push(window.setTimeout(dismissToast, TOAST_MS))
          resolve()
        }, SAVE_DELAY_MS),
      )
    })

  return {
    settings,
    dirty,
    status,
    toggleDay,
    saveSlot,
    removeSlot,
    copyHours,
    addUnavailable,
    removeUnavailable,
    setRule,
    resetRules,
    setTimezone,
    discard,
    save,
    dismissToast,
  }
}

export type AvailabilityStore = ReturnType<typeof useAvailability>
