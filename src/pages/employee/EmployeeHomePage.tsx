import { Link } from 'react-router-dom'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { DEMO_EMPLOYEE, FUNDS, TRANSACTIONS, formatEgp, formatPct } from '@/lib/data'

const QUICK_STATS = [
  { icon: '🏢', value: `${DEMO_EMPLOYEE.employerPct}%`, label: 'Employer', sub: 'monthly rate' },
  { icon: '👤', value: `${DEMO_EMPLOYEE.employeePct}%`, label: 'You', sub: 'auto-deducted' },
  { icon: '🔒', value: '100%', label: 'Vested', sub: 'employer share' },
]

export function EmployeeHomePage() {
  const recent = TRANSACTIONS.slice(0, 3)

  return (
    <div className="emp-page emp-page--home">
      <section className="emp-hero" aria-label="Account summary">
        <p className="emp-hero-greeting">Good morning, {DEMO_EMPLOYEE.firstName}</p>
        <p className="emp-hero-label">Total savings</p>
        <p className="emp-hero-balance">{formatEgp(DEMO_EMPLOYEE.balanceEgp)}</p>
        <p className="emp-hero-return">{formatPct(DEMO_EMPLOYEE.ytdReturnPct)} YTD return</p>

        <div className="emp-hero-stats">
          <div className="emp-hero-stat">
            <span className="emp-hero-stat-label">Vested</span>
            <strong>{formatEgp(DEMO_EMPLOYEE.vestedEgp, true)}</strong>
          </div>
          <div className="emp-hero-stat">
            <span className="emp-hero-stat-label">Employer</span>
            <strong>{formatEgp(DEMO_EMPLOYEE.employerContributionEgp, true)}</strong>
          </div>
          <div className="emp-hero-stat">
            <span className="emp-hero-stat-label">You</span>
            <strong>{formatEgp(DEMO_EMPLOYEE.employeeContributionEgp, true)}</strong>
          </div>
        </div>

        <Link to="/employee/top-up" className="emp-hero-cta">
          Top up savings
        </Link>
      </section>

      <section className="emp-stat-grid" aria-label="Contribution rates">
        {QUICK_STATS.map((stat) => (
          <div key={stat.label} className="emp-mini-stat">
            <span className="emp-mini-stat-icon" aria-hidden="true">{stat.icon}</span>
            <span className="emp-mini-stat-value">{stat.value}</span>
            <span className="emp-mini-stat-label">{stat.label}</span>
            <span className="emp-mini-stat-sub">{stat.sub}</span>
          </div>
        ))}
      </section>

      <section className="emp-card">
        <div className="emp-card-head">
          <h2>Your portfolio</h2>
          <Link to="/employee/portfolio" className="emp-link">Details</Link>
        </div>
        <FundAllocationBar funds={FUNDS} />
      </section>

      <section className="emp-card">
        <div className="emp-card-head">
          <h2>Recent activity</h2>
          <Link to="/employee/transactions" className="emp-link">See all</Link>
        </div>
        <ul className="emp-activity-list">
          {recent.map((tx) => (
            <li key={tx.id} className="emp-activity-item">
              <div className={`emp-activity-icon emp-activity-icon--${tx.type}`} aria-hidden="true">
                {tx.type === 'contribution' ? '💳' : tx.type === 'top-up' ? '➕' : '📈'}
              </div>
              <div className="emp-activity-body">
                <strong>{tx.label}</strong>
                <span>{tx.date}</span>
              </div>
              <span className={`emp-activity-amount${tx.type === 'return' ? ' is-positive' : ''}`}>
                {tx.type === 'return' ? '+' : ''}{formatEgp(tx.amountEgp, true)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
