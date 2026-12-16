import { Link } from 'react-router-dom'
import { AUTH_FRAMES } from '../auth/frames'
import { frames as availabilityFrames } from '../dashboard/availability/frames'
import { frames as bookingFrames } from '../dashboard/frames'

interface FrameEntry {
  label: string
  path: string
  figmaFrame: string
}

const GROUPS: { title: string; frames: FrameEntry[] }[] = [
  { title: 'Registration & login', frames: AUTH_FRAMES },
  { title: 'Bookings · calls', frames: bookingFrames },
  { title: 'Bookings · availability', frames: availabilityFrames },
]

export default function FramesPage() {
  return (
    <main className="mx-auto max-w-[960px] px-4 py-12 font-geist text-[#18171d] sm:px-8">
      <h1 className="text-[28px] leading-9 font-semibold">Design states</h1>
      <p className="mt-2 text-[15px] leading-6 text-[#5f5f69]">
        Every frame in the design file, reachable by URL. Each link opens the screen in that exact
        state.
      </p>

      {GROUPS.map((group) => (
        <section key={group.title} className="mt-10">
          <h2 className="text-[12px] leading-4 font-semibold tracking-[0.08em] text-[#5f5f69] uppercase">
            {group.title} · {group.frames.length}
          </h2>
          <ul className="mt-3 divide-y divide-[#f0eeeb] rounded-[16px] border border-[#e2e0e6]">
            {group.frames.map((frame) => (
              <li key={frame.path}>
                <Link
                  to={frame.path}
                  className="flex flex-col gap-1 px-5 py-3 hover:bg-[#f5f6f9] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <span className="text-[15px] leading-6 font-medium">{frame.label}</span>
                  <span className="text-[13px] leading-5 text-[#6c6c77]">{frame.figmaFrame}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
