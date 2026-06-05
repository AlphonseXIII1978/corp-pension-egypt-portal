import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { DEMO_EMPLOYEE, FUNDS, formatEgp, formatPct } from '@/lib/data'

export function EmployeePortfolioPage() {
  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="Portfolio"
        subtitle="Monitor performance across asset classes. No hidden fees."
      />

      <div className="emp-stat-scroll">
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
        {FUNDS.map((fund) => (
          <article key={fund.id} className="emp-fund-row" style={{ borderLeftColor: fund.color }}>
            <div className="emp-fund-row-accent" aria-hidden="true" />
            <div className="emp-fund-row-body">
              <div className="emp-fund-row-top">
                <strong>{fund.name}</strong>
                <span className="emp-fund-return">{formatPct(fund.returnPct)}</span>
              </div>
              <div className="emp-fund-row-bottom">
                <span>{fund.allocationPct}% of portfolio</span>
                <span>{formatEgp(Math.round(DEMO_EMPLOYEE.balanceEgp * fund.allocationPct / 100), true)}</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
