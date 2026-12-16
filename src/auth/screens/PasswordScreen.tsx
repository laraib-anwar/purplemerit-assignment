import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard, BackButton, CardHeading, EmailChip } from '../components/AuthCard'
import { AuthLayout } from '../components/AuthLayout'
import { Button } from '../components/Button'
import { FieldError } from '../components/FieldError'
import { PasswordField } from '../components/PasswordField'
import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { useFrameState } from '../lib/useFrameState'
import { DEMO_PASSWORD } from '../lib/validation'
import { useSession } from '../session'

export const EXISTING_ACCOUNT_EMAIL = 'aanya@example.com'

const SAMPLE_PASSWORDS: Record<string, string> = { filled: DEMO_PASSWORD, error: 'wrong-pw' }

export function PasswordScreen() {
  const navigate = useNavigate()
  const frameState = useFrameState()
  const { session } = useSession()

  const [password, setPassword] = useState(SAMPLE_PASSWORDS[frameState ?? ''] ?? '')
  const [incorrect, setIncorrect] = useState(frameState === 'error')

  const handleSubmit = () => {
    if (password === DEMO_PASSWORD) navigate('/bookings')
    else setIncorrect(true)
  }

  return (
    <AuthLayout cardTop={251}>
      <AuthCard onSubmit={handleSubmit}>
        <BackButton to="/login" />
        <EmailChip email={session.email || EXISTING_ACCOUNT_EMAIL} />
        <CardHeading title="Enter your password">Welcome back! Enter your password to continue.</CardHeading>
        <div className="flex flex-col gap-2">
          <PasswordField
            aria-label="Password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            invalid={incorrect}
            onChange={(event) => {
              setPassword(event.target.value)
              setIncorrect(false)
            }}
          />
          {incorrect && <FieldError>Incorrect password. Try again or reset it.</FieldError>}
          <Link to="/login/reset" className={cn('self-end text-[16px] leading-6 font-semibold text-[#18171d]', HIT_AREA.sm)}>
            Forgot password?
          </Link>
        </div>
        <Button type="submit" disabled={!password}>
          Log In
        </Button>
      </AuthCard>
    </AuthLayout>
  )
}
