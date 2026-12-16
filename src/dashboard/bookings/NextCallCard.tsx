import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { firstName, type UpcomingCall } from './data'
import type { CallPhase } from './scenarios'

const copy = {
  scheduled: {
    chip: 'Next call',
    timing: 'in 2h 15m',
    action: 'Opens at 3:50 PM',
    variant: 'muted',
  },
  soon: { chip: 'Next call', timing: 'in 8 min', action: 'Join call', variant: 'light' },
  live: { chip: 'Live now', timing: 'Started 2 min ago', action: 'Join now', variant: 'danger' },
} as const

function hint(phase: CallPhase, name: string) {
  if (phase === 'live') return `${name} is waiting for you.`
  if (phase === 'soon') return `Check your camera and mic in the lobby before ${name} joins.`
  return 'You can join 10 minutes before the call.'
}

export function NextCallCard({ call, phase }: { call: UpcomingCall; phase: CallPhase }) {
  const text = copy[phase]
  const day = call.day.charAt(0) + call.day.slice(1).toLowerCase()

  return (
    <section className="flex flex-col gap-3.5 rounded-[14px] bg-[#18171d] p-5">
      <div className="flex items-center justify-between gap-2">
        <Chip tone="dark">{text.chip}</Chip>
        <span className="text-[12px] font-medium leading-4 text-[#c8c7d0]">{text.timing}</span>
      </div>
      <div className="flex items-center gap-3">
        <Avatar name={call.name} size={40} tone="dark" />
        <div className="flex min-w-0 flex-col gap-[3px]">
          <h3 className="text-[15px] font-semibold leading-5 text-white">{call.name}</h3>
          <p className="text-[12px] leading-4 text-[#c8c7d0]">
            {day} · {call.startTime} · {call.kind} · {call.minutes} min
          </p>
        </div>
      </div>
      <Button variant={text.variant} disabled={phase === 'scheduled'} className="w-full">
        {text.action}
      </Button>
      <p className="text-[11px] leading-[14px] text-[#8a8a96]">{hint(phase, firstName(call))}</p>
    </section>
  )
}
