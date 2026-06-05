import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { HEALTH_CHECK_LOCATIONS } from '@/lib/ebServices'

const CHECKLIST = [
  'Blood pressure & BMI',
  'Fasting glucose & lipids',
  'Lifestyle & nutrition review',
  'Results within 48 hours in app',
]

export function EmployeeHealthCheckPage() {
  const [locationId, setLocationId] = useState(HEALTH_CHECK_LOCATIONS[0].id)
  const [booked, setBooked] = useState(false)

  const location = HEALTH_CHECK_LOCATIONS.find((l) => l.id === locationId)!

  if (booked) {
    return (
      <div className="emp-page">
        <div className="emp-booking-success">
          <span className="emp-booking-success-icon" aria-hidden="true">🩺</span>
          <h1>Screening booked</h1>
          <p>{location.name}</p>
          <p className="emp-booking-success-note">
            {location.nextSlot} · Bring your national ID. Fasting 8 hours recommended for blood panel.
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
        title="Annual Health Screening"
        subtitle="1 free biometric screening per year at partner clinics nationwide."
      />

      <section className="emp-card emp-card--accent">
        <h2 className="emp-card-title">Included in your screening</h2>
        <ul className="emp-checklist">
          {CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">Select clinic</p>
        <ul className="emp-location-list">
          {HEALTH_CHECK_LOCATIONS.map((loc) => (
            <li key={loc.id}>
              <button
                type="button"
                className={`emp-location${locationId === loc.id ? ' emp-location--active' : ''}`}
                onClick={() => setLocationId(loc.id)}
              >
                <strong>{loc.name}</strong>
                <span>{loc.address}</span>
                <span className="emp-location-slot">Next: {loc.nextSlot}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <div className="emp-sticky-cta">
        <button type="button" className="emp-cta-btn" onClick={() => setBooked(true)}>
          Book screening · {location.name.split('—')[0].trim()}
        </button>
        <p className="emp-cta-note">75% of Egyptian employees rank health screenings as their top benefit.</p>
      </div>
    </div>
  )
}
