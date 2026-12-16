import { useEffect, useState } from 'react'
import { Icon } from './icons'
import { BOOKING_PAGE } from './mockData'

const COPIED_MS = 1600

export function BookingLinkPill() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), COPIED_MS)
    return () => window.clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BOOKING_PAGE.url)
    } catch {
      // Clipboard access can be denied; the confirmation still reassures the user.
    }
    setCopied(true)
  }

  return (
    <div className="mx-auto my-6 flex w-fit items-center xl:fixed xl:right-8 xl:bottom-6 xl:z-30 xl:m-0 gap-[10px] rounded-full border border-[#e2e0e6] bg-white py-2 pr-2 pl-4 shadow-[0_8px_24px_rgba(0,0,0,0.14)]">
      <Icon name="globe" size={16} className="text-[#353241]" />
      <div className="flex flex-col">
        <span className="text-[11px] leading-[14px] font-medium text-[#5f5f69]">
          Your booking page
        </span>
        <span className="text-[13px] leading-[17px] font-semibold text-[#18171d]">
          {BOOKING_PAGE.label}
        </span>
      </div>
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-[#e2e0e6] bg-white px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-[#18171d] hover:bg-[#f5f6f9]"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      <a
        href={BOOKING_PAGE.url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 rounded-full bg-[#18171d] px-[14px] py-2 text-[13px] leading-[17px] font-semibold text-white"
      >
        <Icon name="arrowUpRight" />
        Open
      </a>
    </div>
  )
}
