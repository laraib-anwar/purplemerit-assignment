import { Icon } from '../ui/Icon'
import { pageStats } from './data'

export function StatsRow() {
  return (
    <div className="flex flex-col gap-6 xl:mr-[7px]">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {pageStats.map((stat) => (
          <div
            key={stat.label}
            className="flex h-[134px] flex-col gap-5 rounded-[7px] border border-[#ededed] bg-white px-2.5 pb-6 pt-2.5"
          >
            <div className="flex h-16 shrink-0 items-start gap-[5px] rounded bg-[#f5f5f5] p-1.5">
              <span className="flex h-[19px] w-[19px] items-center rounded bg-[#e5deeb] p-0.5">
                <Icon name="broadcast" size={15} className="text-[#613584]" />
              </span>
              <span className="flex flex-col gap-[3px]">
                <span className="text-[15px] leading-[21px] text-[#757575]">{stat.label}</span>
                <span className="text-[18px] font-semibold leading-5 text-black">{stat.value}</span>
              </span>
            </div>
            <p className="flex items-center gap-1 text-[16px] leading-[22px] text-[#929292]">
              <span className="flex h-[21px] w-[21px] items-center p-0.5">
                <Icon name="trend-up" size={17} className="text-[#339933]" />
              </span>
              <span className="translate-y-px">
                <span className="font-medium text-[#339933]">{stat.delta}</span> {stat.note}
              </span>
            </p>
          </div>
        ))}
      </div>
      <hr className="-mb-px -translate-y-px border-[#ededed]" />
    </div>
  )
}
