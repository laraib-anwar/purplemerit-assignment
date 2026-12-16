import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, BackButton, CardHeading } from '../components/AuthCard'
import { AuthLayout } from '../components/AuthLayout'
import { Button } from '../components/Button'
import { FieldError } from '../components/FieldError'
import { OtpInput } from '../components/OtpInput'
import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { emptyOtp } from '../lib/otp'
import { formatClock, useCountdown } from '../lib/useCountdown'
import { useFrameState } from '../lib/useFrameState'
import { DEMO_OTP } from '../lib/validation'
import { useSession } from '../session'

const DEFAULT_PHONE = '+91 98765 43210'
const RESEND_DELAY_SECONDS = 30
const SAMPLE_CODE = '482916'

export function OtpScreen() {
  const navigate = useNavigate()
  const frameState = useFrameState()
  const { session } = useSession()

  const [digits, setDigits] = useState(() =>
    frameState === 'filled' || frameState === 'error' ? SAMPLE_CODE.split('') : emptyOtp(),
  )
  const [mismatch, setMismatch] = useState(frameState === 'error')
  const countdown = useCountdown(RESEND_DELAY_SECONDS, frameState !== null)

  const complete = digits.every(Boolean)

  const handleSubmit = () => {
    if (digits.join('') === DEMO_OTP) navigate('/profile')
    else setMismatch(true)
  }

  const handleResend = () => {
    setDigits(emptyOtp())
    setMismatch(false)
    countdown.restart()
  }

  return (
    <AuthLayout cardTop={287}>
      <AuthCard onSubmit={handleSubmit}>
        <BackButton to="/login?mode=phone" />
        <CardHeading title="Enter verification code">
          We sent a 6-digit code to {session.phone || DEFAULT_PHONE}.
        </CardHeading>
        <OtpInput
          digits={digits}
          invalid={mismatch}
          autoFocus={frameState === null}
          onChange={(next) => {
            setDigits(next)
            setMismatch(false)
          }}
        />
        {mismatch && <FieldError>That code didn't match. Try again.</FieldError>}
        <p className="flex justify-center gap-1 text-[12px] leading-4 text-[#5f5f69]">
          Didn't get a code?
          {countdown.remaining > 0 ? (
            <span className="text-[#353241]">Resend in {formatClock(countdown.remaining)}</span>
          ) : (
            <button type="button" onClick={handleResend} className={cn('font-semibold text-[#353241] underline', HIT_AREA.md)}>
              Resend code
            </button>
          )}
        </p>
        <Button type="submit" disabled={!complete}>
          Verify
        </Button>
      </AuthCard>
    </AuthLayout>
  )
}
