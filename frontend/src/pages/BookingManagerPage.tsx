import { CheckCircle2, Clock, XCircle } from 'lucide-react'

type Booking = {
  id: string
  type: 'taxi' | 'restaurant' | 'tour_guide'
  title: string
  when: string
  status: 'pending' | 'accepted' | 'rejected'
}

export function BookingManagerPage() {
  const bookings: Booking[] = [
    {
      id: 'b1',
      type: 'taxi',
      title: 'Taxi • Hotel → Old City',
      when: 'Tomorrow 09:00',
      status: 'pending',
    },
    {
      id: 'b2',
      type: 'restaurant',
      title: 'Reservation • Vegetarian Bistro (2 people)',
      when: 'Today 19:30',
      status: 'accepted',
    },
    {
      id: 'b3',
      type: 'tour_guide',
      title: 'Tour guide • Heritage walk',
      when: 'Sat 08:00',
      status: 'rejected',
    },
  ]

  return (
    <div className="space-y-5">
      <div className="tg-glass p-5">
        <div className="text-sm font-semibold">Booking Manager</div>
        <div className="mt-1 text-xs opacity-70">
          All bookings created from chat suggestions are saved here.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {bookings.map((b) => (
          <div key={b.id} className="tg-glass p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold">{b.title}</div>
                <div className="mt-1 text-xs opacity-70">{b.when}</div>
              </div>
              <StatusPill status={b.status} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button className="rounded-2xl border border-white/20 bg-white/40 px-4 py-2 text-xs font-semibold shadow-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                View details
              </button>
              <button className="rounded-2xl border border-white/20 bg-white/40 px-4 py-2 text-xs font-semibold shadow-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
                Message provider
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: Booking['status'] }) {
  if (status === 'accepted') {
    return (
      <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        <CheckCircle2 className="h-4 w-4" /> Accepted
      </div>
    )
  }
  if (status === 'rejected') {
    return (
      <div className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
        <XCircle className="h-4 w-4" /> Rejected
      </div>
    )
  }
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300">
      <Clock className="h-4 w-4" /> Pending
    </div>
  )
}

