import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { LandingPage } from './landing/LandingPage'
import { ProfileScreen } from './profile/ProfileScreen'
import { CreatePasswordScreen } from './screens/CreatePasswordScreen'
import { LoginScreen } from './screens/LoginScreen'
import { OtpScreen } from './screens/OtpScreen'
import { PasswordScreen } from './screens/PasswordScreen'
import { ResetPasswordScreen, ResetSentScreen } from './screens/ResetPasswordScreen'
import { SessionProvider } from './SessionProvider'
import { WebsiteScreen } from './website/WebsiteScreen'

export default function AuthApp() {
  const location = useLocation()

  return (
    <SessionProvider>
      {/* Keyed by URL so each `?state=` variant mounts with fresh form state. */}
      <Routes key={location.pathname + location.search}>
        <Route index element={<LandingPage />} />
        <Route path="login" element={<LoginScreen />} />
        <Route path="login/password" element={<PasswordScreen />} />
        <Route path="login/reset" element={<ResetPasswordScreen />} />
        <Route path="login/reset-sent" element={<ResetSentScreen />} />
        <Route path="signup/password" element={<CreatePasswordScreen />} />
        <Route path="verify" element={<OtpScreen />} />
        <Route path="profile" element={<ProfileScreen />} />
        <Route path="website" element={<WebsiteScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SessionProvider>
  )
}
