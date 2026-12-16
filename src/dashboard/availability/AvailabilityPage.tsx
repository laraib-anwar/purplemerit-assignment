import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarterCard } from './BarterCard'
import { BookingLinkPill } from './BookingLinkPill'
import { BookingRules } from './BookingRules'
import { PageHeader } from './PageHeader'
import { PricingPanel } from './PricingPanel'
import { SavedToast } from './SavedToast'
import type { PageSeed } from './seeds'
import { Tabs } from './Tabs'
import type { LeavePrompt, TabId } from './types'
import { UnavailableDays } from './UnavailableDays'
import { UnavailableModal } from './UnavailableModal'
import { UnsavedChangesModal } from './UnsavedChangesModal'
import { useAvailability } from './useAvailability'
import { useLeaveGuard } from './useLeaveGuard'
import { WeeklyHours } from './WeeklyHours'

export function AvailabilityPage({ seed }: { seed: PageSeed }) {
  const navigate = useNavigate()
  const store = useAvailability(seed)
  const { settings, dirty, status } = store

  const [tab, setTab] = useState<TabId>('availability')
  const [slotDraft, setSlotDraft] = useState(seed.slotDraft)
  const [copyDraft, setCopyDraft] = useState(seed.copyDraft)
  const [unavailableDraft, setUnavailableDraft] = useState(seed.unavailableDraft)
  const [leavePrompt, setLeavePrompt] = useState<LeavePrompt | null>(seed.leavePrompt)

  const askBeforeLeaving = useCallback((to: string) => setLeavePrompt({ kind: 'leave', to }), [])
  useLeaveGuard(dirty && leavePrompt === null, askBeforeLeaving)

  const selectTab = (next: TabId) => {
    if (next === 'pricing' && dirty) setLeavePrompt({ kind: 'switch-tab' })
    else setTab(next)
  }

  const proceed = (prompt: LeavePrompt) => {
    if (prompt.kind === 'leave') navigate(prompt.to)
    else setTab('pricing')
  }

  const resolvePrompt = async (action: 'discard' | 'save') => {
    if (!leavePrompt) return
    setLeavePrompt(null)
    setSlotDraft(null)
    setCopyDraft(null)
    if (action === 'discard') store.discard()
    else await store.save()
    proceed(leavePrompt)
  }

  return (
    <div className="@container font-geist text-[#18171d]">
      <div className="flex flex-col gap-6 px-5 pt-7 pb-24 lg:pr-10 lg:pl-[34px]">
        <PageHeader
          title={seed.showTabs ? 'Availability & pricing' : 'Availability'}
          timezone={settings.timezone}
          onTimezoneChange={store.setTimezone}
          showSave={tab === 'availability'}
          dirty={dirty}
          status={status}
          onSave={store.save}
        />

        {seed.showTabs && <Tabs active={tab} onSelect={selectTab} />}

        {tab === 'pricing' ? (
          <PricingPanel />
        ) : (
          <div className="flex flex-col gap-6 @[900px]:flex-row @[900px]:items-start">
            <div className="min-w-0 flex-1">
              <WeeklyHours
                store={store}
                slotDraft={slotDraft}
                onSlotDraftChange={setSlotDraft}
                copyDraft={copyDraft}
                onCopyDraftChange={setCopyDraft}
              />
            </div>
            <div className="flex flex-col gap-4 @[900px]:w-[360px] @[900px]:shrink-0">
              <UnavailableDays
                periods={settings.unavailable}
                onRemove={store.removeUnavailable}
                onAdd={() => setUnavailableDraft({ start: null, end: null, note: '' })}
              />
              <BookingRules
                value={settings.rules}
                onChange={store.setRule}
                onReset={store.resetRules}
              />
              {seed.showBarter && <BarterCard />}
            </div>
          </div>
        )}
      </div>

      {status === 'saved' ? <SavedToast /> : <BookingLinkPill />}

      {unavailableDraft && (
        <UnavailableModal
          draft={unavailableDraft}
          existing={settings.unavailable}
          onCancel={() => setUnavailableDraft(null)}
          onAdd={(period) => {
            store.addUnavailable(period)
            setUnavailableDraft(null)
          }}
        />
      )}

      {leavePrompt && (
        <UnsavedChangesModal
          kind={leavePrompt.kind}
          onDiscard={() => resolvePrompt('discard')}
          onSave={() => resolvePrompt('save')}
          onStay={() => setLeavePrompt(null)}
        />
      )}
    </div>
  )
}
