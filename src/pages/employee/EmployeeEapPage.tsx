import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { CONSULT_DAYS, EAP_TOPICS } from '@/lib/ebServices'

export function EmployeeEapPage() {
  const [topic, setTopic] = useState(EAP_TOPICS[0].id)
  const [mode, setMode] = useState<'chat' | 'video' | 'phone'>('video')
  const [booked, setBooked] = useState(false)

  const selectedTopic = EAP_TOPICS.find((t) => t.id === topic)!

  if (booked) {
    return (
      <div className="emp-page">
        <div className="emp-booking-success emp-booking-success--eap">
          <span className="emp-booking-success-icon" aria-hidden="true">🧠</span>
          <h1>Session requested</h1>
          <p>
            {selectedTopic.label} · {mode === 'video' ? 'Video' : mode === 'phone' ? 'Phone' : 'Chat'} session
          </p>
          <p className="emp-booking-success-note">
            A licensed counselor will contact you within 24 hours. All sessions are 100% confidential.
          </p>
          <a href="tel:16309" className="emp-eb-crisis-link">
            Need immediate help? Crisis line 16309 (24/7)
          </a>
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
        title="Mental Health & EAP"
        subtitle="Confidential counseling in Arabic or English. 8 free sessions per year."
      />

      <section className="emp-eb-crisis-banner">
        <strong>Crisis support available 24/7</strong>
        <a href="tel:16309">Call 16309</a>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">What would you like to discuss?</p>
        <div className="emp-topic-grid">
          {EAP_TOPICS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`emp-topic${topic === t.id ? ' emp-topic--active' : ''}`}
              onClick={() => setTopic(t.id)}
            >
              <span aria-hidden="true">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">Preferred format</p>
        <div className="emp-mode-row">
          {(['video', 'phone', 'chat'] as const).map((m) => (
            <button
              key={m}
              type="button"
              className={`emp-mode-chip${mode === m ? ' emp-mode-chip--active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'video' ? '📹 Video' : m === 'phone' ? '📞 Phone' : '💬 Chat'}
            </button>
          ))}
        </div>
      </section>

      <section className="emp-card emp-card--summary">
        <h2 className="emp-card-title">Your EAP benefit</h2>
        <dl className="emp-summary-list">
          <div><dt>Sessions remaining</dt><dd>6 of 8</dd></div>
          <div><dt>Next available</dt><dd>{CONSULT_DAYS[0].label}, {CONSULT_DAYS[0].slots[0].time}</dd></div>
          <div><dt>Languages</dt><dd>Arabic, English</dd></div>
          <div><dt>Confidentiality</dt><dd>Employer never notified</dd></div>
        </dl>
      </section>

      <div className="emp-sticky-cta">
        <button type="button" className="emp-cta-btn" onClick={() => setBooked(true)}>
          Request session · {selectedTopic.label}
        </button>
        <p className="emp-cta-note">59% of Egyptian workers report stress-related symptoms — you&apos;re not alone.</p>
      </div>
    </div>
  )
}
