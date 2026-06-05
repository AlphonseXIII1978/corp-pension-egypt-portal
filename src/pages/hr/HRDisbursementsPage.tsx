import { PageHeader } from '@/components/ui/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { DISBURSEMENTS, formatEgp } from '@/lib/data'

export function HRDisbursementsPage() {
  return (
    <div className="page-content">
      <PageHeader
        badge="Benefit payments"
        title="Disbursements"
        description="Review and process retirement, resignation, and partial withdrawal requests."
        actions={
          <button type="button" className="btn btn-primary">New disbursement</button>
        }
      />

      <div className="claims-layout">
        <aside className="claims-list-panel">
          <div className="panel-toolbar">
            <h2>Requests</h2>
            <select className="select-input select-input--compact" aria-label="Filter status">
              <option>All</option>
              <option>Pending</option>
              <option>Approved</option>
            </select>
          </div>
          <ul className="claims-list">
            {DISBURSEMENTS.map((d) => (
              <li key={d.id} className="claims-list-item claims-list-item--active">
                <strong>{d.employee}</strong>
                <span className="text-muted">{d.id} · {d.requestedAt}</span>
                <div className="claims-list-meta">
                  <StatusBadge status={d.type} />
                  <span>{formatEgp(d.amountEgp, true)}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <section className="claims-detail-panel">
          <div className="panel-toolbar">
            <h2>Request detail</h2>
            <StatusBadge status="pending" />
          </div>
          <div className="detail-body">
            <dl className="detail-grid">
              <div><dt>Employee</dt><dd>Karim Abdel</dd></div>
              <div><dt>Type</dt><dd>Retirement (age 60)</dd></div>
              <div><dt>Requested</dt><dd>28 May 2026</dd></div>
              <div><dt>Vested balance</dt><dd>{formatEgp(285000)}</dd></div>
              <div><dt>Employer share</dt><dd>{formatEgp(168000)}</dd></div>
              <div><dt>Employee share</dt><dd>{formatEgp(117000)}</dd></div>
              <div><dt>Payment method</dt><dd>Lump sum</dd></div>
              <div><dt>Tax withholding</dt><dd>Per FRA guidelines</dd></div>
            </dl>
            <div className="detail-actions">
              <button type="button" className="btn btn-secondary">Request documents</button>
              <button type="button" className="btn btn-primary">Approve & pay</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
