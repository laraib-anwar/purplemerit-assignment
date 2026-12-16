import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

const TONES = {
  dark: 'bg-[#18171d] hover:bg-[#2a2931]',
  accent: 'bg-[#592eff] hover:bg-[#4a22e6]',
  muted: 'bg-[#8a8a94]',
}

const WEIGHTS = {
  medium: 'font-medium',
  semibold: 'font-semibold',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: keyof typeof TONES
  weight?: keyof typeof WEIGHTS
}

export function Button({ tone = 'dark', weight = 'semibold', className, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex h-12 w-full items-center justify-center rounded-lg px-6 text-[16px] leading-6 text-white transition-colors',
        'disabled:bg-[#e5e5e8] disabled:text-[#a6a6ad]',
        TONES[tone],
        WEIGHTS[weight],
        className,
      )}
      {...props}
    />
  )
}
