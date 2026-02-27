import { useMemo, useState } from 'react'
import { Check, Plus, X } from 'lucide-react'

type Service = { id: string; name: string; type: 'taxi' | 'restaurant' | 'tour_guide' }
type Request = { id: string; title: string; when: string; status: 'pending' | 'accepted' | 'rejected' }

export function ProviderAdminPage() {
  const [services, setServices] = useState<Service[]>([
    { id: 's1', name: 'Airport Pickup Taxi', type: 'taxi' },
    { id: 's2', name: 'Vegetarian Bistro', type: 'restaurant' },
    { id: 's3', name: 'Heritage Walk Guide', type: 'tour_guide' },
  ])

  const [requests, setRequests] = useState<Request[]>([
    { id: 'r1', title: 'Taxi • Hotel → Old City', when: 'Tomorrow 09:00', status: 'pending' },
    { id: 'r2', title: 'Restaurant • Reservation for 2', when: 'Today 19:30', status: 'pending' },
  ])

  const nextServiceName = useMemo(() => {
    const n = services.length + 1
    return `New Service ${n}`
  }, [services.length])

  return (
    <div className="space-y-5">
      <div className="tg-glass p-5">
        <div className="text-sm font-semibold">Provider Admin Panel</div>
        <div className="mt-1 text-xs opacity-70">
          Add services, manage availability, and accept/reject booking requests.
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="tg-glass p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Your services</div>
              <div className="mt-1 text-xs opacity-70">Visible to tourists in chat + explore.</div>
            </div>
            <button
              onClick={() =>
                setServices((s) => [
                  ...s,
                  { id: crypto.randomUUID(), name: nextServiceName, type: 'tour_guide' },
                ])
              }
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-br from-neon-600 to-indigo-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {services.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/35 px-4 py-3 text-xs shadow-glass dark:border-white/10 dark:bg-white/5"
              >
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div className="mt-0.5 opacity-70">{s.type}</div>
                </div>
                <button className="rounded-xl border border-white/20 bg-white/40 px-3 py-2 font-semibold shadow-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="tg-glass p-5">
          <div>
            <div className="text-sm font-semibold">Booking requests</div>
            <div className="mt-1 text-xs opacity-70">Accept or reject to update status.</div>
          </div>

          <div className="mt-4 space-y-2">
            {requests.map((r) => (
              <div
                key={r.id}
                className="rounded-2xl border border-white/20 bg-white/35 p-4 text-xs shadow-glass dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{r.title}</div>
                    <div className="mt-1 opacity-70">{r.when}</div>
                  </div>
                  <div className="rounded-full bg-amber-500/15 px-3 py-1 font-semibold text-amber-700 dark:text-amber-300">
                    {r.status}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      setRequests((prev) =>
                        prev.map((x) => (x.id === r.id ? { ...x, status: 'accepted' } : x)),
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 font-semibold text-white shadow-glow transition hover:opacity-95"
                  >
                    <Check className="h-4 w-4" /> Accept
                  </button>
                  <button
                    onClick={() =>
                      setRequests((prev) =>
                        prev.map((x) => (x.id === r.id ? { ...x, status: 'rejected' } : x)),
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2 font-semibold text-white shadow-glow transition hover:opacity-95"
                  >
                    <X className="h-4 w-4" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

