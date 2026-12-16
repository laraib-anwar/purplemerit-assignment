import { useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'
import { Icon } from '../ui/Icon'

const rings = [
  { size: 420, opacity: 0.07 },
  { size: 300, opacity: 0.09 },
  { size: 180, opacity: 0.12 },
]

function HeroVisual() {
  return (
    <div aria-hidden className="relative hidden h-[300px] w-[360px] shrink-0 xl:block">
      {rings.map((ring) => (
        <span
          key={ring.size}
          className="absolute left-[230px] top-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white"
          style={{ width: ring.size, height: ring.size, opacity: ring.opacity }}
        />
      ))}

      <div className="absolute left-[37px] top-[77px] flex w-[260px] rotate-3 flex-col gap-2.5 rounded-[14px] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
        <div className="flex items-center gap-2">
          <span className="flex h-[25px] w-[25px] items-center justify-center rounded-full bg-[#f5f6f9] text-[9px] font-semibold leading-3 text-[#353241]">
            P
          </span>
          <div className="flex flex-1 flex-col gap-px">
            <span className="text-[13px] font-semibold leading-[17px] text-[#18171d]">
              Priya Sharma
            </span>
            <span className="whitespace-nowrap text-[11px] leading-[14px] text-[#5f5f69]">
              Video · 30 min · Thu 4:00 PM
            </span>
          </div>
          <span className="self-end text-[13px] font-semibold leading-[17px] text-[#18171d]">₹1,500</span>
        </div>
        <div className="flex items-start gap-1.5">
          <span className="flex-1 rounded-[10px] border border-[#e2e0e6] py-2 text-center text-[13px] font-semibold leading-[17px] text-[#18171d]">
            Decline
          </span>
          <span className="flex-1 rounded-[10px] bg-[#18171d] py-2 text-center text-[13px] font-semibold leading-[17px] text-white">
            Accept
          </span>
        </div>
      </div>

      <div className="absolute left-[150px] top-[210px] flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-2.5 text-[11px] font-semibold leading-[14px] text-[#18171d] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
        <Icon name="handshake" size={12} />
        Nike wants a collab call
      </div>
    </div>
  )
}

function StepNumber({ children }: { children: string }) {
  return (
    <span className="flex h-[30px] w-[30px] items-center justify-center rounded-lg bg-[#f5f6f9] text-[13px] font-semibold leading-[17px] text-[#353241]">
      {children}
    </span>
  )
}

export function Intro() {
  const navigate = useNavigate()
  const startSetup = () => navigate('/bookings/availability')

  return (
    <div className="flex max-w-[1174px] flex-col gap-5 px-4 pb-12 pt-10 sm:px-10">
      <header className="flex flex-col gap-1">
        <h1 className="text-[28px] font-semibold leading-9 text-[#18171d]">Bookings</h1>
        <p className="text-[14px] leading-[18px] text-[#5f5f69]">
          Get booked for 1:1 calls by fans and brands.
        </p>
      </header>

      <section className="flex items-center gap-10 overflow-hidden rounded-3xl bg-[#18171d] px-6 py-[52px] sm:px-14 xl:h-[404px]">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-[18px]">
          <p className="text-[12px] font-semibold leading-4 tracking-[2px] text-[#aaa8b4]">
            BOOKINGS · 1:1 CALLS
          </p>
          <h2 className="text-[28px] font-semibold leading-9 text-white sm:text-[38px] sm:leading-[46px]">
            Get paid for your time,
            <br className="hidden sm:inline" />{' '}
            and let brands come to you
          </h2>
          <p className="max-w-[520px] text-[16px] leading-[25px] text-[#c8c7d0]">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs. You
            set the hours and prices — and approve every request.
          </p>
          <Button variant="light" size="lg" onClick={startSetup}>
            Set up bookings
            <Icon name="arrow-up-right" />
          </Button>
          <p className="text-[13px] leading-[17px] text-[#9695a0]">
            Takes about 3 minutes. Nothing goes live until you share your link.
          </p>
        </div>
        <HeroVisual />
      </section>

      <section className="rounded-[20px] border border-[#e2e0e6]">
        <div className="flex items-center gap-2.5 border-b border-[#e2e0e6] px-7 py-[18px]">
          <h3 className="flex-1 text-[12px] font-semibold leading-4 tracking-[1.6px] text-[#5f5f69]">
            GET STARTED · 2 STEPS + 2 s OPTIONAL
          </h3>
          <span className="flex gap-1">
            <span className="h-1 w-7 rounded-sm bg-[#e2e0e6]" />
            <span className="h-1 w-7 rounded-sm bg-[#e2e0e6]" />
          </span>
          <span className="whitespace-nowrap text-[12px] font-medium leading-4 text-[#5f5f69]">
            0 of 2 done
          </span>
        </div>

        <div className="grid md:grid-cols-2">
          <div className="flex flex-col items-start gap-2.5 border-b border-[#e2e0e6] px-7 pb-7 pt-6 md:border-b-0 md:border-r">
            <StepNumber>1</StepNumber>
            <h4 className="text-[17px] font-semibold leading-[22px] text-[#18171d]">
              Set your hours &amp; prices
            </h4>
            <p className="text-[14px] leading-[21px] text-[#5f5f69]">
              Pick when people can book you and what each call costs — all on one page.
            </p>
            <Button className="mt-3.5" onClick={startSetup}>
              <Icon name="calendar" size={14} />
              Set hours &amp; prices
            </Button>
          </div>

          <div className="flex flex-col items-start gap-2.5 px-7 pb-7 pt-6">
            <StepNumber>2</StepNumber>
            <div className="flex items-center gap-2">
              <h4 className="text-[17px] font-semibold leading-[22px] text-[#18171d]">
                Let AI take brand calls
              </h4>
              <Chip tone="grey">Optional</Chip>
            </div>
            <p className="max-w-[490px] text-[14px] leading-[21px] text-[#5f5f69]">
              Your AI agent talks in your voice, finds out budget and timeline, and sends you a
              summary.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
