import { Icon } from './Icon'

type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  className?: string
}

export function Checkbox({ checked, onChange, label, className = '' }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] ${
        checked ? 'bg-[#18171d]' : 'border border-[#c8c7d0] bg-white'
      } ${className}`}
    >
      {checked && <Icon name="check" size={12} className="text-white" />}
    </button>
  )
}
