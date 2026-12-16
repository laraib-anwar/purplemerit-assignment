import { Link } from 'react-router-dom'
import { Icon } from './icons'
import { TimezoneSelect } from './TimezoneSelect'
import type { SaveStatus } from './types'

interface PageHeaderProps {
  title: string
  timezone: string
  onTimezoneChange: (zone: string) => void
  /** Hidden when the active tab has nothing to save. */
  showSave: boolean
  dirty: boolean
  status: SaveStatus
  onSave: () => void
}

export function PageHeader({
  title,
  timezone,
  onTimezoneChange,
  showSave,
  dirty,
  status,
  onSave,
}: PageHeaderProps) {
  const saving = status === 'saving'

  return (
    <>
      <Link
        to="/bookings"
        className="flex items-center gap-[6px] self-start text-[13px] leading-[17px] font-medium text-[#5f5f69] hover:text-[#18171d]"
      >
        <Icon name="arrowLeft" />
        Bookings
      </Link>

      <header className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[240px] flex-1 flex-col gap-[6px]">
          <h1 className="text-[24px] leading-[31px] font-semibold text-[#18171d]">{title}</h1>
          <p className="text-[14px] leading-[18px] text-[#5f5f69]">
            Set when people can book you, and what your calls cost.
          </p>
        </div>
        <TimezoneSelect value={timezone} onChange={onTimezoneChange} />
        {showSave && (
          <button
            type="button"
            disabled={!dirty && !saving}
            aria-busy={saving}
            onClick={saving ? undefined : onSave}
            className={`rounded-[10px] px-[18px] py-[11px] text-[14px] leading-[18px] font-semibold whitespace-nowrap ${
              saving
                ? 'cursor-progress bg-[#353241] text-white'
                : 'bg-[#18171d] text-white disabled:bg-[#eceae7] disabled:text-[#a09fa8]'
            }`}
          >
            {saving ? 'Saving…' : 'Save availability'}
          </button>
        )}
      </header>
    </>
  )
}
