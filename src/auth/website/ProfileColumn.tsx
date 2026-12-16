import creatorAvatar from '../assets/creator-avatar.jpg'
import creatorHero from '../assets/creator-hero.jpg'
import placeholder from '../assets/placeholder-checker.png'
import { Icon } from '../components/Icon'

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips']

export function ProfileColumn() {
  return (
    <aside className="flex w-[384px] shrink-0 flex-col gap-[25px]">
      <section className="relative h-[623px] rounded-t-3xl rounded-b-2xl bg-[#f1f0ec]">
        <div className="relative h-[400px] overflow-hidden rounded-3xl">
          <img src={creatorHero} alt="" className="size-full object-cover" />
          <div className="absolute inset-x-0 top-[206px] h-[346px] bg-linear-to-b from-black/0 to-black/60" />
        </div>

        <div className="absolute inset-x-[22px] top-[348px] flex flex-col items-center gap-[15px]">
          <div className="flex flex-col items-center gap-[6px]">
            <img
              src={creatorAvatar}
              alt="Maya Chen"
              className="size-[108px] rounded-full border-[3px] border-(--site-accent) object-cover"
            />
            <h2 className="flex items-center gap-[6px] text-[22px] leading-[28.6px] font-semibold">
              Maya Chen
              <Icon name="sealCheck" className="size-[18px]" />
            </h2>
          </div>
          <p className="text-center text-[14px] leading-[18.2px] text-[#5f5f69]">
            Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a life that feels
            good, one mindful step at a time{' '}
            <span className="text-[13px] font-semibold text-(--site-accent)">see more</span>
          </p>
          <div className="flex w-full gap-[10px] leading-6 font-semibold">
            <span className="flex h-12 flex-1 items-center justify-center rounded-lg bg-(--site-accent) text-white">
              Send Enquiry
            </span>
            <span className="flex h-12 flex-1 items-center justify-center gap-[5px] rounded-xl border border-[#e2e0e6] bg-white">
              Connect
              <Icon name="caretDown" className="size-4" />
            </span>
          </div>
        </div>
      </section>

      <section className="flex h-[144px] flex-col gap-[18px] overflow-hidden rounded-2xl bg-[#f1f0ec] p-3">
        <h3 className="text-[18px] leading-[23.4px] font-semibold">Highlights</h3>
        <ul className="flex gap-2">
          {HIGHLIGHTS.map((label) => (
            <li key={label} className="flex w-[60px] shrink-0 flex-col items-center gap-[6px]">
              <span
                className="size-[60px] rounded-xl bg-cover"
                style={{ backgroundImage: `url("${placeholder}")` }}
              />
              <span className="text-[10px] leading-[13px] font-medium text-[#5f5f69]">{label}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  )
}
