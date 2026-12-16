import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { callIcon, type UpcomingCall } from './data'
import type { CallPhase, CallsLayout } from './scenarios'

function CancelAllMenu({ className, onCancelAll }: { className: string; onCancelAll: () => void }) {
  return (
    <div
      role="menu"
      className={`absolute z-20 w-[200px] rounded-xl border border-[#e2e0e6] bg-[#e5484d] p-1.5 ${className}`}
    >
      <button
        type="button"
        role="menuitem"
        onClick={onCancelAll}
        className="w-full rounded-lg px-2.5 py-[9px] text-center text-[13px] font-medium leading-[17px] text-white hover:bg-white/10"
      >
        Cancel all upcoming calls
      </button>
    </div>
  )
}

function CallStatus({ phase }: { phase: CallPhase }) {
  const base =
    'flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[12px] font-medium leading-4'

  if (phase === 'live') {
    return (
      <>
        <span className={`${base} bg-[#ffebeb] text-[#be2828]`}>
          <span className="h-1.5 w-1.5 rounded-full bg-[#d94848]" />
          Live
        </span>
        <Button variant="danger">
          <Icon name="video" size={14} />
          Join now
        </Button>
      </>
    )
  }
  if (phase === 'soon') {
    return (
      <>
        <span className={`${base} bg-[#eafaf0] text-[#2e9260]`}>
          <Icon name="clock" size={12} />
          Starts in 8 min
        </span>
        <Button>
          <Icon name="video" size={14} />
          Join
        </Button>
      </>
    )
  }
  return (
    <span className={`${base} bg-white text-[#353241]`}>
      <Icon name="clock" size={12} />
      Starts in 2h 15m
    </span>
  )
}

type UpcomingListProps = {
  calls: UpcomingCall[]
  layout: CallsLayout
  phase: CallPhase
  /** Row id whose menu is open, or `'detached'` for the free-standing placement. */
  menuFor: string | null
  onToggleMenu: (id: string) => void
  onCancelAll: () => void
}

export function UpcomingList({
  calls,
  layout,
  phase,
  menuFor,
  onToggleMenu,
  onCancelAll,
}: UpcomingListProps) {
  if (calls.length === 0) {
    return (
      <p className="rounded-[14px] border border-[#e2e0e6] px-5 py-8 text-center text-[13px] leading-[17px] text-[#5f5f69]">
        No upcoming calls. Accepted requests will show up here.
      </p>
    )
  }

  return (
    <div className="relative">
      <ul className="divide-y divide-[#e2e0e6] rounded-[14px] border border-[#e2e0e6]">
        {calls.map((call) => {
          const isToday = call.day === 'TODAY'
          return (
            <li key={call.id} className="relative flex flex-wrap items-center justify-end gap-4 px-4 py-4 sm:px-5">
              <div
                className={`flex h-[54px] shrink-0 flex-col items-center gap-0.5 rounded-[10px] py-2 ${
                  layout.photos ? 'w-[54px]' : 'w-14'
                } ${isToday ? 'bg-[#18171d]' : 'bg-[#f5f6f9]'}`}
              >
                <span
                  className={`text-[10px] font-semibold leading-[13px] tracking-[0.5px] ${
                    isToday ? 'text-[#c8c7d0]' : 'text-[#8a8a96]'
                  }`}
                >
                  {call.day}
                </span>
                <span
                  className={`text-[18px] font-semibold leading-[23px] ${
                    isToday ? 'text-white' : 'text-[#18171d]'
                  }`}
                >
                  {call.date}
                </span>
              </div>

              <div className="flex min-w-[190px] flex-1 items-start gap-2">
                <Avatar
                  name={call.name}
                  photo={layout.photos ? call.photo : undefined}
                  photoBg={call.photoBg}
                />
                <div className="flex min-w-0 flex-col gap-1">
                  <h3 className="text-[14px] font-semibold leading-[18px] text-[#18171d]">
                    {call.name}
                  </h3>
                  <p className="flex items-center gap-2 text-[13px] leading-[17px] text-[#5f5f69]">
                    <Icon name={callIcon[call.kind]} size={13} />
                    {call.time} · {call.kind} · {call.minutes} min · {call.price}
                  </p>
                </div>
              </div>

              {isToday ? <CallStatus phase={phase} /> : <Button variant="secondary">Details</Button>}

              <button
                type="button"
                aria-label={`More options for ${call.name}`}
                aria-expanded={menuFor === call.id}
                onClick={() => onToggleMenu(call.id)}
                className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg text-[#353241] hover:bg-[#f5f6f9]"
              >
                <Icon name="dots" />
              </button>

              {menuFor === call.id && (
                <CancelAllMenu className="right-5 top-[64px]" onCancelAll={onCancelAll} />
              )}
            </li>
          )
        })}
      </ul>

      {menuFor === 'detached' && (
        <CancelAllMenu className="left-1/2 top-[calc(100%+45px)] -translate-x-1/2 xl:left-[287px] xl:translate-x-0" onCancelAll={onCancelAll} />
      )}
    </div>
  )
}
