import { useState } from 'react'
import { Button } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { Icon } from '../ui/Icon'
import { Overlay } from '../ui/Overlay'
import { declineReasons, firstName, MESSAGE_LIMIT, type CallRequest } from './data'

type DeclineModalProps = {
  request: CallRequest
  onCancel: () => void
  onConfirm: () => void
}

export function DeclineModal({ request, onCancel, onConfirm }: DeclineModalProps) {
  const [reason, setReason] = useState(declineReasons[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const name = firstName(request)

  return (
    <Overlay onClose={onCancel}>
      <div
        role="dialog"
        aria-modal
        aria-labelledby="decline-title"
        className="flex max-h-full w-full max-w-[560px] flex-col gap-[18px] overflow-y-auto rounded-[18px] bg-white p-5 sm:mt-2 sm:p-7 font-geist shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
      >
        <header className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
            <h2 id="decline-title" className="text-[19px] font-semibold leading-[25px] text-[#18171d]">
              Decline {name}’s request?
            </h2>
            <p className="text-[13px] leading-[17px] text-[#5f5f69]">
              {request.dateLabel} · {request.startTime} · {request.kind} · {request.minutes} min ·{' '}
              {request.price}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onCancel}
            className="-m-1 flex p-1 text-[#5f5f69] hover:text-[#18171d]"
          >
            <Icon name="close" size={18} />
          </button>
        </header>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-[13px] font-semibold leading-[17px] text-[#353241]">
            Reason
          </legend>
          <div className="flex flex-wrap items-start gap-2">
            {declineReasons.map((option) => {
              const selected = option === reason
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setReason(option)}
                  className={`rounded-full px-3 py-[7px] text-[13px] font-medium leading-[17px] ${
                    selected
                      ? 'bg-[#18171d] text-white'
                      : 'border border-[#e2e0e6] bg-white text-[#353241] hover:bg-[#f5f6f9]'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="decline-message"
            className="flex gap-1.5 text-[13px] font-semibold leading-[17px] text-[#353241]"
          >
            Message for {name}
            <span className="font-normal text-[#8a8a96]">(optional)</span>
          </label>
          <p className="text-[12px] leading-[17px] text-[#5f5f69]">
            {name} will see this. A short note on why helps.
          </p>
          <div className="flex flex-col gap-2.5 rounded-[10px] border-[1.5px] border-[#e2e0e6] bg-white px-3.5 pb-2.5 pt-3 focus-within:border-[#18171d]">
            <textarea
              id="decline-message"
              autoFocus
              rows={2}
              maxLength={MESSAGE_LIMIT}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={`e.g. “So sorry ${name}, I’m travelling that day — would love to chat another time!”`}
              className="w-full resize-none bg-transparent pl-[3px] text-[14px] leading-[21px] text-[#18171d] caret-[#18171d] outline-none placeholder:text-[#a09fa8]"
            />
            <span className="self-end text-[11px] leading-[14px] text-[#8a8a96]">
              {message.length} / {MESSAGE_LIMIT}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Checkbox
            checked={sendLink}
            onChange={setSendLink}
            label={`Send my booking link so ${name} can pick another time`}
          />
          <div className="flex flex-col gap-0.5">
            <span className="text-[14px] font-medium leading-[18px] text-[#18171d]">
              Send my booking link so {name} can pick another time
            </span>
            <span className="text-[12px] leading-4 text-[#5f5f69]">
              They’ll see your open times for the next 30 days.
            </span>
          </div>
        </div>

        <p className="flex items-center gap-2 rounded-[10px] bg-[#f5f6f9] px-3 py-2.5 text-[12px] leading-[17px] text-[#353241]">
          <Icon name="wallet" size={14} />
          {name} gets {request.possessive} {request.price} back automatically. The slot opens up for others.
        </p>

        <footer className="flex items-start justify-end gap-2.5">
          <Button variant="secondary" size="md" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={onConfirm}>
            Decline request
          </Button>
        </footer>
      </div>
    </Overlay>
  )
}
