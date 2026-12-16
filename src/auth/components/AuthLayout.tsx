import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { topOffsetVar } from '../lib/layout'
import { LandingPage } from '../landing/LandingPage'

const BACKDROPS = {
  light: 'bg-white/80 backdrop-blur-[2px]',
  frosted: 'bg-white/50 backdrop-blur-[9.3px]',
}

interface AuthLayoutProps {
  /** Distance from the top of the 960px-tall design viewport to the card, in px. */
  cardTop: number
  backdrop?: keyof typeof BACKDROPS
  children: ReactNode
}

/** Floats an auth card over the blurred landing page. */
export function AuthLayout({ cardTop, backdrop = 'frosted', children }: AuthLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fafafa]">
      <div aria-hidden inert className="pointer-events-none absolute inset-x-0 -top-[26px] select-none">
        <LandingPage />
      </div>
      <div className={cn('absolute inset-0', BACKDROPS[backdrop])} />
      <main
        className="relative flex justify-center px-4 pt-6 pb-12 md:pt-(--card-top)"
        style={topOffsetVar('--card-top', cardTop)}
      >
        {children}
      </main>
    </div>
  )
}
