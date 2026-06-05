import { PageHeader } from '@/components/ui/PageHeader'
import { MONTHLY_CONTRIBUTIONS, formatEgp } from '@/lib/data'

export function HRContributionsPage() {
  const latest = MONTHLY_CONTRIBUTIONS[MONTHLY_CONTRIBUTIONS.length - 1]
  const total = latest.employer + latest.employee

  return (
    <div className="page-content">
      <PageHeader
        badge="Payroll integration"
        title="Contributions"
        description="Manage monthly employer and employee contributions. Upload payroll files or sync via API."
        actions={
          <>
            <button type="button" className="btn btn-secondary">Upload payroll</button>
            <button type="button" className="btn btn-primary">Process May 2026</button>
          </>
        }
      />

      <div className="stat-row">
        <div className="stat-card stat-card--success">
          <span className="stat-value">{formatEgp(total, true)}</span>
          <span className="stat-label">May 2026 total</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{formatEgp(latest.employer, true)}</span>
          <span className="stat-label">Employer share</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{formatEgp(latest.employee, true)}</span>
          <span className="stat-label">Employee share</span>
        </div>
        <div className="stat-card stat-card--warning">
          <span className="stat-value">248</span>
          <span className="stat-label">Members included</span>
        </div>
      </div>

      <article className="panel">
        <div className="panel-head">
          <h2>Contribution schedule</h2>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Employer</th>
                <th>Employee</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_CONTRIBUTIONS.map((row, i) => (
                <tr key={row.month}>
                  <td>2026-{row.month}</td>
                  <td>{formatEgp(row.employer, true)}</td>
                  <td>{formatEgp(row.employee, true)}</td>
                  <td><strong>{formatEgp(row.employer + row.employee, true)}</strong></td>
                  <td>
                    <span className={`pill pill--${i === MONTHLY_CONTRIBUTIONS.length - 1 ? 'pending' : 'done'}`}>
                      {i === MONTHLY_CONTRIBUTIONS.length - 1 ? 'Pending' : 'Processed'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </div>
  )
}
