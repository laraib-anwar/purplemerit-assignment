import { useState, type ReactNode, type UIEvent } from 'react'
import { useElementWidth } from '../lib/useElementWidth'

const VIEWPORT_WIDTH = 791
const TRACK_INSET = 5
const THUMB_HEIGHT = 51

interface BrowserFrameProps {
  url: string
  /** Receives the rendered viewport width so the page can scale itself to fit. */
  children: (viewportWidth: number) => ReactNode
}

export function BrowserFrame({ url, children }: BrowserFrameProps) {
  const [viewportRef, viewportWidth] = useElementWidth<HTMLDivElement>(VIEWPORT_WIDTH)
  const [thumbOffset, setThumbOffset] = useState(TRACK_INSET)

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
    const progress = scrollTop / Math.max(1, scrollHeight - clientHeight)
    setThumbOffset(TRACK_INSET + progress * (clientHeight - 2 * TRACK_INSET - THUMB_HEIGHT))
  }

  return (
    <div className="relative flex aspect-[4/5] shrink-0 flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:border after:border-[#e2e0e6] sm:aspect-[800/763] xl:aspect-auto xl:h-[763px] xl:w-[800px]">
      <div className="flex h-11 shrink-0 items-center gap-2 bg-[#f1f0ec] pl-4">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-[#d1d1d1]" />
        ))}
        <span className="rounded-full bg-white px-3 py-[5px] text-[12px] leading-[15px] text-[#6c6c77]">{url}</span>
      </div>

      <div className="relative min-h-0 grow">
        <div
          ref={viewportRef}
          onScroll={handleScroll}
          className="absolute inset-y-0 right-[9px] left-0 overflow-x-hidden overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children(viewportWidth)}
        </div>
        <div aria-hidden className="absolute inset-y-0 right-0 w-[9px] rounded-full bg-[#d9d9d9]">
          <span
            className="absolute left-px w-[7px] rounded-full bg-[#8a8a94]"
            style={{ top: thumbOffset, height: THUMB_HEIGHT }}
          />
        </div>
      </div>
    </div>
  )
}
