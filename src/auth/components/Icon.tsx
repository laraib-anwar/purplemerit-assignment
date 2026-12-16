import { cn } from '../lib/cn'
import { icons, type IconName } from './icons'

interface IconProps {
  name: IconName
  className?: string
}

/** Single-colour icon painted with the current text colour. */
export function Icon({ name, className }: IconProps) {
  const mask = `url("${icons[name]}") center / contain no-repeat`
  return (
    <span
      aria-hidden
      className={cn('inline-block shrink-0 bg-current', className)}
      style={{ mask, WebkitMask: mask }}
    />
  )
}
