import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Icon } from './Icon'

interface FieldErrorProps {
  children: ReactNode
  className?: string
}

export function FieldError({ children, className }: FieldErrorProps) {
  return (
    <p role="alert" className={cn('flex w-full items-center gap-[6px] font-inter text-[12px] leading-[15px] text-[#db332e]', className)}>
      <Icon name="warning" className="size-[14px] text-[#353241]" />
      {children}
    </p>
  )
}
