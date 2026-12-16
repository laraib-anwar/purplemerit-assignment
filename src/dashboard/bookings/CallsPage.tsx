import { useCallback, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Toast } from '../ui/Toast'
import {
  firstName,
  initialRequests,
  initialUpcoming,
  toUpcoming,
  type CallRequest,
  type UpcomingCall,
} from './data'
import { DeclineModal } from './DeclineModal'
import { NextCallCard } from './NextCallCard'
import { RequestCard } from './RequestCard'
import { RequestDetailsPanel } from './RequestDetailsPanel'
import type { Scenario } from './scenarios'
import { AiBanner, BookingLinkCard, SideStats } from './SideCards'
import { StatsRow } from './StatsRow'
import { UpcomingList } from './UpcomingList'

type Lists = { requests: CallRequest[]; upcoming: UpcomingCall[] }
type ToastState = { message: string; restore: Lists }

function SectionHead({ title, count, hint }: { title: string; count: number; hint?: string }) {
  return (
    <div className="flex min-h-[18px] flex-wrap items-center gap-2">
      <h2 className="text-[11px] font-semibold leading-[14px] tracking-[0.6px] text-[#5f5f69]">
        {title}
      </h2>
      <span className="rounded-full bg-[#f5f6f9] px-[7px] py-0.5 text-[11px] font-semibold leading-[14px] text-[#18171d]">
        {count}
      </span>
      <span className="flex-1" />
      {hint && <p className="text-[12px] leading-4 text-[#8a8a96]">{hint}</p>}
    </div>
  )
}

function AudienceToggle() {
  const [audience, setAudience] = useState<'Brands' | 'Fans'>('Fans')
  return (
    <div className="flex gap-1 rounded-xl border border-[#e2e0e6] bg-white p-1">
      {(['Brands', 'Fans'] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={audience === option}
          onClick={() => setAudience(option)}
          className={`rounded-[9px] px-[18px] py-2 text-[14px] leading-[18px] ${
            audience === option
              ? 'bg-[#18171d] font-semibold text-white'
              : 'font-medium text-[#5f5f69]'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function Section({ children }: { children: ReactNode }) {
  return <section className="flex flex-col gap-3">{children}</section>
}

export function CallsPage({ scenario, pinned }: { scenario: Scenario; pinned: boolean }) {
  const navigate = useNavigate()
  const { layout, phase } = scenario

  const [lists, setLists] = useState<Lists>(() => ({
    requests: initialRequests.filter((request) => request.id !== scenario.declinedId),
    upcoming: initialUpcoming,
  }))
  const [detailsId, setDetailsId] = useState(scenario.detailsId ?? null)
  const [declineId, setDeclineId] = useState(scenario.declineId ?? null)
  const [menuFor, setMenuFor] = useState<string | null>(scenario.menuOpen ? 'detached' : null)
  const [hasDeclined, setHasDeclined] = useState(!!scenario.declinedId)
  const [toast, setToast] = useState<ToastState | null>(() => {
    const declined = initialRequests.find((request) => request.id === scenario.declinedId)
    return declined
      ? {
          message: declinedMessage(declined),
          restore: { requests: initialRequests, upcoming: initialUpcoming },
        }
      : null
  })

  const { requests, upcoming } = lists
  const find = (id: string | null) => requests.find((request) => request.id === id)
  const detailsRequest = find(detailsId)
  const declineRequest = find(declineId)
  const dismissToast = useCallback(() => setToast(null), [])
  const closeDetails = useCallback(() => setDetailsId(null), [])
  const closeDecline = useCallback(() => setDeclineId(null), [])

  const accept = (request: CallRequest) => {
    setLists({
      requests: requests.filter((item) => item.id !== request.id),
      upcoming: [...upcoming, toUpcoming(request)].sort((a, b) => a.date - b.date),
    })
    setDetailsId(null)
    setToast({ message: `Call with ${firstName(request)} confirmed`, restore: lists })
  }

  const decline = (request: CallRequest) => {
    setLists({ requests: requests.filter((item) => item.id !== request.id), upcoming })
    setDeclineId(null)
    setDetailsId(null)
    setHasDeclined(true)
    setToast({ message: declinedMessage(request), restore: lists })
  }

  const cancelAll = () => {
    setLists({ requests, upcoming: [] })
    setMenuFor(null)
    setToast({ message: 'All upcoming calls cancelled', restore: lists })
  }

  const undo = () => {
    if (toast) setLists(toast.restore)
    setToast(null)
  }

  const openAvailability = () => navigate('/bookings/availability')

  return (
    <div
      className={`flex max-w-[1174px] flex-col px-4 pb-12 pt-8 font-geist sm:pl-[34px] sm:pr-10 ${
        layout.tightSections ? 'gap-6' : 'gap-8'
      }`}
    >
      <header className="flex flex-wrap items-start gap-3">
        <div className="flex min-w-[240px] flex-1 flex-col gap-1.5">
          <h1 className="text-[24px] font-semibold leading-[31px] text-[#18171d]">Bookings</h1>
          <p className="text-[14px] leading-[18px] text-[#5f5f69]">
            Manage 1:1 call requests from fans and brands, and your upcoming calls.
          </p>
        </div>
        <Button variant="secondary" size="md" className="mt-1.5" onClick={openAvailability}>
          <Icon name="calendar" />
          Manage availability &amp; Pricing
        </Button>
        {layout.brandCallButton && (
          <Button size="md" className="mt-2">
            <Icon name="handshake" />
            Schedule a brand call
          </Button>
        )}
      </header>

      {layout.statsRow && <StatsRow />}

      <div className="flex flex-col gap-6 xl:flex-row">
        <div className={`flex min-w-0 flex-1 flex-col ${layout.tightColumn ? 'gap-5' : 'gap-6'}`}>
          <div className="flex items-center justify-between gap-3">
            {layout.audienceToggle ? <AudienceToggle /> : <span />}
            <button
              type="button"
              className={`flex items-center gap-1 font-medium text-[#353241] hover:underline ${
                layout.smallPastLink ? 'text-[13px] leading-[17px]' : 'text-[14px] leading-[18px]'
              }`}
            >
              Past calls
              <Icon name="caret-right" size={12} />
            </button>
          </div>

          <Section>
            <SectionHead
              title="NEEDS YOUR RESPONSE"
              count={requests.length}
              hint="Unanswered requests expire after 48h, or 2h before the call"
            />
            {requests.length === 0 && (
              <p className="rounded-[14px] border border-[#e2e0e6] px-5 py-8 text-center text-[13px] leading-[17px] text-[#5f5f69]">
                You’re all caught up. New requests will appear here.
              </p>
            )}
            {requests.map((request) => (
              <RequestCard
                key={request.id}
                request={request}
                layout={layout}
                selected={pinned && detailsId === request.id}
                onViewDetails={() => setDetailsId(request.id)}
                onAccept={() => accept(request)}
                onDecline={() => setDeclineId(request.id)}
              />
            ))}
          </Section>

          <Section>
            <SectionHead title="UPCOMING" count={upcoming.length} />
            <UpcomingList
              calls={upcoming}
              layout={layout}
              phase={phase}
              menuFor={menuFor}
              onToggleMenu={(id) => setMenuFor(menuFor === id ? null : id)}
              onCancelAll={cancelAll}
            />
          </Section>
        </div>

        <aside className="flex w-full shrink-0 flex-col gap-4 xl:w-[340px]">
          {(layout.sideStats || hasDeclined) && (
            <SideStats fanRequests={requests.length} upcoming={upcoming.length} />
          )}
          {upcoming[0] && <NextCallCard call={upcoming[0]} phase={phase} />}
          <AiBanner />
          {layout.bookingLink && <BookingLinkCard />}
        </aside>
      </div>

      {detailsRequest && (
        <RequestDetailsPanel
          request={detailsRequest}
          onClose={closeDetails}
          onAccept={() => accept(detailsRequest)}
          onDecline={() => setDeclineId(detailsRequest.id)}
        />
      )}

      {declineRequest && (
        <DeclineModal
          request={declineRequest}
          onCancel={closeDecline}
          onConfirm={() => decline(declineRequest)}
        />
      )}

      {toast && (
        <Toast
          message={toast.message}
          actionLabel="Undo"
          onAction={undo}
          onDismiss={dismissToast}
          duration={pinned ? 0 : 6000}
        />
      )}
    </div>
  )
}

function declinedMessage(request: CallRequest) {
  return `Request declined · ${firstName(request)} is refunded ${request.price}`
}
