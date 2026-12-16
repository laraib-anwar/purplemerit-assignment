export interface FrameLink {
  label: string
  path: string
  figmaFrame: string
  figmaNodeId: string
}

export const AUTH_FRAMES: FrameLink[] = [
  {
    label: 'Landing page',
    path: '/',
    figmaFrame: 'Landing Page — Lo-Fi (Dummy)',
    figmaNodeId: '1:1604',
  },
  {
    label: 'Sign in / sign up — empty',
    path: '/login',
    figmaFrame: '3a — Sign In or Sign Up (Creator) — ACC-001',
    figmaNodeId: '1:1527',
  },
  {
    label: 'Sign in / sign up — filled',
    path: '/login?state=filled',
    figmaFrame: '3a — Sign In or Sign Up (Creator) — Filled (Active)',
    figmaNodeId: '1:1770',
  },
  {
    label: 'Sign in / sign up — invalid email',
    path: '/login?state=error',
    figmaFrame: '3a — Sign In or Sign Up (Creator) — Error (Invalid Email)',
    figmaNodeId: '1:2686',
  },
  {
    label: 'Sign in via phone — empty',
    path: '/login?mode=phone',
    figmaFrame: '3a — Sign In or Sign Up via Phone (Creator) — ACC-001a',
    figmaNodeId: '1:1647',
  },
  {
    label: 'Sign in via phone — filled',
    path: '/login?mode=phone&state=filled',
    figmaFrame: '3a — Sign In or Sign Up via Phone (Creator) — Filled (Active)',
    figmaNodeId: '1:1793',
  },
  {
    label: 'Existing account password — empty',
    path: '/login/password',
    figmaFrame: '3b — Continue with Email (Existing Account) — ACC-001',
    figmaNodeId: '1:1550',
  },
  {
    label: 'Existing account password — filled',
    path: '/login/password?state=filled',
    figmaFrame: '3b — Continue with Email (Existing Account) — Filled (Active)',
    figmaNodeId: '1:1809',
  },
  {
    label: 'Existing account password — incorrect',
    path: '/login/password?state=error',
    figmaFrame: '3b — Continue with Email (Existing Account) — Error (Incorrect Password)',
    figmaNodeId: '1:2606',
  },
  {
    label: 'Reset password request',
    path: '/login/reset',
    figmaFrame: '3b-recovery-1 — Reset Password (Request) — ACC-006',
    figmaNodeId: '1:2561',
  },
  {
    label: 'Check your inbox',
    path: '/login/reset-sent',
    figmaFrame: '3b-recovery-2 — Check Your Inbox — ACC-006',
    figmaNodeId: '1:2573',
  },
  {
    label: 'New account password — empty',
    path: '/signup/password',
    figmaFrame: '3c — Continue with Email (New Account) — ACC-001',
    figmaNodeId: '1:1567',
  },
  {
    label: 'New account password — filled',
    path: '/signup/password?state=filled',
    figmaFrame: '3c — Continue with Email (New Account) — Filled (Active)',
    figmaNodeId: '1:1826',
  },
  {
    label: 'New account password — weak',
    path: '/signup/password?state=error',
    figmaFrame: '3c — Continue with Email (New Account) — Error (Weak Password)',
    figmaNodeId: '1:2586',
  },
  {
    label: 'OTP verification — empty',
    path: '/verify?state=empty',
    figmaFrame: '3e — OTP Verification — ACC-004',
    figmaNodeId: '1:1628',
  },
  {
    label: 'OTP verification — filled',
    path: '/verify?state=filled',
    figmaFrame: '3e — OTP Verification — Filled (Active)',
    figmaNodeId: '1:1863',
  },
  {
    label: 'OTP verification — incorrect code',
    path: '/verify?state=error',
    figmaFrame: '3e — OTP Verification — Error (Incorrect Code)',
    figmaNodeId: '1:2626',
  },
  {
    label: 'Profile completion — empty',
    path: '/profile',
    figmaFrame: '3f — Profile Completion (Creator) — PRO-001',
    figmaNodeId: '1:1583',
  },
  {
    label: 'Profile completion — filled',
    path: '/profile?state=filled',
    figmaFrame: '3f — Profile Completion (Creator) — Filled (Active)',
    figmaNodeId: '1:1842',
  },
  {
    label: 'Profile completion — photo required',
    path: '/profile?state=photo-required',
    figmaFrame: '3f — Profile Completion (Creator) — Upload Error (Invalid File)',
    figmaNodeId: '1:1704',
  },
  {
    label: 'Profile completion — file too large',
    path: '/profile?state=file-too-large',
    figmaFrame: '3f — Profile Completion (Creator) — Upload Error (Invalid File)',
    figmaNodeId: '1:1680',
  },
  {
    label: 'Profile completion — username taken',
    path: '/profile?state=username-taken',
    figmaFrame: '3f — Profile Completion (Creator) — Error (Username Taken)',
    figmaNodeId: '1:2654',
  },
  {
    label: 'Profile completion — crop photo',
    path: '/profile?state=crop',
    figmaFrame: '3f — Profile Completion (Creator) — Crop Photo (After Upload)',
    figmaNodeId: '1:2506',
  },
  {
    label: 'Profile completion — upload failed',
    path: '/profile?state=upload-failed',
    figmaFrame: '3f — Profile Completion (Creator) — Crop Photo (Upload Failed)',
    figmaNodeId: '1:1728',
  },
  {
    label: 'Profile completion — photo added',
    path: '/profile?state=photo',
    figmaFrame: '3f — Profile Completion (Creator) — PRO-002',
    figmaNodeId: '1:1888',
  },
  {
    label: "Here's your website",
    path: '/website',
    figmaFrame: '3g — Your Website (Preview + Customize) — New',
    figmaNodeId: '1:1909',
  },
]
