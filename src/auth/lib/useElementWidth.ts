import { useLayoutEffect, useRef, useState } from 'react'

/** Tracks an element's rendered width, measured before first paint and on every resize. */
export function useElementWidth<T extends HTMLElement>(initialWidth: number) {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(initialWidth)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    setWidth(element.clientWidth)
    const observer = new ResizeObserver(() => setWidth(element.clientWidth))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [ref, width] as const
}
