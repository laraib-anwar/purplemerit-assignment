import type { ReactNode } from 'react'
import { Icon } from './Icon'

type Tone = 'plain' | 'grey' | 'amber' | 'dark'

const tones: Record<Tone, string> = {
  plain: 'bg-white text-[#353241]',
  grey: 'bg-[#f5f6f9] text-[#353241]',
  amber: 'bg-[#fff4e5] text-[#b06810]',
  dark: 'bg-[#2e2d34] text-[#c8c7d0]',
}

type ChipProps = {
  tone?: Tone
  icon?: string
  iconSize?: number
  children: ReactNode
}

export function Chip({ tone = 'plain', icon, iconSize = 12, children }: ChipProps) {
  return (
    <span
      className={`inline-flex h-[22px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[11px] font-medium leading-[14px] ${tones[tone]}`}
    >
      {icon && <Icon name={icon} size={iconSize} />}
      {children}
    </span>
  )
}
