const CALL_TYPES = [
  { name: 'Voice call', detail: '15 min · audio only', price: '₹499' },
  { name: 'Video call', detail: '30 min · one to one', price: '₹1,499' },
  { name: 'Brand consultation', detail: '45 min · video', price: '₹4,999' },
]

export function PricingPanel() {
  return (
    <section className="flex max-w-[716px] flex-col gap-[18px] rounded-[14px] border border-[#e2e0e6] p-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-[16px] leading-[21px] font-semibold text-[#18171d]">Call pricing</h2>
        <p className="text-[13px] leading-[18px] text-[#5f5f69]">
          What people pay to book each kind of call. Price changes only apply to new bookings.
        </p>
      </header>
      <ul className="flex flex-col">
        {CALL_TYPES.map((call) => (
          <li
            key={call.name}
            className="flex items-center gap-4 border-t border-[#e2e0e6] py-3 first:border-t-0"
          >
            <div className="flex flex-1 flex-col gap-[2px]">
              <span className="text-[14px] leading-[18px] font-semibold text-[#18171d]">
                {call.name}
              </span>
              <span className="text-[12px] leading-4 text-[#5f5f69]">{call.detail}</span>
            </div>
            <span className="rounded-[8px] border border-[#d8d5cf] bg-white px-3 py-[7px] text-[13px] leading-[17px] font-medium text-[#18171d]">
              {call.price}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
