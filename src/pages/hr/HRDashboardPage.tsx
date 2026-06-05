import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { KpiCard } from '@/components/ui/KpiCard'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { StatusBadge } from '@/components/ui/StatusBadge'
import {
  COMPANY,
  FUNDS,
  HR_KPIS,
  DISBURSEMENTS,
  MONTHLY_CONTRIBUTIONS,
  getBlendedReturn,
  formatEgp,
  formatPct,
} from '@/lib/data'

export function HRDashboardPage() {
  const maxContrib = Math.max(...MONTHLY_CONTRIBUTIONS.map((m) => m.employer + m.employee))
  const blendedReturn = getBlendedReturn()

  return (
    <div className="page-content">
      <PageHeader
        badge="Service Hub · 24/7"
        title="Pension Portfolio Overview"
        description={`Real-time visibility on ${COMPANY.planName}. Monitor savings, investments, and member activity.`}
        actions={
          <Link to="/hr/reports" className="btn btn-primary">
            Download report
          </Link>
        }
      />

      <section className="home-kpi-strip" aria-label="Key metrics">
        <div className="home-kpi-scroll">
          {HR_KPIS.map((kpi) => (
            <KpiCard key={kpi.id} {...kpi} sub={kpi.sub} />
          ))}
        </div>
      </section>

      <div className="dashboard-grid">
        <article className="panel panel--accent">
          <div className="panel-head">
            <h2>Portfolio allocation</h2>
            <Link to="/hr/investments" className="btn btn-ghost btn-sm">Manage →</Link>
          </div>
          <div className="blended-inline">
            <span>Blended return (YTD)</span>
            <strong>{formatPct(blendedReturn)}</strong>
          </div>
          <FundAllocationBar funds={FUNDS} />
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2>Monthly contributions</h2>
            <Link to="/hr/contributions" className="btn btn-ghost btn-sm">View all →</Link>
          </div>
          <div className="contrib-chart" role="img" aria-label="Monthly contribution trend">
            {MONTHLY_CONTRIBUTIONS.map((row) => {
              const total = row.employer + row.employee
              return (
                <div key={row.month} className="contrib-bar-group">
                  <div className="contrib-bar-stack" style={{ height: `${(total / maxContrib) * 100}%` }}>
                    <div className="contrib-bar contrib-bar--employer" style={{ flex: row.employer }} />
                    <div className="contrib-bar contrib-bar--employee" style={{ flex: row.employee }} />
                  </div>
                  <span className="contrib-bar-label">{row.month}</span>
                </div>
              )
            })}
          </div>
          <div className="contrib-legend">
            <span><i className="dot dot--employer" /> Employer</span>
            <span><i className="dot dot--employee" /> Employee</span>
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <h2>Pending disbursements</h2>
            <Link to="/hr/disbursements" className="btn btn-ghost btn-sm">Review →</Link>
          </div>
          <ul className="simple-list">
            {DISBURSEMENTS.filter((d) => d.status !== 'paid').map((d) => (
              <li key={d.id} className="simple-list-item">
                <div>
                  <strong>{d.employee}</strong>
                  <span className="text-muted">{d.type} · {d.requestedAt}</span>
                </div>
                <div className="simple-list-end">
                  <span>{formatEgp(d.amountEgp, true)}</span>
                  <StatusBadge status={d.status} />
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article className="panel panel--highlight">
          <h2>Quick actions</h2>
          <div className="quick-actions">
            <Link to="/hr/employees" className="quick-action">
              <span aria-hidden="true">👤</span>
              Onboard employee
            </Link>
            <Link to="/hr/contributions" className="quick-action">
              <span aria-hidden="true">💳</span>
              Process contributions
            </Link>
            <Link to="/hr/investments" className="quick-action">
              <span aria-hidden="true">📈</span>
              Review allocation
            </Link>
            <Link to="/hr/contract" className="quick-action">
              <span aria-hidden="true">📋</span>
              View contract
            </Link>
            <Link to="/hr/simulator" className="quick-action">
              <span aria-hidden="true">🧮</span>
              Pension simulator
            </Link>
            <Link to="/hr/reports" className="quick-action">
              <span aria-hidden="true">📄</span>
              FRA quarterly report
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
