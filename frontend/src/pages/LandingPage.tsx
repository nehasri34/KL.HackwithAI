import { motion } from 'framer-motion'
import { ArrowRight, Languages, MapPinned, MessageSquareText, ShieldCheck, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-14">
        <header className="flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 rounded-2xl px-2 py-1"
          >
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-neon-500 to-indigo-400 shadow-glow" />
            <div>
              <div className="text-sm font-semibold tracking-tight">
                TRAVELGENIE <span className="opacity-70">AI</span>
              </div>
              <div className="text-xs opacity-70">Multilingual Hotel Concierge</div>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/chat')}
              className="rounded-xl bg-ink-900 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 dark:bg-white dark:text-black"
            >
              Open Concierge
            </button>
          </div>
        </header>

        <div className="mt-10 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/60 px-3 py-1 text-xs font-medium shadow-glass dark:border-white/10 dark:bg-white/5"
            >
              <Sparkles className="h-4 w-4 text-neon-600" />
              Startup-grade hackathon prototype • end-to-end
            </motion.div>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
              Your hotel concierge, now{' '}
              <span className="bg-gradient-to-r from-neon-600 to-indigo-500 bg-clip-text text-transparent">
                multilingual & AI-powered
              </span>
              .
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed opacity-80 md:text-base">
              Plan day-to-month itineraries, discover food and attractions, predict crowds, and book
              local services through a premium chat experience—automatically in your language.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                onClick={() => navigate('/chat')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-neon-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
              >
                Start chatting <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigate('/explore')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/60 px-5 py-3 text-sm font-semibold shadow-glass transition hover:bg-white/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                Explore places <MapPinned className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-2">
              <Feature
                icon={<Languages className="h-4 w-4 text-neon-600" />}
                title="Auto language detection"
                desc="English, Telugu, Hindi, French, Spanish, Japanese—and extensible."
              />
              <Feature
                icon={<MessageSquareText className="h-4 w-4 text-neon-600" />}
                title="ChatGPT-like concierge"
                desc="Context-aware suggestions, itinerary optimization, rush-hour warnings."
              />
              <Feature
                icon={<MapPinned className="h-4 w-4 text-neon-600" />}
                title="Tourist intelligence"
                desc="Popularity score, crowd prediction, best visiting time, nearby highlights."
              />
              <Feature
                icon={<ShieldCheck className="h-4 w-4 text-neon-600" />}
                title="Booking workflow"
                desc="Chat → suggestion → confirmation → persistent booking in DB."
              />
            </div>
          </div>

          <div className="tg-glass p-5">
            <div className="text-sm font-semibold">Try these demo prompts</div>
            <div className="mt-3 space-y-2">
              <DemoPrompt
                text="నాకు బడ్జెట్‌లో 1 రోజు హైదరాబాద్ పర్యటన ప్లాన్ చేయండి."
                onClick={() =>
                  navigate('/chat', {
                    state: { seedPrompt: 'నాకు బడ్జెట్‌లో 1 రోజు హైదరాబాద్ పర్యటన ప్లాన్ చేయండి.' },
                  })
                }
              />
              <DemoPrompt
                text="Plan a 1 week Kyoto itinerary for culture + food, mid-range budget."
                onClick={() =>
                  navigate('/chat', {
                    state: {
                      seedPrompt:
                        'Plan a 1 week Kyoto itinerary for culture + food, mid-range budget.',
                    },
                  })
                }
              />
              <DemoPrompt
                text="Recommande des restaurants végétariens près de moi (budget moyen)."
                onClick={() =>
                  navigate('/chat', {
                    state: {
                      seedPrompt:
                        'Recommande des restaurants végétariens près de moi (budget moyen).',
                    },
                  })
                }
              />
            </div>

            <div className="mt-4 rounded-2xl border border-white/30 bg-white/50 p-4 text-xs opacity-80 dark:border-white/10 dark:bg-white/5">
              <div className="font-semibold">Note</div>
              <div className="mt-1">
                If API keys are missing, the app automatically falls back to realistic mock data so
                everything still works end-to-end.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Feature({ icon, title, desc }: { icon: ReactNode; title: string; desc: string }) {
  return (
    <div className="tg-glass flex items-start gap-3 p-4">
      <div className="mt-0.5 rounded-xl bg-white/50 p-2 dark:bg-white/5">{icon}</div>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="mt-1 text-xs opacity-75">{desc}</div>
      </div>
    </div>
  )
}

function DemoPrompt({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl border border-white/20 bg-white/40 px-4 py-3 text-left text-sm shadow-glass transition hover:bg-white/60 dark:bg-white/5 dark:hover:bg-white/10"
    >
      {text}
    </button>
  )
}

