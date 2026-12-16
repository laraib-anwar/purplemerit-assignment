import { Link } from 'react-router-dom'

const NAV_LINKS = ['Nav 1', 'Nav 2', 'Nav 3', 'Nav 4']
const LOGIN_PATH = '/login'

export function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-inter text-[14px] leading-[17px]">
      <header className="flex h-[65px] shrink-0 items-center justify-between gap-4 bg-[#f5f5f5] px-4 sm:px-6">
        <div aria-label="Logo" className="h-6 w-[110px] shrink bg-[#bfbfbf]" />
        <nav className="hidden gap-8 bg-white text-[#737373] lg:flex">
          {NAV_LINKS.map((label) => (
            <a key={label} href="#">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center justify-end gap-4 sm:gap-6 lg:w-[467px]">
          <Link to={LOGIN_PATH} className="py-3 text-[#000100]">
            Sign In
          </Link>
          <Link to={LOGIN_PATH} className="rounded bg-[#1e1e1e] px-4 py-2 text-white max-lg:py-3">
            Join as a Creator
          </Link>
        </div>
      </header>

      <section className="flex grow flex-col items-center gap-5 bg-[#fafafa] px-6 py-24 lg:min-h-[1331px]">
        <p className="text-[12px] leading-[15px] tracking-[1.2px] text-[#8c8c8c]">PLACEHOLDER EYEBROW TEXT</p>
        <h1 className="max-w-[760px] text-center text-[32px] leading-[1.21] font-bold text-[#333333] md:text-[48px] md:leading-[58px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="max-w-[560px] text-center text-[18px] leading-[22px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content
          is finalized.
        </p>
        <div className="flex items-start gap-3 bg-white">
          <Link to={LOGIN_PATH} className="rounded bg-[#4d4d4d] px-6 py-3 text-white">
            Get Started
          </Link>
          <a href="#" className="rounded border border-[#b3b3b3] px-6 py-3 text-[#4d4d4d]">
            Learn More
          </a>
        </div>
        <div className="flex h-[240px] w-full max-w-[1000px] items-center justify-center bg-[#d9d9d9] text-[#8c8c8c] md:h-[460px]">
          IMAGE PLACEHOLDER
        </div>
      </section>
    </div>
  )
}
