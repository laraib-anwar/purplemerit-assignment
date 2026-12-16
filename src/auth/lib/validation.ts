const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TAKEN_USERNAMES = new Set(['aanya'])

export const DEMO_PASSWORD = 'password123'
export const DEMO_OTP = '123456'
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim())
}

export function isExistingAccount(email: string): boolean {
  return email.toLowerCase().includes('aanya')
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
}

export function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[a-z]/i.test(password) &&
    /\d/.test(password) &&
    /[^a-z\d]/i.test(password)
  )
}

export function isUsernameTaken(username: string): boolean {
  return TAKEN_USERNAMES.has(username.trim().toLowerCase())
}

export function suggestUsernames(username: string, firstName: string, lastName: string): string[] {
  const base = username.trim().toLowerCase()
  const first = firstName.trim().toLowerCase() || base
  const last = lastName.trim().toLowerCase()
  return [last ? `${first}.${last}` : `${base}.official`, `${base}_${last.charAt(0) || 'x'}`, `its${base}`]
}

export function isAcceptedPhoto(file: File): boolean {
  return ['image/png', 'image/jpeg'].includes(file.type) && file.size <= MAX_PHOTO_BYTES
}
