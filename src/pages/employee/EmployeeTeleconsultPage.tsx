import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { CONSULT_DAYS, TELECONSULT_TYPES } from '@/lib/ebServices'

export function EmployeeTeleconsultPage() {
  const [consultType, setConsultType] = useState<(typeof TELECONSULT_TYPES)[number]['id']>(TELECONSULT_TYPES[0].id)
  const [dayIndex, setDayIndex] = useState(0)
  const [slotId, setSlotId] = useState<string | null>(null)
  const [booked, setBooked] = useState(false)

  const day = CONSULT_DAYS[dayIndex]
  const selectedType = TELECONSULT_TYPES.find((t) => t.id === consultType)!
  const selectedSlot = day.slots.find((s) => s.id === slotId)

  if (booked && selectedSlot) {
    return (
      <div className="emp-page">
        <div className="emp-booking-success">
          <span className="emp-booking-success-icon" aria-hidden="true">✓</span>
          <h1>Consultation booked</h1>
          <p>
            {selectedType.label} · {day.label} at {selectedSlot.time}
          </p>
          <p className="emp-booking-success-note">
            You&apos;ll receive a secure video link via SMS. Consultations available in Arabic & English.
          </p>
          <Link to="/employee/services" className="emp-cta-btn emp-cta-btn--inline">
            Back to Care & Benefits
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="emp-page emp-page--booking">
      <EmployeePageTitle
        title="Tele-consultation"
        subtitle="Licensed providers across Egypt. Same-day GP slots available."
      />

      <section className="emp-card">
        <p className="emp-field-label">Consultation type</p>
        <div className="emp-consult-types">
          {TELECONSULT_TYPES.map((type) => (
            <button
              key={type.id}
              type="button"
              className={`emp-consult-type${consultType === type.id ? ' emp-consult-type--active' : ''}`}
              onClick={() => setConsultType(type.id)}
            >
              <span aria-hidden="true">{type.icon}</span>
              <strong>{type.label}</strong>
              <span>{type.duration}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">Select day</p>
        <div className="emp-day-row">
          {CONSULT_DAYS.map((d, i) => (
            <button
              key={d.date}
              type="button"
              className={`emp-day-chip${dayIndex === i ? ' emp-day-chip--active' : ''}`}
              onClick={() => { setDayIndex(i); setSlotId(null) }}
            >
              {d.label}
            </button>
          ))}
        </div>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">Available times</p>
        <div className="emp-slot-grid">
          {day.slots.map((slot) => (
            <button
              key={slot.id}
              type="button"
              disabled={!slot.available}
              className={`emp-slot${slotId === slot.id ? ' emp-slot--active' : ''}${!slot.available ? ' emp-slot--disabled' : ''}`}
              onClick={() => setSlotId(slot.id)}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </section>

      <div className="emp-sticky-cta">
        <button
          type="button"
          className="emp-cta-btn"
          disabled={!slotId}
          onClick={() => setBooked(true)}
        >
          Confirm · {selectedType.label}
        </button>
        <p className="emp-cta-note">Free GP visits · EGP 50 specialist copay may apply</p>
      </div>
    </div>
  )
}
