import type { AvailabilityEvent } from '@/lib/availabilityTimeline'
import { formatEgp } from '@/lib/data'

interface AvailabilityTimelineProps {
  events: AvailabilityEvent[]
  title?: string
}

export function AvailabilityTimeline({ events, title = 'When can I access?' }: AvailabilityTimelineProps) {
  return (
    <section className="avail-timeline">
      <h2 className="avail-timeline-title">{title}</h2>
      <ol className="avail-timeline-list">
        {events.map((event) => (
          <li key={event.id} className={`avail-timeline-item avail-timeline-item--${event.status}`}>
            <div className="avail-timeline-marker" aria-hidden="true" />
            <div className="avail-timeline-body">
              <strong>{event.label}</strong>
              <span className="avail-timeline-meta">
                Invested {event.investedDate} · Available {event.availableDate}
              </span>
              <span className="avail-timeline-amount">{formatEgp(event.amountEgp, true)}</span>
              <span className={`avail-timeline-status pill pill--${event.status === 'available' ? 'done' : event.status === 'pending' ? 'pending' : 'info'}`}>
                {event.status === 'available' ? 'Available' : event.status === 'pending' ? 'Pending' : 'Locked'}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
