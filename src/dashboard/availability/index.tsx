import { useSearchParams } from 'react-router-dom'
import { Shell } from '../Shell'
import { AvailabilityPage } from './AvailabilityPage'
import { parseFrameState } from './frames'
import { seedFor } from './seeds'

export default function Availability() {
  const [params] = useSearchParams()
  const frame = parseFrameState(params.get('state'))
  const showTabs = params.get('tabs') === '1'

  return (
    <Shell>
      <AvailabilityPage key={`${frame}-${showTabs}`} seed={seedFor(frame, showTabs)} />
    </Shell>
  )
}
