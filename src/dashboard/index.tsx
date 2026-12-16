import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import BookingsPage from './bookings/BookingsPage'
import HomePage from './home/HomePage'

const Availability = lazy(() => import('./availability'))

export default function DashboardApp() {
  const { pathname } = useLocation()

  if (pathname.startsWith('/home')) return <HomePage />

  return (
    <Suspense fallback={null}>
      <Routes>
        <Route index element={<BookingsPage />} />
        <Route path="availability/*" element={<Availability />} />
        <Route path="*" element={<Navigate to="/bookings" replace />} />
      </Routes>
    </Suspense>
  )
}
