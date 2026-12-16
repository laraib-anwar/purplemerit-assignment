import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react'
import { cn } from '../lib/cn'
import { OTP_LENGTH } from '../lib/otp'

interface OtpInputProps {
  digits: string[]
  onChange: (digits: string[]) => void
  invalid?: boolean
  autoFocus?: boolean
}

export function OtpInput({ digits, onChange, invalid = false, autoFocus = false }: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([])

  const focusBox = (index: number) => {
    const clamped = Math.max(0, Math.min(OTP_LENGTH - 1, index))
    inputs.current[clamped]?.focus()
    inputs.current[clamped]?.select()
  }

  const fillFrom = (start: number, text: string) => {
    const incoming = text.replace(/\D/g, '').slice(0, OTP_LENGTH - start)
    if (!incoming) return
    const next = [...digits]
    incoming.split('').forEach((digit, offset) => {
      next[start + offset] = digit
    })
    onChange(next)
    focusBox(start + incoming.length)
  }

  const clearBox = (index: number) => {
    const next = [...digits]
    next[index] = ''
    onChange(next)
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault()
      if (digits[index]) {
        clearBox(index)
      } else if (index > 0) {
        clearBox(index - 1)
        focusBox(index - 1)
      }
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      focusBox(index - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      focusBox(index + 1)
    }
  }

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault()
    fillFrom(0, event.clipboardData.getData('text'))
  }

  return (
    <div className="flex justify-between gap-1 min-[360px]:gap-2">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => {
            inputs.current[index] = element
          }}
          value={digit}
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
          aria-invalid={invalid || undefined}
          autoFocus={autoFocus && index === 0}
          onChange={(event) => fillFrom(index, event.target.value.replace(digit, ''))}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          onFocus={(event) => event.target.select()}
          className={cn(
            'aspect-square w-full max-w-14 min-w-0 rounded-lg bg-white text-center font-inter text-[20px] leading-6 font-medium caret-[#17171c] outline-none transition-shadow',
            invalid
              ? 'text-[#db332e] shadow-[inset_0_0_0_1.5px_#db332e]'
              : 'text-[#17171c] shadow-[inset_0_0_0_1px_#e2e0e6] focus-visible:shadow-[inset_0_0_0_1px_#8a8a94]',
          )}
        />
      ))}
    </div>
  )
}
