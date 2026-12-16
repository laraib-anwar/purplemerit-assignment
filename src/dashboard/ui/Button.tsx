import type { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'dangerOutline' | 'light' | 'muted'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'bg-[#18171d] text-white hover:bg-[#2e2d34]',
  secondary: 'border border-[#e2e0e6] bg-white text-[#18171d] hover:bg-[#f5f6f9]',
  danger: 'bg-[#d94848] text-white hover:bg-[#c53d3d]',
  dangerOutline: 'border border-[#d94848] bg-white text-[#d94848] hover:bg-[#fff5f5]',
  light: 'bg-white text-[#18171d] hover:bg-[#f5f6f9]',
  muted: 'bg-[#2e2d34] text-[#c8c7d0]',
}

const sizes: Record<Size, string> = {
  sm: 'rounded-[10px] px-3.5 py-2 text-[13px] leading-[17px]',
  md: 'rounded-[10px] px-[18px] py-[11px] text-[14px] leading-[18px]',
  lg: 'rounded-xl px-[22px] py-3.5 text-[15px] leading-5',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}

export function Button({
  variant = 'primary',
  size = 'sm',
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-geist font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    />
  )
}
