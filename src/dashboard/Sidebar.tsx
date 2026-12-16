import { NavLink } from 'react-router-dom'
import { Icon } from './ui/Icon'

type NavItem = {
  label: string
  icon: string
  to?: string
  badge?: number
  iconTone?: 'muted' | 'strong'
}

const sections: { title: string; items: NavItem[] }[] = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Home', icon: 'house', to: '/home' },
      { label: 'Bookings', icon: 'calendar', to: '/bookings' },
      { label: 'Messages', icon: 'chat', iconTone: 'strong' },
      { label: 'Analytics', icon: 'chart-bar' },
    ],
  },
  {
    title: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: 'handshake', badge: 3 },
      { label: 'DM Automation', icon: 'lightning', iconTone: 'strong' },
      { label: 'Scheduling Posts', icon: 'images', iconTone: 'strong' },
    ],
  },
  {
    title: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: 'wallet' },
      { label: 'Learn & Earn', icon: 'book-open', iconTone: 'strong' },
    ],
  },
]

function InitialsAvatar({ initials }: { initials: string }) {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2b2b2b] pt-px font-manrope text-[12px] font-semibold leading-4 tracking-[0.12px] text-white">
      {initials}
    </span>
  )
}

function NavRow({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  const content = (
    <>
      <span className="flex items-center gap-2.5">
        <Icon
          name={item.icon}
          className={item.iconTone === 'strong' ? 'text-[#353241]' : 'text-[#5f5f69]'}
        />
        <span className="translate-y-px text-[16px] leading-6 text-[#353241]">{item.label}</span>
      </span>
      {item.badge !== undefined && (
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#e5484d] text-[12px] leading-4 text-white">
          {item.badge}
        </span>
      )}
    </>
  )
  const base = 'flex w-full items-center justify-between rounded-lg px-2.5 text-left'
  const idle = `${base} h-[42px] hover:bg-[#ebecf1]`
  const active = `${base} h-[44px] border border-[#e2e0e6] bg-white`

  if (!item.to) {
    return (
      <button type="button" className={idle}>
        {content}
      </button>
    )
  }
  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) => (isActive ? active : idle)}
    >
      {content}
    </NavLink>
  )
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="flex h-full w-[266px] shrink-0 flex-col gap-5 overflow-y-auto border border-[#c0bebc] bg-[#f5f6f9] px-5 py-6 font-geist">
      <div className="flex h-6 shrink-0 items-center gap-2">
        <span className="h-6 w-6 rounded-md bg-[#18171d]" />
        <span className="translate-y-px text-[16px] font-semibold leading-6 text-[#353241]">
          Creators.app
        </span>
      </div>

      <div className="flex shrink-0 flex-col gap-2">
        <p className="pb-1.5 pt-1 text-[12px] leading-4 text-[#6c6c77]">YOUR WEBSITE</p>
        <button
          type="button"
          className="flex h-14 w-full items-center rounded-xl border border-[#e2e0e6] bg-white pl-[11px] pr-[11px] text-left"
        >
          <InitialsAvatar initials="AK" />
          <span className="ml-2.5 flex-1 translate-y-px truncate font-manrope text-[13px] font-medium leading-[17.758px] text-[#353241]">
            creators.app/aanya
          </span>
          <Icon name="caret-right-lg" className="text-[#5f5f69]" />
        </button>
      </div>

      {sections.map((section) => (
        <nav key={section.title} className="flex shrink-0 flex-col gap-0.5">
          <p className="pb-1.5 pl-2.5 pt-1 text-[12px] leading-4 text-[#6c6c77]">
            {section.title}
          </p>
          {section.items.map((item) => (
            <NavRow key={item.label} item={item} onNavigate={onNavigate} />
          ))}
        </nav>
      ))}

      <div className="min-h-0 flex-1" />

      <button
        type="button"
        className="flex h-[63px] w-full shrink-0 items-center justify-between rounded-xl border border-[#e2e0e6] bg-white px-2.5 text-left"
      >
        <InitialsAvatar initials="KD" />
        <span className="flex w-[130px] flex-col overflow-hidden font-manrope">
          <span className="h-6 text-[14px] font-semibold leading-[19px] text-[#353241]">Karina Dang</span>
          <span className="mt-px max-w-[128px] overflow-hidden whitespace-nowrap text-[11px] leading-4 text-[#6c6c77]">
            karinadang.design@gmail.com
          </span>
        </span>
        <span className="flex flex-col gap-px">
          <Icon name="caret-up" className="text-[#5f5f69]" />
          <Icon name="caret-down" className="text-[#5f5f69]" />
        </span>
      </button>
    </aside>
  )
}
