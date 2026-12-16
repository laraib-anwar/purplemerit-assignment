import type { ReactNode } from 'react'
import { Icon } from '../components/Icon'
import { cn } from '../lib/cn'

const FILTERS = ['All', 'Members Only', 'Public']

const POLL_OPTIONS = [
  { label: 'HIIT', share: 62 },
  { label: 'Yoga Flow', share: 38 },
]

export function PostsFeed() {
  return (
    <section className="flex w-[548px] shrink-0 flex-col gap-[14px]">
      <div className="flex gap-[10px] text-[14px] leading-[18.2px] font-semibold">
        {FILTERS.map((filter, index) => (
          <span
            key={filter}
            className={cn(
              'flex h-[38px] items-center rounded-full px-4',
              index === 0 ? 'bg-[#353241] text-white' : 'border border-[#e2e0e6] text-[#5f5f69]',
            )}
          >
            {filter}
          </span>
        ))}
      </div>
      <h3 className="h-6 text-[15px] leading-[19.5px] font-semibold">Recent</h3>

      <Post
        meta={
          <>
            <span className="flex items-center gap-[5px] font-semibold">
              <Icon name="pushPin" className="size-[13px]" />
              Pinned
            </span>
            <span className="ml-[6px]">1h ago</span>
          </>
        }
        caption="Sunday market haul + what’s in my studio bag this week"
      >
        <MediaGrid>
          <MediaTile className="row-span-2" />
          <MediaTile small />
          <MediaTile small />
          <MediaTile small />
          <MediaTile small>
            <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-[24px] leading-[31.2px] font-semibold text-white">
              +3
            </span>
          </MediaTile>
        </MediaGrid>
      </Post>

      <Post meta="2h ago">
        <p className="-mt-[3px] font-medium">
          Three things I wish someone told me before my first year of teaching yoga: your body will not look like your
          students’ bodies, rest is a practice not a reward, and the...
        </p>
        <span className="-mt-[3px] -mb-[9px] text-[13px] leading-[17px] font-semibold text-[#18171d]">see more</span>
      </Post>

      <Post meta="5h ago" caption="Studio shoot">
        <MediaGrid>
          <MediaTile className="row-span-2" />
          <MediaTile className="col-span-2" />
          <MediaTile className="col-span-2" />
        </MediaGrid>
      </Post>

      <Post meta="18h ago" caption="Quick tip: reset your breath before a hard set">
        <div className="relative mx-auto flex h-[440px] w-[248px] items-center justify-center rounded-2xl bg-[#242429]">
          <span className="flex size-[52px] items-center justify-center rounded-full bg-white/92">
            <Icon name="play" className="size-[18px]" />
          </span>
          <span className="absolute right-[11px] bottom-[11px] rounded-[7px] bg-black/55 px-[9px] py-1 text-[12px] leading-[15.6px] font-semibold text-white">
            0:48
          </span>
        </div>
      </Post>

      <Post
        meta={
          <>
            20h ago
            <span className="ml-auto rounded-[7px] bg-[#e6ecff] px-[9px] py-1 text-[11px] leading-[14.3px] font-semibold text-[#3753ca]">
              New Post
            </span>
          </>
        }
        caption="“Zone 2 cardio this week — who’s in?”"
      />

      <Post meta="2d ago" caption="Which workout style should I cover next week?">
        <div className="flex flex-col gap-[11px]">
          {POLL_OPTIONS.map((option) => (
            <div key={option.label} className="relative h-10 overflow-hidden rounded-[10px] bg-[#f0eeeb]">
              <span
                className="absolute inset-y-0 left-0 rounded-[10px] bg-(--site-accent)/14"
                style={{ width: `${option.share}%` }}
              />
              <span className="relative flex h-full items-center justify-between px-[13px] text-[14px] font-medium">
                {option.label}
                <span className="text-[13px] font-semibold text-[#5f5f69]">{option.share}%</span>
              </span>
            </div>
          ))}
        </div>
      </Post>
    </section>
  )
}

interface PostProps {
  meta: ReactNode
  caption?: string
  children?: ReactNode
}

function Post({ meta, caption, children }: PostProps) {
  return (
    <article className="flex flex-col gap-3 border-b-2 border-[#f0eeeb] pb-[23px]">
      <div className="flex h-5 items-center text-[13px] leading-[17px] text-[#6c6c77]">{meta}</div>
      {children}
      {caption && <p className="font-medium">{caption}</p>}
    </article>
  )
}

function MediaGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid h-[340px] grid-cols-[319px_1fr_1fr] grid-rows-2 gap-[3px] overflow-hidden rounded-2xl">
      {children}
    </div>
  )
}

interface MediaTileProps {
  small?: boolean
  className?: string
  children?: ReactNode
}

function MediaTile({ small = false, className, children }: MediaTileProps) {
  return (
    <div className={cn('relative flex items-center justify-center bg-[#d0cecb]', className)}>
      <Icon name="image" className={small ? 'size-5' : 'size-6'} />
      {children}
    </div>
  )
}
