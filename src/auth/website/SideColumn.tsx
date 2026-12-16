import { cn } from '../lib/cn'

const PLANS = [
  { name: 'Community', price: '₹199', description: 'Community posts & Lives', spacing: 'gap-[9px]' },
  { name: 'Inner Circle', price: '₹599', description: 'Everything + 1:1 access', spacing: 'gap-[6px]' },
]

export function SideColumn() {
  return (
    <aside className="flex min-w-0 flex-1 flex-col">
      <section className="relative h-[280px] overflow-hidden rounded-3xl bg-linear-to-b from-(--site-accent) to-[#1f192f] text-white">
        <span className="absolute top-[-80px] left-[160px] size-[220px] rounded-full bg-white/8" />
        <span className="absolute top-5 left-5 flex items-center gap-[6px] rounded-lg bg-white/16 px-[10px] py-[5px] text-[11px] leading-[14.3px] font-semibold">
          <span className="size-[6px] rounded-full bg-[#ff6666]" />
          UPCOMING EVENT
        </span>
        <h3 className="absolute top-[153px] left-5 text-[20px] leading-[26px] font-semibold">
          Live Q&A: Building a
          <br />
          Slow Morning Routine
        </h3>
        <p className="absolute top-[218px] left-5 text-[13px] leading-[17px] text-white/75">Sun, Aug 24 · 7:00 PM</p>
        <span className="absolute top-[226px] left-5 rounded-[10px] bg-white px-4 py-[9px] text-[13px] leading-[17px] font-semibold text-[#353241]">
          Set Reminder
        </span>
      </section>
      <div className="mt-2 flex justify-center gap-[6px]">
        <span className="h-[6px] w-4 rounded-full bg-[#353241]" />
        <span className="size-[6px] rounded-full bg-[#e2e0e6]" />
        <span className="size-[6px] rounded-full bg-[#e2e0e6]" />
      </div>

      <div className="mt-[25px] flex items-center justify-between font-semibold">
        <h3 className="text-[18px] leading-[23.4px]">Subscriptions</h3>
        <span className="text-[13px] leading-[17px] text-[#18171d]">View all ›</span>
      </div>
      <div className="mt-[13px] flex flex-col gap-[13px]">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className={cn('flex flex-col rounded-2xl border border-[#e2e0e6] bg-[#f1f0ec] p-5', plan.spacing)}
          >
            <div className="flex flex-col gap-[5px]">
              <h4 className="font-semibold">{plan.name}</h4>
              <p className="flex items-baseline gap-[2px] text-[22px] leading-[28.6px] font-semibold">
                {plan.price}
                <span className="text-[13px] leading-[17px] font-normal text-[#6c6c77]">/mo</span>
              </p>
            </div>
            <p className="text-[13px] leading-[17px] text-[#5f5f69]">{plan.description}</p>
            <span className="flex h-12 items-center justify-center rounded-lg bg-(--site-accent) leading-6 font-semibold text-white">
              Subscribe
            </span>
          </article>
        ))}
      </div>
    </aside>
  )
}
