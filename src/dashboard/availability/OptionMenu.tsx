import { useLayoutEffect, useRef } from 'react'
import { Icon } from './icons'

export interface MenuOption<T> {
  value: T
  label: string
  disabled?: boolean
  hint?: string
}

interface OptionMenuProps<T> {
  options: MenuOption<T>[]
  value: T
  onSelect: (value: T) => void
  footnote?: string
  /** Caps the list at six rows and scrolls the selected option into view. */
  scrollable?: boolean
  className?: string
}

const ROW_PITCH = 33

export function OptionMenu<T extends string | number>({
  options,
  value,
  onSelect,
  footnote,
  scrollable = false,
  className = '',
}: OptionMenuProps<T>) {
  const listRef = useRef<HTMLDivElement>(null)
  const openedAtIndex = useRef(options.findIndex((option) => option.value === value))

  useLayoutEffect(() => {
    if (scrollable && listRef.current) {
      listRef.current.scrollTop = Math.max(0, openedAtIndex.current - 2) * ROW_PITCH
    }
  }, [scrollable])

  return (
    <div
      role="listbox"
      className={`absolute z-30 rounded-[10px] border border-[#e6e3de] bg-white px-[6px] pt-[6px] shadow-[0_8px_24px_rgba(0,0,0,0.14)] ${
        footnote ? 'pb-[10px]' : 'pb-[6px]'
      } ${className}`}
    >
      <div
        ref={listRef}
        className={`flex flex-col gap-[2px] ${
          scrollable ? 'max-h-[196px] overflow-y-auto [scrollbar-width:none]' : ''
        }`}
      >
        {options.map((option) => {
          const selected = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={selected}
              disabled={option.disabled}
              onClick={() => onSelect(option.value)}
              className={`flex h-[31px] shrink-0 items-center rounded-[6px] px-[10px] text-left text-[13px] leading-[17px] whitespace-nowrap ${
                option.disabled
                  ? 'text-[#bebdc4]'
                  : selected
                    ? 'bg-[#f3f2f0] font-semibold text-[#18171d]'
                    : 'text-[#18171d] hover:bg-[#f3f2f0]'
              }`}
            >
              <span className="flex-1">{option.label}</span>
              {option.hint && (
                <span className="text-[10px] leading-[13px] font-medium">{option.hint}</span>
              )}
              {selected && !option.disabled && <Icon name="check" size={12} />}
            </button>
          )
        })}
      </div>
      {footnote && (
        <p className="mt-[2px] border-t border-[#e6e3de] pt-[2px] text-[11px] leading-[14px] text-[#8a8a96]">
          {footnote}
        </p>
      )}
    </div>
  )
}
