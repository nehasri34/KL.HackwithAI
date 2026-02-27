import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { AppLayout } from './app/shell/AppLayout'
import { LandingPage } from './pages/LandingPage'
import { ChatPage } from './pages/ChatPage'
import { ExplorePlacesPage } from './pages/ExplorePlacesPage'
import { PlannerPage } from './pages/PlannerPage'
import { BookingManagerPage } from './pages/BookingManagerPage'
import { ProviderAdminPage } from './pages/ProviderAdminPage'
import { SettingsPage } from './pages/SettingsPage'

export default function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="min-h-screen tg-bg"
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route element={<AppLayout />}>
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/explore" element={<ExplorePlacesPage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/bookings" element={<BookingManagerPage />} />
            <Route path="/provider" element={<ProviderAdminPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

