import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

/** Top-right reminder for the next call; `live` switches it to the "call has started" variant. */
export function CallNotification({ live }: { live: boolean }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(true)
  const dismiss = () => setOpen(false)

  if (!open) return null

  return (
    <div
      role="alert"
      className="fixed right-4 top-[68px] z-30 flex w-[360px] max-w-[calc(100vw-32px)] flex-col gap-3 rounded-2xl border border-[#e2e0e6] bg-white p-4 font-geist shadow-[0_12px_32px_rgba(0,0,0,0.18)] sm:right-6 lg:top-6"
    >
      <div className="flex items-start gap-3">
        <Avatar name="Kabir Singh" size={40} />
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          {live ? (
            <p className="flex items-center gap-1.5 text-[11px] font-semibold leading-[14px] tracking-[0.4px] text-[#be2828]">
              <span className="h-2 w-2 rounded-full bg-[#d94848]" />
              LIVE NOW
            </p>
          ) : (
            <p className="text-[11px] font-semibold leading-[14px] tracking-[0.4px] text-[#5f5f69]">
              STARTS IN 10 MIN
            </p>
          )}
          <h2 className="text-[15px] font-semibold leading-5 text-[#18171d]">
            {live ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}
          </h2>
          <p className="text-[12px] leading-4 text-[#5f5f69]">Kabir Singh · Video · 30 min</p>
        </div>
        <button
          type="button"
          aria-label="Close notification"
          onClick={dismiss}
          className="-m-1 flex p-1 text-[#8a8a96] hover:text-[#18171d]"
        >
          <Icon name="close" size={14} />
        </button>
      </div>

      <div className="flex items-start gap-2">
        <Button variant="secondary" className="flex-1" onClick={dismiss}>
          {live ? 'Dismiss' : 'Remind me in 5 min'}
        </Button>
        <Button
          variant={live ? 'danger' : 'primary'}
          className="flex-1"
          onClick={() => navigate(`/bookings?state=${live ? 'live' : 'join-soon'}`)}
        >
          <Icon name="video" size={14} />
          {live ? 'Join now' : 'Open lobby'}
        </Button>
      </div>
    </div>
  )
}
