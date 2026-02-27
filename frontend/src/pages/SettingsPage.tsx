import { useMemo, useState } from 'react'
import { Languages, Moon, Sun, Laptop } from 'lucide-react'
import { useTheme } from '../app/theme/ThemeProvider'
import type { ThemeMode } from '../app/theme/theme'

const LANGS = [
  { id: 'auto', label: 'Auto-detect' },
  { id: 'en', label: 'English' },
  { id: 'te', label: 'Telugu (తెలుగు)' },
  { id: 'hi', label: 'Hindi (हिन्दी)' },
  { id: 'fr', label: 'French (Français)' },
  { id: 'es', label: 'Spanish (Español)' },
  { id: 'ja', label: 'Japanese (日本語)' },
] as const

export function SettingsPage() {
  const { mode, setMode } = useTheme()
  const [language, setLanguage] = useState(() => localStorage.getItem('tg.language') || 'auto')

  const modeOptions = useMemo(
    () =>
      [
        { id: 'light' as const, label: 'Light', icon: Sun },
        { id: 'dark' as const, label: 'Dark', icon: Moon },
        { id: 'system' as const, label: 'System', icon: Laptop },
      ] satisfies { id: ThemeMode; label: string; icon: typeof Sun }[],
    [],
  )

  return (
    <div className="space-y-5">
      <div className="tg-glass p-5">
        <div className="text-sm font-semibold">Settings</div>
        <div className="mt-1 text-xs opacity-70">Theme + language preferences.</div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="tg-glass p-5">
          <div className="text-sm font-semibold">Appearance</div>
          <div className="mt-1 text-xs opacity-70">Dark / light mode with system support.</div>

          <div className="mt-4 flex flex-wrap gap-2">
            {modeOptions.map((m) => {
              const Icon = m.icon
              const active = mode === m.id
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={[
                    'inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold shadow-glass transition',
                    active
                      ? 'bg-gradient-to-br from-neon-600 to-indigo-500 text-white'
                      : 'border border-white/20 bg-white/40 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10',
                  ].join(' ')}
                >
                  <Icon className="h-4 w-4" />
                  {m.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="tg-glass p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Language</div>
              <div className="mt-1 text-xs opacity-70">
                Chat automatically detects language, but you can override it here.
              </div>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/40 p-2 shadow-glass dark:border-white/10 dark:bg-white/5">
              <Languages className="h-4 w-4 text-neon-600" />
            </div>
          </div>

          <div className="mt-4 grid gap-2">
            <label className="text-xs font-semibold opacity-80">Preferred language</label>
            <select
              value={language}
              onChange={(e) => {
                const v = e.target.value
                setLanguage(v)
                localStorage.setItem('tg.language', v)
              }}
              className="w-full rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm shadow-glass outline-none transition focus:border-neon-500/60 focus:ring-2 focus:ring-neon-500/20 dark:border-white/10 dark:bg-white/5"
            >
              {LANGS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

