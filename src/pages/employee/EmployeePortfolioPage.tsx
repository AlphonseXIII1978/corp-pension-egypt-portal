import { useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { AvailabilityTimeline } from '@/components/ui/AvailabilityTimeline'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { DEMO_EMPLOYEE, FUNDS, formatEgp, formatPct } from '@/lib/data'
import { AVAILABILITY_EVENTS } from '@/lib/availabilityTimeline'

export function EmployeePortfolioPage() {
  const [showRequest, setShowRequest] = useState(false)
  const [reason, setReason] = useState('')

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="My investments"
        subtitle="Your holdings across segregated pension funds."
      />

      <div className="emp-badge-row">
        <span className="emp-policy-badge">Company default allocation</span>
        <span className="emp-policy-note">Changes require employer approval</span>
      </div>

      <div className="emp-stat-row">
        <div className="emp-stat-pill emp-stat-pill--primary">
          <span className="emp-stat-pill-value">{formatEgp(DEMO_EMPLOYEE.balanceEgp, true)}</span>
          <span className="emp-stat-pill-label">Total balance</span>
        </div>
        <div className="emp-stat-pill">
          <span className="emp-stat-pill-value">{formatPct(DEMO_EMPLOYEE.ytdReturnPct)}</span>
          <span className="emp-stat-pill-label">YTD return</span>
        </div>
        <div className="emp-stat-pill">
          <span className="emp-stat-pill-value">{formatEgp(DEMO_EMPLOYEE.vestedEgp, true)}</span>
          <span className="emp-stat-pill-label">Vested</span>
        </div>
      </div>

      <section className="emp-card emp-card--accent">
        <h2 className="emp-card-title">Allocation</h2>
        <FundAllocationBar funds={FUNDS} />
      </section>

      <section className="emp-fund-list">
        <h2 className="emp-section-label">Funds</h2>
        {FUNDS.map((fund) => {
          const balance = Math.round(DEMO_EMPLOYEE.balanceEgp * fund.allocationPct / 100)
          return (
            <Link
              key={fund.id}
              to={`/employee/portfolio/${fund.id}`}
              className="emp-fund-row emp-fund-row--link"
              style={{ borderLeftColor: fund.color }}
            >
              <div className="emp-fund-row-body">
                <div className="emp-fund-row-top">
                  <strong>{fund.name}</strong>
                  <span className="emp-fund-return">{formatPct(fund.returnPct)}</span>
                </div>
                <div className="emp-fund-row-bottom">
                  <span>{fund.allocationPct}% · {formatEgp(balance, true)}</span>
                  <span className="emp-fund-row-arrow">→</span>
                </div>
              </div>
            </Link>
          )
        })}
      </section>

      <section className="emp-card">
        <AvailabilityTimeline events={AVAILABILITY_EVENTS} />
      </section>

      <section className="emp-card">
        <h2 className="emp-card-title">Request allocation change</h2>
        <p className="emp-card-desc">
          Your employer sets the default fund mix. You may request a change — subject to plan rules and board approval.
        </p>
        {!showRequest ? (
          <button type="button" className="emp-cta-btn emp-cta-btn--outline" onClick={() => setShowRequest(true)}>
            Request change
          </button>
        ) : (
          <div className="emp-request-form">
            <label className="emp-field">
              <span className="emp-field-label">Reason for request</span>
              <textarea
                className="emp-field-textarea"
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Prefer higher fixed income allocation…"
              />
            </label>
            <div className="emp-request-actions">
              <button type="button" className="emp-chip" onClick={() => setShowRequest(false)}>Cancel</button>
              <button type="button" className="emp-cta-btn emp-cta-btn--inline" disabled={!reason.trim()}>
                Submit request
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
