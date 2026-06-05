import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import {
  EB_SERVICES,
  EB_CATEGORIES,
  EB_RECOMMENDATIONS,
  getEbService,
  type EbServiceCategory,
} from '@/lib/ebServices'

export function EmployeeServicesPage() {
  const [category, setCategory] = useState<EbServiceCategory | 'All'>('All')

  const filtered = useMemo(
    () => (category === 'All' ? EB_SERVICES : EB_SERVICES.filter((s) => s.category === category)),
    [category],
  )

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="Care & Benefits"
        subtitle="Tele-consultation, mental health, health screenings & more — included with your employer plan."
      />

      <section className="emp-eb-helpline" aria-label="24/7 support">
        <div>
          <strong>24/7 Health Helpline</strong>
          <span>Arabic & English · Nurse triage</span>
        </div>
        <a href="tel:16309" className="emp-eb-helpline-btn">Call 16309</a>
      </section>

      <section className="emp-eb-rec" aria-label="Recommended for you">
        <h2 className="emp-section-label">Recommended for you</h2>
        <div className="emp-eb-rec-track">
          {EB_RECOMMENDATIONS.map((rec) => {
            const service = getEbService(rec.serviceId)!
            return (
              <Link
                key={rec.serviceId}
                to={service.route ?? '/employee/services'}
                className="emp-eb-rec-card"
              >
                <span className="emp-eb-rec-icon" aria-hidden="true">{service.icon}</span>
                <strong>{service.name}</strong>
                <span>{rec.reason}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <div className="emp-filter-row" role="tablist" aria-label="Filter services">
        {EB_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`emp-filter-chip${category === cat ? ' emp-filter-chip--active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <ul className="emp-eb-list">
        {filtered.map((service) => (
          <li key={service.id}>
            <article className="emp-eb-card">
              <div className="emp-eb-card-icon" aria-hidden="true">{service.icon}</div>
              <div className="emp-eb-card-body">
                <div className="emp-eb-card-top">
                  <span className="emp-eb-cat">{service.category}</span>
                  {service.copay && <span className="emp-eb-copay">{service.copay}</span>}
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="emp-eb-meta">
                  <span>{service.availability}</span>
                  {service.sessionsPerYear && (
                    <span>{service.sessionsPerYear} sessions/yr</span>
                  )}
                </div>
              </div>
              {service.route ? (
                <Link to={service.route} className="emp-eb-card-action">
                  Book
                </Link>
              ) : service.id === 'health-helpline' ? (
                <a href="tel:16309" className="emp-eb-card-action">Call</a>
              ) : (
                <button type="button" className="emp-eb-card-action">Soon</button>
              )}
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}
