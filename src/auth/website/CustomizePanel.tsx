import { Icon } from '../components/Icon'
import type { IconName } from '../components/icons'
import { cn } from '../lib/cn'
import { ACCENTS, FONTS, type AccentOption, type FontOption } from './theme'

const PANEL = 'rounded-2xl border border-[#e2e0e6] bg-white p-7 shadow-[0_4px_16px_rgba(0,0,0,0.06)]'

interface CustomizePanelProps {
  accent: AccentOption
  font: FontOption
  onAccentChange: (accent: AccentOption) => void
  onFontChange: (font: FontOption) => void
}

export function CustomizePanel({ accent, font, onAccentChange, onFontChange }: CustomizePanelProps) {
  return (
    <section className={cn(PANEL, 'flex flex-col gap-6 text-[13px] leading-4 xl:h-[574px]')}>
      <h2 className="text-[20px] leading-6 font-bold text-[#353241]">Make it yours</h2>
      <p className="text-[#5f5f69]">Pick a look for your site. You can change this anytime.</p>

      <h3 className="font-medium text-[#5f5f69]">Color</h3>
      <div role="radiogroup" aria-label="Accent colour" className="flex gap-4">
        {ACCENTS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={option.id === accent.id}
            onClick={() => onAccentChange(option)}
            className="flex w-12 flex-col items-center gap-[6px] text-[11px] leading-[13px] text-[#6c6c77]"
          >
            <span
              className={cn(
                'flex size-12 items-center justify-center rounded-full transition-shadow',
                option.id === accent.id && 'shadow-[inset_0_0_0_2px_#17171c]',
              )}
            >
              <span className="size-9 rounded-full" style={{ backgroundColor: option.color }} />
            </span>
            {option.label}
          </button>
        ))}
      </div>

      <h3 className="font-medium text-[#5f5f69]">Font</h3>
      <div role="radiogroup" aria-label="Font" className="flex flex-col gap-[10px]">
        {FONTS.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={option.id === font.id}
            onClick={() => onFontChange(option)}
            className={cn(
              'flex items-center gap-3 rounded-[10px] bg-[#f1f0ec] px-[14px] py-[10px] text-left text-[#353241] transition-colors',
              option.id === font.id ? 'border-[1.5px] border-[#17171c]' : 'border border-[#e2e0e6]',
            )}
          >
            <span className="text-[18px]" style={{ fontFamily: option.family, lineHeight: option.sampleLeading }}>
              Aa
            </span>
            {option.label}
          </button>
        ))}
      </div>
    </section>
  )
}

const FEATURES: { icon: IconName; text: string }[] = [
  { icon: 'image', text: 'Post exclusive content for your subscribers' },
  { icon: 'creditCard', text: 'Sell memberships & one-off unlocks' },
  { icon: 'link', text: 'Replace every other bio link with this one' },
]

export function FeatureList() {
  return (
    <ul className={cn(PANEL, 'flex flex-col gap-6 text-[16px] leading-[19px] text-[#5f5f69] xl:h-[172px]')}>
      {FEATURES.map((feature) => (
        <li key={feature.text} className="flex items-center gap-3">
          <Icon name={feature.icon} className="size-[19px] text-[#353241]" />
          {feature.text}
        </li>
      ))}
    </ul>
  )
}
