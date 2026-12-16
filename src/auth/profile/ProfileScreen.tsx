import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import sampleAvatar from '../assets/sample-avatar.jpg'
import samplePhoto from '../assets/sample-photo.jpg'
import { AuthLayout } from '../components/AuthLayout'
import { Button } from '../components/Button'
import { FieldError } from '../components/FieldError'
import { Icon } from '../components/Icon'
import { TextField } from '../components/TextField'
import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { useFrameState } from '../lib/useFrameState'
import { isAcceptedPhoto, isUsernameTaken, suggestUsernames } from '../lib/validation'
import { useSession } from '../session'
import { AvatarUpload } from './AvatarUpload'
import { CropPhotoModal } from './CropPhotoModal'
import { loadImage } from './cropImage'
import { UploadFailedModal } from './UploadFailedModal'

type PhotoError = 'required' | 'too-large'

const PHOTO_ERRORS: Record<PhotoError, { message: string; iconClassName: string }> = {
  required: { message: 'A profile photo is required', iconClassName: 'text-[#e5484d]' },
  'too-large': {
    message: 'This file is too large. Please use a PNG or JPG under 5MB.',
    iconClassName: 'text-[#353241]',
  },
}

const SAMPLE_PROFILE = { firstName: 'Aanya', lastName: 'Kapoor', username: 'aanya' }
const EMPTY_PROFILE = { firstName: '', lastName: '', username: '' }

const FRAME_PHOTO_ERRORS: Record<string, PhotoError> = {
  'photo-required': 'required',
  'file-too-large': 'too-large',
}

export function ProfileScreen() {
  const navigate = useNavigate()
  const frameState = useFrameState()
  const { updateSession } = useSession()
  const fileInput = useRef<HTMLInputElement>(null)

  const [profile, setProfile] = useState(frameState ? SAMPLE_PROFILE : EMPTY_PROFILE)
  const [photo, setPhoto] = useState<string | null>(frameState === 'photo' ? sampleAvatar : null)
  const [photoError, setPhotoError] = useState<PhotoError | null>(FRAME_PHOTO_ERRORS[frameState ?? ''] ?? null)
  const [usernameTaken, setUsernameTaken] = useState(frameState === 'username-taken')
  const [cropSource, setCropSource] = useState<string | null>(frameState === 'crop' ? samplePhoto : null)
  const [uploadFailed, setUploadFailed] = useState(frameState === 'upload-failed')

  const dialogOpen = cropSource !== null || uploadFailed
  const complete = Object.values(profile).every((value) => value.trim())
  const buttonTone = photo ? 'accent' : photoError ? 'muted' : 'dark'

  const setField = (field: keyof typeof profile) => (event: ChangeEvent<HTMLInputElement>) => {
    setProfile((current) => ({ ...current, [field]: event.target.value }))
    if (field === 'username') setUsernameTaken(false)
  }

  const chooseUsername = (username: string) => {
    setProfile((current) => ({ ...current, username }))
    setUsernameTaken(false)
  }

  const openFilePicker = () => fileInput.current?.click()

  const closeCrop = () => {
    if (cropSource?.startsWith('blob:')) URL.revokeObjectURL(cropSource)
    setCropSource(null)
  }

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!isAcceptedPhoto(file)) return setPhotoError('too-large')

    setPhotoError(null)
    const url = URL.createObjectURL(file)
    try {
      await loadImage(url)
      setCropSource(url)
    } catch {
      URL.revokeObjectURL(url)
      setUploadFailed(true)
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (isUsernameTaken(profile.username)) return setUsernameTaken(true)
    if (!photo) return setPhotoError('required')
    updateSession({ username: profile.username.trim() })
    navigate('/website')
  }

  return (
    <AuthLayout cardTop={222}>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex w-full max-w-[440px] flex-col items-center gap-6 self-start rounded-2xl border border-[#e2e0e6] bg-white px-6 py-12 font-inter shadow-[0_4px_16px_rgba(0,0,0,0.06)] sm:px-10"
      >
        <h1 className="text-center text-[28px] leading-[34px] font-bold text-[#353241]">Complete your profile</h1>
        <p className="text-[14px] leading-[17px] text-[#5f5f69]">This is how fans will see you.</p>

        <AvatarUpload photo={photo} invalid={photoError !== null} compact={dialogOpen} onPick={openFilePicker} />
        <input ref={fileInput} type="file" accept="image/png,image/jpeg" hidden onChange={handleFile} />
        {photoError && (
          <p role="alert" className="flex gap-[6px] text-center text-[12px] leading-4 text-[#9c2226]">
            <Icon name="warning" className={cn('size-4', PHOTO_ERRORS[photoError].iconClassName)} />
            {PHOTO_ERRORS[photoError].message}
          </p>
        )}

        <div className="grid w-full gap-x-3 gap-y-6 min-[360px]:grid-cols-2">
          <Field label="First Name">
            <TextField
              autoComplete="given-name"
              placeholder="First name"
              value={profile.firstName}
              onChange={setField('firstName')}
            />
          </Field>
          <Field label="Last Name">
            <TextField
              autoComplete="family-name"
              placeholder="Last name"
              value={profile.lastName}
              onChange={setField('lastName')}
            />
          </Field>
        </div>

        <Field label="Username">
          <TextField
            autoComplete="username"
            autoCapitalize="none"
            placeholder="Choose a username"
            value={profile.username}
            invalid={usernameTaken}
            onChange={setField('username')}
          />
          {usernameTaken && (
            <>
              <FieldError>This username is already taken.</FieldError>
              <div className="flex flex-wrap gap-2 text-[12px] leading-[15px]">
                <span className="text-[#73737a]">Try:</span>
                {suggestUsernames(profile.username, profile.firstName, profile.lastName).map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => chooseUsername(suggestion)}
                    className={cn(
                      'rounded-full bg-[#f2f2f5] px-[10px] py-1 text-[#17171c] transition-colors hover:bg-[#e5e5e8]',
                      HIT_AREA.pill,
                    )}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </>
          )}
        </Field>

        <p className="text-[12px] leading-[15px] text-[#6c6c77]">
          creators.app/{profile.username.trim() || 'username'}
        </p>
        <Button type="submit" weight="medium" tone={buttonTone} disabled={!complete}>
          Continue
        </Button>
      </form>

      {cropSource && (
        <CropPhotoModal
          src={cropSource}
          onCancel={closeCrop}
          onSave={(cropped) => {
            setPhoto(cropped)
            closeCrop()
          }}
        />
      )}
      {uploadFailed && (
        <UploadFailedModal
          onCancel={() => setUploadFailed(false)}
          onRetry={() => {
            setUploadFailed(false)
            openFilePicker()
          }}
        />
      )}
    </AuthLayout>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex w-full flex-col gap-[6px]">
      <span className="text-[13px] leading-4 font-medium text-[#5f5f69]">{label}</span>
      {children}
    </label>
  )
}
