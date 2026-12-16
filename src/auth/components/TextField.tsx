import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/cn'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean
  trailing?: ReactNode
}

export function TextField({ invalid = false, trailing, className, ...props }: TextFieldProps) {
  return (
    <div className="relative w-full">
      <input
        aria-invalid={invalid || undefined}
        className={cn(
          'h-14 w-full rounded-lg bg-white px-4 text-[16px] leading-6 text-[#353241] outline-none transition-shadow placeholder:text-[#6c6c77]',
          invalid
            ? 'shadow-[inset_0_0_0_1.5px_#db332e]'
            : 'shadow-[inset_0_0_0_1px_#e2e0e6] focus-visible:shadow-[inset_0_0_0_1px_#8a8a94]',
          trailing ? 'pr-12' : null,
          className,
        )}
        {...props}
      />
      {trailing && <div className="absolute top-1/2 right-4 flex -translate-y-1/2">{trailing}</div>}
    </div>
  )
}
