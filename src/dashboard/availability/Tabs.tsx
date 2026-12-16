import { Icon, type IconName } from './icons'
import type { TabId } from './types'

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: 'availability', label: 'Availability', icon: 'calendar' },
  { id: 'pricing', label: 'Pricing', icon: 'dollar' },
]

export function Tabs({ active, onSelect }: { active: TabId; onSelect: (tab: TabId) => void }) {
  return (
    <div
      role="tablist"
      className="flex gap-1 self-start rounded-[12px] border border-[#e2e0e6] bg-white p-1"
    >
      {TABS.map((tab) => {
        const selected = tab.id === active
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(tab.id)}
            className={`flex items-center gap-2 rounded-[9px] px-[18px] py-[9px] text-[14px] leading-[18px] ${
              selected
                ? 'bg-[#18171d] font-semibold text-white'
                : 'font-medium text-[#5f5f69] hover:text-[#18171d]'
            }`}
          >
            <Icon name={tab.icon} />
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
