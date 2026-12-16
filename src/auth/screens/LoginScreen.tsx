import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import brandMark from '../assets/placeholder-checker.png'
import { AuthLayout } from '../components/AuthLayout'
import { Button } from '../components/Button'
import { FieldError } from '../components/FieldError'
import { Icon } from '../components/Icon'
import { icons, type IconName } from '../components/icons'
import { TextField } from '../components/TextField'
import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { useFrameState } from '../lib/useFrameState'
import { isExistingAccount, isValidEmail, isValidPhone } from '../lib/validation'
import { useSession } from '../session'

type Method = 'email' | 'phone'

const METHODS = {
  email: {
    label: 'Email',
    placeholder: 'you@email.com',
    inputType: 'email',
    autoComplete: 'email',
    submitLabel: 'Continue with Email',
    errorMessage: 'Please enter a valid email address.',
    switchTo: 'phone',
    switchLabel: 'Use Mobile Number',
    switchIcon: 'deviceMobile',
    cardTop: 175,
    samples: { filled: 'aanya@example.com', error: 'aanya.kapoor' },
  },
  phone: {
    label: 'Mobile number',
    placeholder: '+91 00000 00000',
    inputType: 'tel',
    autoComplete: 'tel',
    submitLabel: 'Send Code',
    errorMessage: 'Please enter a valid mobile number.',
    switchTo: 'email',
    switchLabel: 'Use Email',
    switchIcon: 'envelope',
    cardTop: 262,
    samples: { filled: '+91 98765 43210', error: '+91 98765' },
  },
} satisfies Record<Method, Record<string, unknown> & { switchTo: Method; switchIcon: IconName }>

const SOCIAL_PROVIDERS = [
  { name: 'Google', icon: icons.google },
  { name: 'Apple', icon: icons.apple },
]

export function LoginScreen() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const frameState = useFrameState()
  const { updateSession } = useSession()

  const method: Method = params.get('mode') === 'phone' ? 'phone' : 'email'
  const config = METHODS[method]

  const [value, setValue] = useState(() =>
    frameState === 'filled' || frameState === 'error' ? config.samples[frameState] : '',
  )
  const [invalid, setInvalid] = useState(frameState === 'error')

  const handleChange = (next: string) => {
    setValue(next)
    setInvalid(false)
  }

  const handleSubmit = () => {
    const trimmed = value.trim()
    if (method === 'phone') {
      if (!isValidPhone(trimmed)) return setInvalid(true)
      updateSession({ phone: trimmed })
      return navigate('/verify')
    }
    if (!isValidEmail(trimmed)) return setInvalid(true)
    updateSession({ email: trimmed })
    navigate(isExistingAccount(trimmed) ? '/login/password' : '/signup/password')
  }

  return (
    <AuthLayout cardTop={config.cardTop} backdrop="light">
      <div className="w-full max-w-[560px] self-start rounded-3xl border border-[#e2e0e6] bg-white font-geist shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            handleSubmit()
          }}
          className="flex flex-col items-center gap-6 px-6 pt-12 pb-8 sm:px-12"
        >
          <img src={brandMark} alt="" className="size-[72px] rounded-full" />
          <div className="flex flex-col gap-1 text-center">
            <h1 className="text-[20px] leading-7 font-semibold text-[#353241]">Welcome to Creators.app</h1>
            <p className="text-[16px] leading-6 text-[#5f5f69]">Please sign in or sign up below.</p>
          </div>

          <div className="flex w-full items-center justify-between text-[16px] leading-6 font-semibold">
            <label htmlFor="login-identifier" className="text-[#353241]">
              {config.label}
            </label>
            <button
              type="button"
              onClick={() => navigate(config.switchTo === 'phone' ? '/login?mode=phone' : '/login')}
              className={cn('flex items-center gap-[6px] text-[#5f5f69]', HIT_AREA.sm)}
            >
              <Icon name={config.switchIcon} className="size-4 text-[#353241]" />
              {config.switchLabel}
            </button>
          </div>

          <TextField
            id="login-identifier"
            type={config.inputType}
            autoComplete={config.autoComplete}
            placeholder={config.placeholder}
            value={value}
            invalid={invalid}
            onChange={(event) => handleChange(event.target.value)}
          />
          {invalid && <FieldError>{config.errorMessage}</FieldError>}

          <Button type="submit" disabled={!value.trim()}>
            {config.submitLabel}
          </Button>
        </form>

        {method === 'email' && (
          <div className="flex flex-col gap-3 border-t border-[#f0eeeb] px-6 pt-8 pb-12 sm:px-12">
            {SOCIAL_PROVIDERS.map((provider) => (
              <button
                key={provider.name}
                type="button"
                onClick={() => navigate('/profile')}
                className="flex h-[42px] items-center justify-center gap-[10px] rounded-xl border border-[#e2e0e6] bg-[#fafaf8] px-6 text-[16px] leading-6 font-semibold text-[#353241] transition-colors hover:bg-[#f1f0ec]"
              >
                <img src={provider.icon} alt="" className="size-5" />
                Sign in with {provider.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </AuthLayout>
  )
}
