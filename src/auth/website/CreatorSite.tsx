import type { CSSProperties } from 'react'
import { Icon } from '../components/Icon'
import { PostsFeed } from './PostsFeed'
import { ProfileColumn } from './ProfileColumn'
import { SideColumn } from './SideColumn'

/** The creator site is authored at desktop width and zoomed down to fit the preview. */
export const SITE_WIDTH = 1440

interface CreatorSiteProps {
  accent: string
  fontFamily: string
  scale: number
}

export function CreatorSite({ accent, fontFamily, scale }: CreatorSiteProps) {
  const style = { '--site-accent': accent, fontFamily, zoom: scale, width: SITE_WIDTH } as CSSProperties

  return (
    <div style={style} className="bg-white text-[16px] leading-[20.8px] text-[#353241]">
      <header className="flex h-[73px] items-start justify-between border-b-2 border-[#e2e0e6]/50 px-10 font-semibold">
        <nav className="flex gap-[30px] pt-6">
          <span className="border-b-2 border-[#353241] pb-[3px]">Home</span>
          <span className="text-[#5f5f69]">Exclusive</span>
        </nav>
        <div className="flex items-center gap-4 pt-4">
          <span className="mt-[10px] mr-[6px]">Log In</span>
          <span className="flex h-12 items-center rounded-lg bg-(--site-accent) px-6 leading-6 text-white">Join</span>
          <span className="flex size-9 items-center justify-center rounded-full bg-[#fafaf8]">
            <Icon name="paperPlane" className="size-4" />
          </span>
        </div>
      </header>

      <div className="mx-auto flex w-[1280px] gap-6 pt-[49px] pb-20">
        <ProfileColumn />
        <PostsFeed />
        <SideColumn />
      </div>

      <footer className="border-t-2 border-[#e2e0e6]/50 px-20 pt-8 pb-6 text-[14px] leading-[18px] font-semibold">
        <div className="flex items-center justify-between border-b-2 border-[#f0eeeb] pb-6">
          <span className="flex items-center gap-2 text-[#5f5f69]">
            <Icon name="lightning" className="size-4 text-[#353241]" />
            Powered by Creator-O
          </span>
          <span>2.4K Subscribers</span>
        </div>
        <div className="flex items-center justify-between pt-5">
          <span className="text-[13px] font-normal text-[#6c6c77]">© 2026 Maya Chen · creators.app/mayachen</span>
          <span className="rounded-[10px] border border-[#e2e0e6] bg-[#f1f0ec] px-5 py-[11px]">
            Create your own website
          </span>
        </div>
      </footer>
    </div>
  )
}
