import { Icon } from './icons'

interface CheckboxProps {
  checked: boolean
  onChange?: () => void
  label: string
  size?: 'md' | 'sm'
  /** Shown ticked but greyed out and not interactive. */
  locked?: boolean
}

export function Checkbox({ checked, onChange, label, size = 'md', locked = false }: CheckboxProps) {
  const box = size === 'md' ? 'h-5 w-5' : 'h-[18px] w-[18px]'
  const tone = locked
    ? 'border border-[#d8d5cf] bg-[#f3f2f0] text-[#bebdc4]'
    : checked
      ? 'bg-[#18171d] text-white'
      : `bg-white ${size === 'md' ? 'border-[1.5px]' : 'border'} border-[#d8d5cf]`

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      disabled={locked}
      onClick={onChange}
      className={`flex shrink-0 items-center justify-center rounded-[5px] ${box} ${tone}`}
    >
      {(checked || locked) && <Icon name="check" size={size === 'md' ? 13 : 12} />}
    </button>
  )
}
