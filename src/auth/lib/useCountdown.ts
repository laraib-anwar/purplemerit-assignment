import { useEffect, useState } from 'react'

export function useCountdown(seconds: number, paused = false) {
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    if (paused || remaining <= 0) return
    const id = window.setTimeout(() => setRemaining((value) => value - 1), 1000)
    return () => window.clearTimeout(id)
  }, [paused, remaining])

  return { remaining, restart: () => setRemaining(seconds) }
}

export function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}
