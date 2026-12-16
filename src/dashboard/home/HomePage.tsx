import { useSearchParams } from 'react-router-dom'
import { Shell } from '../Shell'
import { CallNotification } from './CallNotification'

const statCards = [0, 1, 2, 3]
const lineWidths = [320, 220, 320, 220, 320, 220]

function PlaceholderPanel() {
  return (
    <div className="flex h-[380px] flex-col gap-3 rounded-[14px] border border-[#e2e0e6] bg-white p-5">
      {lineWidths.map((width, index) => (
        <span
          key={index}
          className={`h-2.5 max-w-full rounded-[5px] ${index === 0 ? 'bg-[#d8d5cf]' : 'bg-[#e2e0e6]'}`}
          style={{ width }}
        />
      ))}
    </div>
  )
}

export default function HomePage() {
  const [params] = useSearchParams()
  const live = params.get('state') === 'live'

  return (
    <Shell>
      <div className="flex max-w-[1174px] flex-col gap-6 px-4 py-8 font-geist sm:pl-[34px] sm:pr-10">
        <h1 className="text-[24px] font-semibold leading-[31px] text-[#18171d]">
          Good afternoon, Aanya
        </h1>
        <p className="text-[14px] leading-[18px] text-[#5f5f69]">
          Here’s what’s happening with your page today.
        </p>
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {statCards.map((card) => (
            <div
              key={card}
              className="flex h-[110px] flex-col gap-2.5 rounded-[14px] border border-[#e2e0e6] bg-white p-5"
            >
              <span className="h-2.5 w-[90px] rounded-[5px] bg-[#d8d5cf]" />
              <span className="h-[22px] w-[60px] rounded-md bg-[#e2e0e6]" />
            </div>
          ))}
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <PlaceholderPanel />
          <PlaceholderPanel />
        </div>
      </div>
      <CallNotification key={live ? 'live' : 'upcoming'} live={live} />
    </Shell>
  )
}
