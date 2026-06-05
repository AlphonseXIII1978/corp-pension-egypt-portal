import { PageHeader } from '@/components/ui/PageHeader'
import { CONTRACT, CONTRACT_AMENDMENTS } from '@/lib/documents'

export function HRContractPage() {
  return (
    <div className="page-content">
      <PageHeader
        badge="Plan administration"
        title="Contract"
        description="Access your corporate pension agreement, contribution terms, and amendment history."
        actions={
          <button type="button" className="btn btn-primary">Download PDF</button>
        }
      />

      <article className="panel panel--accent">
        <div className="panel-head">
          <h2>{CONTRACT.planName}</h2>
          <span className={`pill pill--${CONTRACT.status === 'active' ? 'done' : 'pending'}`}>
            {CONTRACT.status === 'active' ? 'Active' : 'Pending renewal'}
          </span>
        </div>
        <dl className="contract-grid">
          <div><dt>Fund ID</dt><dd>{CONTRACT.fundId}</dd></div>
          <div><dt>Employer</dt><dd>{CONTRACT.employerName}</dd></div>
          <div><dt>Effective date</dt><dd>{CONTRACT.effectiveDate}</dd></div>
          <div><dt>Renewal date</dt><dd>{CONTRACT.renewalDate}</dd></div>
          <div><dt>Employer contribution</dt><dd>{CONTRACT.employerContributionPct}% of salary</dd></div>
          <div><dt>Employee contribution</dt><dd>{CONTRACT.employeeContributionPct}% of salary</dd></div>
          <div><dt>Vesting</dt><dd>{CONTRACT.vestingSchedule}</dd></div>
          <div><dt>Fund manager</dt><dd>{CONTRACT.fundManager}</dd></div>
          <div><dt>Custodian</dt><dd>{CONTRACT.custodian}</dd></div>
        </dl>
      </article>

      <article className="panel">
        <div className="panel-head">
          <h2>Amendment history</h2>
        </div>
        <ul className="timeline-list">
          {CONTRACT_AMENDMENTS.map((amd) => (
            <li key={amd.id} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-body">
                <div className="timeline-head">
                  <strong>{amd.summary}</strong>
                  <span className="pill pill--info">{amd.type.replace('-', ' ')}</span>
                </div>
                <span className="text-muted">{amd.date} · {amd.id}</span>
              </div>
            </li>
          ))}
        </ul>
      </article>

      <article className="panel panel--highlight">
        <h2>Need to amend the contract?</h2>
        <p className="text-muted">
          Contribution rate changes and allocation updates require board approval and FRA notification.
          Contact your relationship manager to initiate an amendment.
        </p>
        <button type="button" className="btn btn-secondary btn-sm">Contact relationship manager</button>
      </article>
    </div>
  )
}
