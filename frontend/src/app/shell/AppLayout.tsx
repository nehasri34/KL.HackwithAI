import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass, ConciergeBell, CalendarDays, BookOpenCheck, Settings, Store } from 'lucide-react'
import clsx from 'clsx'
import { FloatingAssistant } from './FloatingAssistant'
import { useTheme } from '../theme/ThemeProvider'

const nav = [
  { to: '/chat', label: 'AI Concierge', icon: ConciergeBell },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/planner', label: 'Planner', icon: CalendarDays },
  { to: '/bookings', label: 'Bookings', icon: BookOpenCheck },
  { to: '/provider', label: 'Provider', icon: Store },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

export function AppLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { resolved } = useTheme()

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1300px] px-4 py-5 md:px-6">
        <header className="tg-glass mb-5 flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate('/')}
            className="group flex items-center gap-2 rounded-xl px-2 py-1 text-left"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-neon-500 to-indigo-400 shadow-glow" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">
                TRAVELGENIE <span className="opacity-70">AI</span>
              </div>
              <div className="text-xs opacity-70">Multilingual Concierge</div>
            </div>
          </button>

          <div className="hidden items-center gap-2 md:flex">
            <div
              className={clsx(
                'rounded-full px-3 py-1 text-xs font-medium',
                resolved === 'dark'
                  ? 'bg-white/10 text-white'
                  : 'bg-ink-900/5 text-ink-900',
              )}
            >
              Prototype • End-to-end wired
            </div>
          </div>
        </header>

        <div className="grid gap-5 md:grid-cols-[260px_1fr]">
          <aside className="tg-glass h-fit p-2 md:sticky md:top-6">
            <nav className="space-y-1">
              {nav.map(({ to, label, icon: Icon }) => {
                const active = location.pathname.startsWith(to)
                return (
                  <button
                    key={to}
                    onClick={() => navigate(to)}
                    className={clsx(
                      'flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition',
                      active
                        ? 'bg-gradient-to-r from-neon-600/20 to-indigo-500/10 shadow-glow'
                        : 'hover:bg-ink-900/5 dark:hover:bg-white/10',
                    )}
                  >
                    <Icon className={clsx('h-4 w-4', active ? 'text-neon-600' : 'opacity-70')} />
                    <span className="font-medium">{label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>

          <main className="min-h-[calc(100vh-160px)]">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
              <Outlet />
            </motion.div>
          </main>
        </div>
      </div>

      <FloatingAssistant />
    </div>
  )
}

