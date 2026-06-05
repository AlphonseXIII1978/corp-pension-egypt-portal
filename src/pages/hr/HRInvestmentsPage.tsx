import { PageHeader } from '@/components/ui/PageHeader'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { FUNDS, formatPct } from '@/lib/data'

export function HRInvestmentsPage() {
  return (
    <div className="page-content">
      <PageHeader
        badge="Investment policy"
        title="Investments"
        description="Build your pension fund portfolio by risk appetite. Pre-set funds or customize segregated allocations."
        actions={
          <button type="button" className="btn btn-primary">Request allocation change</button>
        }
      />

      <article className="panel panel--accent">
        <div className="panel-head">
          <h2>Current allocation</h2>
          <span className="pill pill--done">FRA approved</span>
        </div>
        <FundAllocationBar funds={FUNDS} />
      </article>

      <div className="fund-grid">
        {FUNDS.map((fund) => (
          <article key={fund.id} className="fund-card">
            <div className="fund-card-head" style={{ borderColor: fund.color }}>
              <h3>{fund.name}</h3>
              <span className="fund-card-return">{formatPct(fund.returnPct)} YTD</span>
            </div>
            <dl className="fund-card-meta">
              <div>
                <dt>Allocation</dt>
                <dd>{fund.allocationPct}%</dd>
              </div>
              <div>
                <dt>Manager</dt>
                <dd>{fund.id === 'gold' || fund.id === 'usd' ? 'Azimut AM' : 'EFG Hermes AM'}</dd>
              </div>
              <div>
                <dt>Members can top-up</dt>
                <dd>Yes</dd>
              </div>
            </dl>
            <input
              type="range"
              min={0}
              max={50}
              defaultValue={fund.allocationPct}
              className="fund-slider"
              aria-label={`${fund.name} allocation`}
            />
          </article>
        ))}
      </div>

      <p className="panel-note">
        DC fund boards may set investment policies subject to FRA approval. Corporate sponsor review required.
      </p>
    </div>
  )
}
