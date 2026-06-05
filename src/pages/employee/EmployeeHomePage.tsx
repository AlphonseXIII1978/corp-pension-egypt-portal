import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { PeriodChart } from '@/components/ui/PeriodChart'
import { AvailabilityTimeline } from '@/components/ui/AvailabilityTimeline'
import { ActionCard } from '@/components/employee/ActionCard'
import { DEMO_EMPLOYEE, FUNDS, TRANSACTIONS, formatEgp, formatPct } from '@/lib/data'
import { annuityEquivalent } from '@/lib/pensionSimulator'
import { getActionItems, EMPLOYEE_NOTIFICATIONS, getUnreadCount } from '@/lib/notifications'
import { AVAILABILITY_EVENTS } from '@/lib/availabilityTimeline'
import { CHART_PERIODS, getPortfolioContributionHistory, getPortfolioInvestmentHistory, type ChartPeriod, type HistoryPoint } from '@/lib/fundHistory'

function buildPeriodData(getData: (p: ChartPeriod) => HistoryPoint[]): Record<ChartPeriod, HistoryPoint[]> {
  return Object.fromEntries(CHART_PERIODS.map((p) => [p, getData(p)])) as Record<ChartPeriod, HistoryPoint[]>
}

const QUICK_STATS = [
  { icon: '🏢', value: `${DEMO_EMPLOYEE.employerPct}%`, label: 'Employer', sub: 'monthly rate' },
  { icon: '👤', value: `${DEMO_EMPLOYEE.employeePct}%`, label: 'You', sub: 'auto-deducted' },
  { icon: '🔒', value: '100%', label: 'Vested', sub: 'employer share' },
]

const monthlyContrib = 4200

export function EmployeeHomePage() {
  const [chartTab, setChartTab] = useState<'investment' | 'contributions'>('investment')
  const recent = TRANSACTIONS.slice(0, 3)
  const actions = getActionItems(EMPLOYEE_NOTIFICATIONS).slice(0, 3)
  const unread = getUnreadCount(EMPLOYEE_NOTIFICATIONS)

  const annuity = annuityEquivalent(
    DEMO_EMPLOYEE.balanceEgp,
    DEMO_EMPLOYEE.currentAge,
    DEMO_EMPLOYEE.retirementAge,
    monthlyContrib,
  )

  const investmentData = useMemo(() => buildPeriodData(getPortfolioInvestmentHistory), [])
  const contributionData = useMemo(() => buildPeriodData(getPortfolioContributionHistory), [])

  return (
    <div className="emp-page emp-page--home">
      {actions.length > 0 && (
        <section className="emp-actions-section" aria-label="Actions to do">
          <div className="emp-card-head">
            <h2>Actions to do</h2>
            <Link to="/employee/notifications" className="emp-link">
              {unread > 0 ? `${unread} new` : 'See all'}
            </Link>
          </div>
          <div className="action-card-list">
            {actions.map((action) => (
              <ActionCard key={action.id} action={action} />
            ))}
          </div>
        </section>
      )}

      <section className="emp-hero" aria-label="Account summary">
        <p className="emp-hero-greeting">Good morning, {DEMO_EMPLOYEE.firstName}</p>
        <p className="emp-hero-label">Total savings</p>
        <p className="emp-hero-balance">{formatEgp(DEMO_EMPLOYEE.balanceEgp)}</p>
        <p className="emp-hero-return">{formatPct(DEMO_EMPLOYEE.ytdReturnPct)} YTD return</p>

        <div className="emp-annuity-equiv">
          <span className="emp-annuity-label">≈ Annuity at {DEMO_EMPLOYEE.retirementAge}</span>
          <strong className="emp-annuity-value">{formatEgp(annuity.monthlyAtRetirement)}/mo</strong>
          <span className="emp-annuity-sub">Illustrative — subject to AXA Egypt product terms</span>
        </div>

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

        <Link to="/employee/add" className="emp-hero-cta">
          Add to fund
        </Link>
      </section>

      <section className="emp-card emp-card--chart">
        <div className="emp-card-head">
          <h2>Performance</h2>
          <div className="emp-chart-tabs">
            <button
              type="button"
              className={`emp-chart-tab${chartTab === 'investment' ? ' emp-chart-tab--active' : ''}`}
              onClick={() => setChartTab('investment')}
            >
              Investment
            </button>
            <button
              type="button"
              className={`emp-chart-tab${chartTab === 'contributions' ? ' emp-chart-tab--active' : ''}`}
              onClick={() => setChartTab('contributions')}
            >
              Contributions
            </button>
          </div>
        </div>
        <PeriodChart
          dataByPeriod={chartTab === 'investment' ? investmentData : contributionData}
          color={chartTab === 'investment' ? '#38b2ac' : '#2c5282'}
          height={100}
          ariaLabel={chartTab === 'investment' ? 'Investment performance' : 'Contribution growth'}
        />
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
        <AvailabilityTimeline events={AVAILABILITY_EVENTS.slice(0, 3)} title="Upcoming availability" />
        <Link to="/employee/portfolio" className="emp-link-block">View full timeline →</Link>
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

      <Link to="/employee/documents" className="emp-quick-link">
        <span aria-hidden="true">📄</span>
        <div>
          <strong>Document center</strong>
          <span>Tax certificates & statements</span>
        </div>
        <span className="emp-quick-link-arrow">→</span>
      </Link>
    </div>
  )
}
