import { AnimatePresence, motion } from 'framer-motion'
import { BotMessageSquare, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'

export function FloatingAssistant() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const quickPrompts = useMemo(
    () => [
      'Plan a 1-day itinerary near me under $100',
      'Find top vegetarian restaurants nearby',
      'Predict crowds for popular attractions today',
    ],
    [],
  )

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="tg-glass mb-3 w-[320px] p-3 shadow-glass"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Ask TRAVELGENIE</div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 hover:bg-ink-900/5 dark:hover:bg-white/10"
                aria-label="Close"
              >
                <X className="h-4 w-4 opacity-80" />
              </button>
            </div>
            <div className="mt-2 text-xs opacity-70">
              Jump into the chat with a smart prompt.
            </div>
            <div className="mt-3 space-y-2">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    navigate('/chat', { state: { seedPrompt: p } })
                    setOpen(false)
                  }}
                  className="w-full rounded-xl border border-white/10 bg-white/40 px-3 py-2 text-left text-xs transition hover:bg-white/60 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  {p}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        className={clsx(
          'flex h-12 w-12 items-center justify-center rounded-2xl shadow-glow transition',
          'bg-gradient-to-br from-neon-500 to-indigo-400 text-white',
        )}
        aria-label="Open assistant"
      >
        <BotMessageSquare className="h-5 w-5" />
      </button>
    </div>
  )
}

