import { useState, type ReactNode } from 'react'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

const pad = (value: number) => String(value).padStart(2, '0')

function StatCard({
  icon,
  label,
  value,
  note,
  wide = false,
}: {
  icon: string
  label: string
  value: ReactNode
  note: string
  wide?: boolean
}) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-[14px] border border-[#e2e0e6] ${
        wide ? 'p-5' : 'min-h-[139px] flex-1 p-3'
      }`}
    >
      <p
        className={`flex items-center gap-2 text-[13px] font-medium leading-[17px] text-[#5f5f69] ${
          wide ? '' : 'min-h-[34px]'
        }`}
      >
        <Icon name={icon} />
        {label}
      </p>
      <p className="text-[24px] font-semibold leading-[31px] text-[#18171d]">{value}</p>
      <p className="text-[12px] leading-4 text-[#8a8a96]">{note}</p>
    </div>
  )
}

const BRAND_REQUESTS = 2
const OTHER_CALLS_THIS_WEEK = 2

export function SideStats({ fanRequests, upcoming }: { fanRequests: number; upcoming: number }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4">
        <StatCard
          icon="bell"
          label="Needs your response"
          value={pad(fanRequests + BRAND_REQUESTS)}
          note={`${fanRequests} from fans · ${BRAND_REQUESTS} from brands`}
        />
        <StatCard
          icon="calendar"
          label="Upcoming this week"
          value={pad(upcoming + OTHER_CALLS_THIS_WEEK)}
          note="Next: Today, 4:00 PM"
        />
      </div>
      <StatCard
        wide
        icon="wallet"
        label="Earned from calls · Oct"
        value="₹24,300"
        note="+18% vs September"
      />
    </div>
  )
}

export function AiBanner() {
  return (
    <section className="flex items-center gap-3 rounded-xl border border-[#e2e0e6] px-4 py-3">
      <Icon name="sparkle" className="text-[#18171d]" />
      <p className="flex-1 text-[13px] font-medium leading-[17px] text-[#18171d]">
        Your AI agent spoke with 2 brands — Zomato and Lenskart
      </p>
      <button
        type="button"
        className="flex items-center gap-1 whitespace-nowrap text-[13px] font-semibold leading-[17px] text-[#18171d] hover:underline"
      >
        View all
        <Icon name="caret-right" size={12} />
      </button>
    </section>
  )
}

const BOOKING_LINK = 'creator.link/aisha'

export function BookingLinkCard() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${BOOKING_LINK}`)
    } catch {
      // Clipboard access can be blocked; the label still confirms the click.
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-[#e2e0e6] p-5">
      <h3 className="text-[14px] font-semibold leading-[18px] text-[#18171d]">Your booking link</h3>
      <p className="pr-1.5 text-[12px] leading-[17px] text-[#5f5f69]">
        One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same
        hours and tell us who they are when booking.
      </p>
      <div className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] py-1.5 pl-3 pr-1.5">
        <Icon name="link" size={14} className="text-[#5f5f69]" />
        <span className="min-w-0 flex-1 truncate text-[13px] font-medium leading-[17px] text-[#18171d]">
          {BOOKING_LINK}
        </span>
        <Button variant="secondary" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <button
        type="button"
        className="flex items-center gap-1 self-start text-[12px] font-medium leading-4 text-[#353241] hover:underline"
      >
        <Icon name="arrow-up-right" size={12} />
        Preview booking page
      </button>
    </section>
  )
}
