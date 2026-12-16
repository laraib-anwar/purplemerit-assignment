import type { CSSProperties } from 'react'

const DESIGN_VIEWPORT_HEIGHT = 960
const MIN_OFFSET = 24

/**
 * Top offset for floating cards. Offsets are specified against the 960px-tall
 * design viewport; on shorter screens the card moves up by half the missing
 * height so it stays visually balanced, never closer than 24px to the edge.
 */
export function topOffsetVar(name: string, designOffset: number): CSSProperties {
  const shift = `(${DESIGN_VIEWPORT_HEIGHT}px - 100vh) / 2`
  return { [name]: `clamp(${MIN_OFFSET}px, calc(${designOffset}px - ${shift}), ${designOffset}px)` } as CSSProperties
}

/** Invisible padding that grows small controls to a comfortable touch target. */
export const HIT_AREA = {
  sm: 'relative after:absolute after:-inset-2',
  md: 'relative after:absolute after:-inset-3',
  pill: 'relative after:absolute after:inset-x-0 after:-inset-y-[9px]',
}
