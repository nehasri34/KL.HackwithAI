import { useMemo, useState } from 'react'
import { CalendarDays, Sparkles } from 'lucide-react'

type PlanRange = 'day' | 'week' | 'month'

export function PlannerPage() {
  const [range, setRange] = useState<PlanRange>('day')
  const [location, setLocation] = useState('Hyderabad')
  const [budget, setBudget] = useState('150')
  const [interests, setInterests] = useState<string[]>(['food', 'culture'])
  const [style, setStyle] = useState<'budget' | 'family' | 'solo' | 'luxury'>('budget')

  const interestOptions = useMemo(
    () => [
      { id: 'food', label: 'Food' },
      { id: 'culture', label: 'Culture' },
      { id: 'adventure', label: 'Adventure' },
      { id: 'shopping', label: 'Shopping' },
    ],
    [],
  )

  return (
    <div className="space-y-5">
      <div className="tg-glass p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold">Smart Travel Planner</div>
            <div className="mt-1 text-xs opacity-70">
              Generate a structured itinerary with time-wise schedule, transport, food, and best
              hours.
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/40 px-3 py-2 text-xs font-semibold shadow-glass dark:border-white/10 dark:bg-white/5">
            <Sparkles className="h-4 w-4 text-neon-600" />
            Auto optimization + weather aware
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div className="grid gap-2">
              <label className="text-xs font-semibold opacity-80">Location</label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm shadow-glass outline-none transition focus:border-neon-500/60 focus:ring-2 focus:ring-neon-500/20 dark:border-white/10 dark:bg-white/5"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-xs font-semibold opacity-80">Budget (USD)</label>
              <input
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                inputMode="numeric"
                className="w-full rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm shadow-glass outline-none transition focus:border-neon-500/60 focus:ring-2 focus:ring-neon-500/20 dark:border-white/10 dark:bg-white/5"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="grid gap-2">
              <label className="text-xs font-semibold opacity-80">Plan range</label>
              <div className="flex flex-wrap gap-2">
                <Chip active={range === 'day'} onClick={() => setRange('day')} label="1 Day" />
                <Chip active={range === 'week'} onClick={() => setRange('week')} label="1 Week" />
                <Chip active={range === 'month'} onClick={() => setRange('month')} label="1 Month" />
              </div>
            </div>

            <div className="grid gap-2">
              <label className="text-xs font-semibold opacity-80">Interests</label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((i) => (
                  <Chip
                    key={i.id}
                    active={interests.includes(i.id)}
                    onClick={() =>
                      setInterests((prev) =>
                        prev.includes(i.id) ? prev.filter((x) => x !== i.id) : [...prev, i.id],
                      )
                    }
                    label={i.label}
                  />
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <label className="text-xs font-semibold opacity-80">Travel style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value as typeof style)}
                className="w-full rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm shadow-glass outline-none transition focus:border-neon-500/60 focus:ring-2 focus:ring-neon-500/20 dark:border-white/10 dark:bg-white/5"
              >
                <option value="budget">Budget</option>
                <option value="family">Family</option>
                <option value="solo">Solo</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-neon-600 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95">
            <CalendarDays className="h-4 w-4" />
            Generate itinerary
          </button>
          <button className="rounded-2xl border border-white/20 bg-white/40 px-5 py-3 text-sm font-semibold shadow-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
            Save draft
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[1fr_360px]">
        <div className="tg-glass p-5">
          <div className="text-sm font-semibold">Calendar view</div>
          <div className="mt-1 text-xs opacity-70">Drag-and-drop optimization lands here.</div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <CalendarCard title="Morning" items={['Breakfast spot', 'Top attraction (best hours)']} />
            <CalendarCard title="Afternoon" items={['Museum / culture', 'Lunch nearby']} />
            <CalendarCard title="Evening" items={['Sunset point', 'Dinner reservation']} />
            <CalendarCard title="Night" items={['City walk', 'Return to hotel']} />
          </div>
        </div>

        <div className="tg-glass p-5">
          <div className="text-sm font-semibold">Optimizer signals</div>
          <div className="mt-3 space-y-2 text-xs">
            <Signal label="Crowd forecast" value="Avoid 16:00–18:00 at top attractions" />
            <Signal label="Rush hour" value="Taxi delay expected: +18–25 min" />
            <Signal label="Weather" value="Light rain at 14:00 — shift outdoor stops earlier" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Chip({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={[
        'rounded-2xl px-4 py-2 text-xs font-semibold shadow-glass transition',
        active
          ? 'bg-gradient-to-br from-neon-600 to-indigo-500 text-white'
          : 'border border-white/20 bg-white/40 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

function CalendarCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/35 p-4 shadow-glass dark:border-white/10 dark:bg-white/5">
      <div className="text-xs font-semibold opacity-80">{title}</div>
      <div className="mt-2 space-y-2">
        {items.map((i) => (
          <div
            key={i}
            className="rounded-xl border border-white/20 bg-white/50 px-3 py-2 text-xs shadow-glass dark:border-white/10 dark:bg-white/5"
          >
            {i}
          </div>
        ))}
      </div>
    </div>
  )
}

function Signal({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/35 p-3 shadow-glass dark:border-white/10 dark:bg-white/5">
      <div className="font-semibold">{label}</div>
      <div className="mt-1 opacity-75">{value}</div>
    </div>
  )
}

