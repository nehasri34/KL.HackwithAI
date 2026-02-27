import { useMemo, useState } from 'react'
import { MapPinned, Sparkles } from 'lucide-react'

type Place = {
  id: string
  name: string
  category: string
  popularity: number
  crowd: 'Low' | 'Medium' | 'High'
  bestTime: string
  durationMins: number
  nearby: string[]
}

export function ExplorePlacesPage() {
  const [q, setQ] = useState('')

  const places = useMemo<Place[]>(
    () => [
      {
        id: 'p1',
        name: 'Old City Heritage Walk',
        category: 'Culture',
        popularity: 88,
        crowd: 'High',
        bestTime: '08:00–10:30',
        durationMins: 120,
        nearby: ['Local bazaar', 'Street food lane'],
      },
      {
        id: 'p2',
        name: 'Lakefront Sunset Point',
        category: 'Nature',
        popularity: 74,
        crowd: 'Medium',
        bestTime: '17:00–18:30',
        durationMins: 75,
        nearby: ['Boat ride', 'Coffee roasters'],
      },
      {
        id: 'p3',
        name: 'City Art District',
        category: 'Shopping',
        popularity: 69,
        crowd: 'Low',
        bestTime: '11:00–15:00',
        durationMins: 90,
        nearby: ['Galleries', 'Handmade crafts'],
      },
    ],
    [],
  )

  const filtered = places.filter((p) =>
    (p.name + ' ' + p.category).toLowerCase().includes(q.toLowerCase()),
  )

  return (
    <div className="space-y-5">
      <div className="tg-glass p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold">Explore Places</div>
            <div className="mt-1 text-xs opacity-70">
              Popularity, crowd prediction, best visiting hours, nearby attractions.
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="rounded-2xl border border-white/20 bg-white/40 px-3 py-2 text-xs shadow-glass dark:border-white/10 dark:bg-white/5">
              <span className="inline-flex items-center gap-1">
                <Sparkles className="h-4 w-4 text-neon-600" /> Tourist Intelligence
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search attractions, markets, museums…"
            className="w-full rounded-2xl border border-white/30 bg-white/60 px-4 py-3 text-sm shadow-glass outline-none transition focus:border-neon-500/60 focus:ring-2 focus:ring-neon-500/20 dark:border-white/10 dark:bg-white/5"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((p) => (
          <div key={p.id} className="tg-glass p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold">{p.name}</div>
                <div className="mt-1 text-xs opacity-70">{p.category}</div>
              </div>
              <div className="rounded-2xl bg-ink-900/5 px-3 py-1 text-xs font-semibold dark:bg-white/10">
                {p.popularity} popularity
              </div>
            </div>

            <div className="mt-4 grid gap-2 text-xs">
              <Info label="Crowd prediction" value={p.crowd} />
              <Info label="Best visiting time" value={p.bestTime} />
              <Info label="Estimated duration" value={`${p.durationMins} min`} />
              <Info label="Nearby" value={p.nearby.join(' • ')} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-neon-600 to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:opacity-95">
                <MapPinned className="h-4 w-4" />
                View on map
              </button>
              <button className="rounded-2xl border border-white/20 bg-white/40 px-4 py-2 text-xs font-semibold shadow-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                Add to itinerary
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/20 bg-white/30 px-3 py-2 shadow-glass dark:border-white/10 dark:bg-white/5">
      <div className="opacity-70">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  )
}

