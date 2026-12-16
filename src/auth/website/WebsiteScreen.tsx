import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSession } from '../session'
import { BrowserFrame } from './BrowserFrame'
import { CreatorSite, SITE_WIDTH } from './CreatorSite'
import { CustomizePanel, FeatureList } from './CustomizePanel'
import { ACCENTS, FONTS } from './theme'

const DEFAULT_USERNAME = 'aanya'
const DASHBOARD_PATH = '/bookings'

export function WebsiteScreen() {
  const navigate = useNavigate()
  const { session } = useSession()
  const [accent, setAccent] = useState(ACCENTS[0])
  const [font, setFont] = useState(FONTS[0])

  return (
    <main className="mx-auto min-h-screen max-w-[1440px] bg-white px-4 pt-10 pb-16 font-inter md:px-12 xl:pb-[159px]">
      <h1 className="text-center text-[30px] leading-9 font-bold text-[#353241]">Here's your website</h1>
      <p className="mt-1 text-center text-[15px] leading-[18px] text-[#5f5f69]">
        Preview and customize the look — you can always change this later.
      </p>

      <div className="mt-[42px] flex flex-col gap-6 xl:flex-row xl:gap-[23px]">
        <BrowserFrame url={`creators.app/${session.username || DEFAULT_USERNAME}`}>
          {(viewportWidth) => (
            <CreatorSite accent={accent.color} fontFamily={font.family} scale={viewportWidth / SITE_WIDTH} />
          )}
        </BrowserFrame>
        <div className="flex min-w-0 flex-col gap-[13px] xl:mt-1 xl:max-w-[512px] xl:flex-1">
          <CustomizePanel accent={accent} font={font} onAccentChange={setAccent} onFontChange={setFont} />
          <FeatureList />
        </div>
      </div>

      <div className="mt-[42px] flex flex-col gap-[17px] text-[16px] leading-[19px] sm:flex-row">
        <button
          type="button"
          onClick={() => navigate(DASHBOARD_PATH)}
          className="h-16 rounded-lg bg-[#592eff] px-5 font-medium text-white transition-colors hover:bg-[#4a22e6] sm:w-[278px]"
        >
          Complete Building the Website
        </button>
        <button
          type="button"
          onClick={() => navigate(DASHBOARD_PATH)}
          className="h-16 rounded-lg border border-[#e2e0e6] bg-[#fafaf8] px-5 text-[#353241] transition-colors hover:bg-[#f1f0ec] sm:w-[217px]"
        >
          Skip to Dashboard
        </button>
      </div>
    </main>
  )
}
