import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Icon } from '../ui/Icon'
import { callIcon, type CallRequest } from './data'
import type { CallsLayout } from './scenarios'

type RequestCardProps = {
  request: CallRequest
  layout: CallsLayout
  selected?: boolean
  onViewDetails: () => void
  onAccept: () => void
  onDecline: () => void
}

export function RequestCard({
  request,
  layout,
  selected = false,
  onViewDetails,
  onAccept,
  onDecline,
}: RequestCardProps) {
  return (
    <article
      className={`flex flex-col gap-3.5 rounded-[14px] p-4 sm:p-5 ${
        selected ? 'border-2 border-[#18171d]' : 'border border-[#e2e0e6]'
      }`}
    >
      <div className="flex min-h-12 items-start gap-2">
        <Avatar
          name={request.name}
          photo={layout.photos ? request.photo : undefined}
          photoBg={request.photoBg}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[15px] font-semibold leading-5 text-[#18171d]">{request.name}</h3>
            <Chip icon={callIcon[request.kind]}>
              {request.kind} · {request.minutes} min
            </Chip>
          </div>
          <p className="text-[13px] leading-[17px] text-[#5f5f69]">
            {request.handle} · {request.history}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="text-[15px] font-semibold leading-5 text-[#18171d]">
            {request.price}
          </span>
          <Chip tone="amber" icon="clock" iconSize={11}>
            Respond in {request.respondIn}
          </Chip>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2">
        <p className="flex items-center gap-1.5 text-[13px] font-medium leading-[17px] text-[#353241]">
          <Icon name="calendar" size={14} className="text-[#5f5f69]" />
          {request.dateLabel} · {request.time}
        </p>
        {layout.conflictNote && request.conflict && (
          <p
            className={`flex min-h-[22px] items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium leading-[14px] text-[#353241] ${
              layout.photos ? 'bg-[#f5f6f9]' : 'bg-white'
            }`}
          >
            <Icon name="clock" size={11} />
            {request.conflict} · the first one you accept gets the slot
          </p>
        )}
        {layout.quotes && (
          <p className="text-[13px] leading-[19px] text-[#5f5f69]">{request.quote}</p>
        )}
      </div>

      <div className="flex min-h-[35px] flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onViewDetails}
          className="flex items-center gap-1 text-[13px] font-medium leading-[17px] text-[#353241] hover:underline"
        >
          View details
          <Icon name="caret-right" size={12} />
        </button>
        <span className="flex-1" />
        <Button variant="secondary" onClick={onDecline}>
          Decline
        </Button>
        <Button onClick={onAccept}>
          {layout.acceptIcon && <Icon name="check" size={14} />}
          Accept
        </Button>
      </div>
    </article>
  )
}
