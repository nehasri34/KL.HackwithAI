import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Globe, SendHorizonal } from 'lucide-react'
import clsx from 'clsx'
import { getOrCreateUserId } from '../lib/user'
import { sendChatMessage, type ChatMessage } from '../lib/api'

type SeedState = { seedPrompt?: string } | null

export function ChatPage() {
  const userId = useMemo(() => getOrCreateUserId(), [])
  const location = useLocation()
  const seedPrompt = (location.state as SeedState)?.seedPrompt

  const [conversationId, setConversationId] = useState<string | undefined>(undefined)
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: crypto.randomUUID(),
      role: 'assistant',
      content:
        'Hi! I’m TRAVELGENIE AI. Tell me your destination, budget, interests, and travel style. I can plan itineraries, predict crowds, recommend food, and save bookings.',
      createdAt: new Date().toISOString(),
    },
  ])
  const [input, setInput] = useState(seedPrompt || '')
  const [busy, setBusy] = useState(false)
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null)
  const [suggestions, setSuggestions] = useState<string[]>([])

  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!seedPrompt) return
    void onSend(seedPrompt)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages.length])

  async function onSend(text?: string) {
    const msg = (text ?? input).trim()
    if (!msg || busy) return

    setBusy(true)
    setSuggestions([])
    setInput('')

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: msg,
      createdAt: new Date().toISOString(),
    }
    setMessages((m) => [...m, userMsg])

    const res = await sendChatMessage({ conversationId, message: msg, userId })
    if (!res.ok) {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `Sorry—something went wrong: ${res.error.message}`,
          createdAt: new Date().toISOString(),
        },
      ])
      setBusy(false)
      return
    }

    setConversationId(res.data.conversationId)
    setDetectedLanguage(res.data.detectedLanguage)
    setSuggestions(res.data.suggestions || [])

    setMessages((m) => [
      ...m,
      {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: res.data.reply,
        createdAt: new Date().toISOString(),
        language: res.data.replyLanguage,
      },
    ])
    setBusy(false)
  }

  return (
    <div className="tg-glass overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/20 px-4 py-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <div className="text-sm font-semibold">AI Concierge Chat</div>
          <div className="hidden items-center gap-1 rounded-full border border-white/20 bg-white/40 px-2 py-0.5 text-[11px] font-medium opacity-80 dark:border-white/10 dark:bg-white/5 md:flex">
            <Globe className="h-3.5 w-3.5" />
            {detectedLanguage ? `Detected: ${detectedLanguage}` : 'Auto-detect language'}
          </div>
        </div>
        <div className="text-xs opacity-70">Chat → Suggest → Confirm → Book</div>
      </div>

      <div className="grid md:grid-cols-[1fr_320px]">
        <div className="flex min-h-[620px] flex-col">
          <div ref={listRef} className="flex-1 space-y-3 overflow-auto px-4 py-4">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={clsx(
                    'max-w-[92%] rounded-2xl px-4 py-3 text-sm shadow-glass',
                    m.role === 'user'
                      ? 'ml-auto bg-gradient-to-br from-neon-600 to-indigo-500 text-white'
                      : 'bg-white/60 dark:bg-white/5',
                  )}
                >
                  <div className="whitespace-pre-wrap leading-relaxed">{m.content}</div>
                </motion.div>
              ))}
            </AnimatePresence>

            {busy && (
              <div className="max-w-[92%] rounded-2xl bg-white/60 px-4 py-3 text-sm shadow-glass dark:bg-white/5">
                <div className="animate-pulse opacity-70">Thinking…</div>
              </div>
            )}
          </div>

          <div className="border-t border-white/20 p-3 dark:border-white/10">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    void onSend()
                  }
                }}
                placeholder="Type a message… (any language)"
                className="min-h-[44px] flex-1 resize-none rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm shadow-glass outline-none transition focus:border-neon-500/60 focus:ring-2 focus:ring-neon-500/20 dark:border-white/10 dark:bg-white/5"
              />
              <button
                onClick={() => void onSend()}
                disabled={busy || input.trim().length === 0}
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-neon-600 to-indigo-500 px-4 text-sm font-semibold text-white shadow-glow transition disabled:opacity-50"
              >
                <SendHorizonal className="h-4 w-4" />
                Send
              </button>
            </div>
            <div className="mt-2 text-[11px] opacity-70">
              Tip: ask for “1 day plan / 1 week itinerary / 1 month plan” and include budget +
              interests.
            </div>
          </div>
        </div>

        <aside className="border-t border-white/20 p-4 dark:border-white/10 md:border-l md:border-t-0">
          <div className="text-sm font-semibold">Smart suggestions</div>
          <div className="mt-1 text-xs opacity-70">Click to continue the flow.</div>

          <div className="mt-3 space-y-2">
            {(suggestions.length ? suggestions : defaultSuggestions).map((s) => (
              <button
                key={s}
                onClick={() => void onSend(s)}
                className="w-full rounded-2xl border border-white/20 bg-white/40 px-3 py-2 text-left text-xs shadow-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-white/20 bg-white/40 p-3 text-xs opacity-80 dark:border-white/10 dark:bg-white/5">
            <div className="font-semibold">Multilingual support</div>
            <div className="mt-1">
              English • Telugu • Hindi • French • Spanish • Japanese
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

const defaultSuggestions = [
  'Plan a 1 day itinerary for a first-time visitor (culture + food).',
  'Show crowd prediction for the top 5 attractions this afternoon.',
  'Find nearby restaurants: vegetarian, mid-range, highly rated.',
  'Book a taxi for tomorrow 9:00 AM from my hotel to the main attraction.',
]

