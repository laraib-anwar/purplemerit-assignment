import type { ReactNode } from 'react'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Icon } from '../ui/Icon'
import { Overlay } from '../ui/Overlay'
import { callIcon, firstName, type CallRequest } from './data'

function DetailRow({
  icon,
  label,
  value,
  note,
}: {
  icon: string
  label: string
  value: ReactNode
  note?: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5f6f9] text-[#353241]">
        <Icon name={icon} size={15} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[12px] leading-4 text-[#5f5f69]">{label}</span>
        <span className="text-[14px] font-semibold leading-[18px] text-[#18171d]">{value}</span>
        {note && <span className="text-[12px] leading-[17px] text-[#8a8a96]">{note}</span>}
      </div>
    </div>
  )
}

type RequestDetailsPanelProps = {
  request: CallRequest
  onClose: () => void
  onAccept: () => void
  onDecline: () => void
}

export function RequestDetailsPanel({
  request,
  onClose,
  onAccept,
  onDecline,
}: RequestDetailsPanelProps) {
  const name = firstName(request)

  return (
    <Overlay onClose={onClose} dim={0.22} align="right">
      <aside
        role="dialog"
        aria-label={`Request from ${request.name}`}
        className="flex h-full w-full flex-col gap-5 overflow-y-auto bg-white p-5 sm:max-w-[500px] sm:rounded-l-2xl sm:p-7 font-geist shadow-[-8px_0_32px_rgba(0,0,0,0.16)]"
      >
        <header className="flex items-start gap-3.5">
          <Avatar name={request.name} size={52} />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h2 className="text-[19px] font-semibold leading-[25px] text-[#18171d]">
              {request.name}
            </h2>
            <p className="text-[13px] leading-[17px] text-[#5f5f69]">
              {request.handle} · Fan since {request.fanSince}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Chip tone="grey">{request.history}</Chip>
              <Chip tone="amber" icon="clock" iconSize={11}>
                Respond in {request.respondIn}
              </Chip>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="-m-1 flex p-1 text-[#5f5f69] hover:text-[#18171d]"
          >
            <Icon name="close" size={19} />
          </button>
        </header>

        <hr className="border-[#e2e0e6]" />

        <div className="flex flex-col gap-3.5">
          <DetailRow
            icon={callIcon[request.kind]}
            label="Call"
            value={`${request.kind} call · ${request.minutes} min`}
          />
          <DetailRow
            icon="calendar"
            label="When"
            value={`${request.dateLabel} · ${request.time} IST`}
            note={
              request.conflict && `${request.conflict} — the first one you accept gets the slot`
            }
          />
          <DetailRow
            icon="wallet"
            label="Payment"
            value={`${request.price} paid`}
            note={`Held safely until you accept. Refunded to ${name} automatically if you decline.`}
          />
        </div>

        <section className="flex flex-col gap-1.5 rounded-xl bg-[#f5f6f9] px-4 py-3.5">
          <h3 className="text-[12px] font-semibold leading-4 text-[#5f5f69]">
            Message from {name}
          </h3>
          <p className="text-[14px] leading-[21px] text-[#353241]">{request.message}</p>
        </section>

        <div className="min-h-0 flex-1" />

        <footer className="flex items-center justify-end gap-2.5 border-t border-[#e2e0e6] pt-4">
          <Button variant="dangerOutline" size="md" onClick={onDecline}>
            Decline
          </Button>
          <Button size="md" onClick={onAccept}>
            Accept
          </Button>
        </footer>
      </aside>
    </Overlay>
  )
}
