import { PageHeader } from '@/components/ui/PageHeader'
import { COMPANY } from '@/lib/data'

const REPORTS = [
  { id: 'fra-q2', name: 'FRA Quarterly Investment Report', due: '15 Jul 2026', status: 'draft' },
  { id: 'member-stmt', name: 'Annual Member Statements', due: '31 Jan 2027', status: 'scheduled' },
  { id: 'actuarial', name: 'Actuarial Valuation', due: '30 Sep 2026', status: 'in-progress' },
  { id: 'participation', name: 'Participation & Vesting Summary', due: 'On demand', status: 'ready' },
  { id: 'tax', name: 'Employer Tax Deduction Report', due: 'On demand', status: 'ready' },
]

export function HRReportsPage() {
  return (
    <div className="page-content">
      <PageHeader
        badge="Service Hub"
        title="Reports & Compliance"
        description="Tailored reports for FRA submissions, board meetings, and internal HR analytics."
        actions={
          <button type="button" className="btn btn-primary">Generate custom report</button>
        }
      />

      <div className="report-cards">
        {REPORTS.map((report) => (
          <article key={report.id} className="report-card">
            <div className="report-card-icon" aria-hidden="true">📄</div>
            <div>
              <h3>{report.name}</h3>
              <p className="text-muted">Due: {report.due}</p>
            </div>
            <span className={`pill pill--${report.status === 'ready' ? 'done' : report.status === 'draft' ? 'pending' : 'info'}`}>
              {report.status}
            </span>
            <button type="button" className="btn btn-secondary btn-sm">Download</button>
          </article>
        ))}
      </div>

      <article className="panel panel--highlight">
        <h2>Fund disclosure (FRA Art. 68)</h2>
        <p className="text-muted">
          {COMPANY.planName} maintains a member portal with fund purposes, benefits, subscriptions,
          and management decisions — required for funds with assets ≥ EGP 10M.
        </p>
        <a href="/employee" className="btn btn-primary btn-sm">Preview member portal →</a>
      </article>
    </div>
  )
}
