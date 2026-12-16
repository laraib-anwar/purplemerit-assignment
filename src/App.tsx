import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AuthApp from './auth'
import DashboardApp from './dashboard'
import FramesPage from './frames/FramesPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/bookings/*" element={<DashboardApp />} />
        <Route path="/home/*" element={<DashboardApp />} />
        <Route path="/frames" element={<FramesPage />} />
        <Route path="/*" element={<AuthApp />} />
      </Routes>
    </BrowserRouter>
  )
}
