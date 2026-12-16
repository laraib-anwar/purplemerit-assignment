import type { FormEvent, ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { HIT_AREA } from '../lib/layout'
import { cn } from '../lib/cn'
import { Icon } from './Icon'

interface AuthCardProps {
  onSubmit: () => void
  children: ReactNode
}

export function AuthCard({ onSubmit, children }: AuthCardProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full max-w-[560px] flex-col gap-6 self-start rounded-3xl border border-[#e2e0e6] bg-white p-6 font-geist shadow-[0_4px_12px_rgba(0,0,0,0.08)] sm:p-12"
    >
      {children}
    </form>
  )
}

export function BackButton({ to }: { to: string }) {
  const navigate = useNavigate()
  return (
    <button type="button" aria-label="Go back" onClick={() => navigate(to)} className={cn('flex size-4 text-[#5f5f69]', HIT_AREA.md)}>
      <Icon name="arrowLeft" className="size-4" />
    </button>
  )
}

export function EmailChip({ email }: { email: string }) {
  const navigate = useNavigate()
  return (
    <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-[#f1f0ec] px-4 text-[16px] leading-6">
      <span className="truncate text-[#353241]">{email}</span>
      <button type="button" onClick={() => navigate('/login')} className={cn('font-semibold text-[#18171d]', HIT_AREA.sm)}>
        Edit
      </button>
    </div>
  )
}

export function CardHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h1 className="text-[18px] leading-7 font-medium text-[#353241]">{title}</h1>
      <p className="text-[16px] leading-6 text-[#5f5f69]">{children}</p>
    </div>
  )
}
