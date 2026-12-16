import { useSearchParams } from 'react-router-dom'
import { Shell } from '../Shell'
import { CallsPage } from './CallsPage'
import { Intro } from './Intro'
import { defaultScenario, scenarios } from './scenarios'

const SETUP_KEY = 'bookings.setup'

function isSetUp() {
  try {
    return window.localStorage.getItem(SETUP_KEY) === '1'
  } catch {
    return false
  }
}

export default function BookingsPage() {
  const [params] = useSearchParams()
  const state = params.get('state')
  const scenario = state ? scenarios[state] : undefined
  const showIntro = state === 'intro' || (!scenario && !isSetUp())

  return (
    <Shell>
      {showIntro ? (
        <Intro />
      ) : (
        <CallsPage key={state ?? 'default'} scenario={scenario ?? defaultScenario} pinned={!!scenario} />
      )}
    </Shell>
  )
}
