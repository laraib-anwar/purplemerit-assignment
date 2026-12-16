import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, BackButton, CardHeading, EmailChip } from '../components/AuthCard'
import { AuthLayout } from '../components/AuthLayout'
import { Button } from '../components/Button'
import { FieldError } from '../components/FieldError'
import { PasswordField } from '../components/PasswordField'
import { useFrameState } from '../lib/useFrameState'
import { isStrongPassword } from '../lib/validation'
import { useSession } from '../session'

const NEW_ACCOUNT_EMAIL = 'new.creator@example.com'
const SAMPLE_PASSWORDS: Record<string, string> = { filled: 'Str0ng!x', error: 'weak123' }

export function CreatePasswordScreen() {
  const navigate = useNavigate()
  const frameState = useFrameState()
  const { session } = useSession()

  const [password, setPassword] = useState(SAMPLE_PASSWORDS[frameState ?? ''] ?? '')
  const [weak, setWeak] = useState(frameState === 'error')

  const handleSubmit = () => {
    if (isStrongPassword(password)) navigate('/profile')
    else setWeak(true)
  }

  return (
    <AuthLayout cardTop={267}>
      <AuthCard onSubmit={handleSubmit}>
        <BackButton to="/login" />
        <EmailChip email={session.email || NEW_ACCOUNT_EMAIL} />
        <CardHeading title="Create a password">You're creating a new Creators.app account.</CardHeading>
        <div className="flex flex-col gap-3">
          <PasswordField
            aria-label="New password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            invalid={weak}
            initiallyVisible={weak}
            onChange={(event) => {
              setPassword(event.target.value)
              setWeak(false)
            }}
          />
          {weak ? (
            <FieldError className="whitespace-nowrap max-sm:whitespace-normal">
              Password must be 8+ characters and include a letter, a number, and a symbol.
            </FieldError>
          ) : (
            <p className="font-inter text-[12px] leading-[15px] text-[#6c6c77]">
              Use 8+ characters with a mix of letters, numbers & symbols.
            </p>
          )}
        </div>
        <Button type="submit" disabled={!password || weak}>
          Create Account
        </Button>
      </AuthCard>
    </AuthLayout>
  )
}
