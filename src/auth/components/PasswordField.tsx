import { useState, type InputHTMLAttributes } from 'react'
import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { Icon } from './Icon'
import { TextField } from './TextField'

interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  invalid?: boolean
  initiallyVisible?: boolean
}

export function PasswordField({ initiallyVisible = false, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(initiallyVisible)

  return (
    <TextField
      type={visible ? 'text' : 'password'}
      trailing={
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onClick={() => setVisible((value) => !value)}
          className={cn('flex text-[#353241]', HIT_AREA.md)}
        >
          <Icon name={visible ? 'eyeSlash' : 'eye'} className="size-5" />
        </button>
      }
      {...props}
    />
  )
}
