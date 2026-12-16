import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, BackButton, CardHeading, EmailChip } from '../components/AuthCard'
import { AuthLayout } from '../components/AuthLayout'
import { Button } from '../components/Button'
import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { useSession } from '../session'
import { EXISTING_ACCOUNT_EMAIL } from './PasswordScreen'

export function ResetPasswordScreen() {
  const navigate = useNavigate()
  const { session } = useSession()

  return (
    <AuthLayout cardTop={251}>
      <AuthCard onSubmit={() => navigate('/login/reset-sent')}>
        <BackButton to="/login/password" />
        <EmailChip email={session.email || EXISTING_ACCOUNT_EMAIL} />
        <CardHeading title="Reset your password">We'll send a reset link to the email above.</CardHeading>
        <Button type="submit">Send Reset Link</Button>
      </AuthCard>
    </AuthLayout>
  )
}

export function ResetSentScreen() {
  const navigate = useNavigate()
  const { session } = useSession()
  const [resent, setResent] = useState(false)
  const email = session.email || EXISTING_ACCOUNT_EMAIL

  return (
    <AuthLayout cardTop={251}>
      <AuthCard onSubmit={() => navigate('/login/password')}>
        <BackButton to="/login/reset" />
        <EmailChip email={email} />
        <CardHeading title="Check your inbox">We've sent a password reset link to {email}.</CardHeading>
        <Button type="submit">Back to Log In</Button>
        <p aria-live="polite" className="font-inter text-[13px] leading-4 text-[#6c6c77]">
          {resent ? (
            'Link sent again. Check your inbox.'
          ) : (
            <>
              Didn't get it?{' '}
              <button type="button" onClick={() => setResent(true)} className={cn('hover:underline', HIT_AREA.md)}>
                Resend link
              </button>
            </>
          )}
        </p>
      </AuthCard>
    </AuthLayout>
  )
}
