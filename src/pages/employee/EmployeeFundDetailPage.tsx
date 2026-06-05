import { Link, useParams, Navigate } from 'react-router-dom'
import { PeriodChart } from '@/components/ui/PeriodChart'
import { AvailabilityTimeline } from '@/components/ui/AvailabilityTimeline'
import { DEMO_EMPLOYEE, FUNDS, FUND_RETURN_DETAILS, formatEgp, formatPct, type FundId } from '@/lib/data'
import { getAvailabilityForFund } from '@/lib/availabilityTimeline'
import { CHART_PERIODS, getFundInvestmentHistory, getPeriodGainEgp, getPeriodReturnPct } from '@/lib/fundHistory'

export function EmployeeFundDetailPage() {
  const { fundId } = useParams<{ fundId: string }>()
  const fund = FUNDS.find((f) => f.id === fundId)

  if (!fund) return <Navigate to="/employee/portfolio" replace />

  const balance = Math.round(DEMO_EMPLOYEE.balanceEgp * fund.allocationPct / 100)
  const detail = FUND_RETURN_DETAILS.find((d) => d.fundId === fund.id)!
  const dataByPeriod = Object.fromEntries(
    CHART_PERIODS.map((p) => [p, getFundInvestmentHistory(fund.id as FundId, p)]),
  ) as Record<typeof CHART_PERIODS[number], { label: string; value: number }[]>

  const chart3m = dataByPeriod['3M']
  const gain3m = getPeriodGainEgp(chart3m)
  const pct3m = getPeriodReturnPct(chart3m)
  const events = getAvailabilityForFund(fund.name)

  return (
    <div className="emp-page emp-page--fund-detail">
      <Link to="/employee/portfolio" className="emp-back-link">← My investments</Link>

      <header className="fund-detail-header">
        <span className="fund-detail-id">FRA-{fund.id.toUpperCase().slice(0, 8)}</span>
        <h1 className="fund-detail-name">{fund.name}</h1>
        <p className="fund-detail-balance">{formatEgp(balance)}</p>
        <p className={`fund-detail-change${gain3m >= 0 ? ' is-positive' : ''}`}>
          {gain3m >= 0 ? '+' : ''}{formatEgp(gain3m, true)} ↑ {pct3m.toFixed(2)}% · Last 3 months
        </p>
      </header>

      <section className="emp-card emp-card--chart">
        <PeriodChart
          dataByPeriod={dataByPeriod}
          color={fund.color}
          height={140}
          ariaLabel={`${fund.name} performance`}
        />
      </section>

      <Link
        to={`/employee/add?fund=${fund.id}`}
        className="emp-fab"
        aria-label={`Add to ${fund.name}`}
      >
        <span aria-hidden="true">↻</span>
      </Link>

      <section className="emp-card">
        <h2 className="emp-card-title">Fund details</h2>
        <dl className="emp-summary-list">
          <div><dt>Allocation</dt><dd>{fund.allocationPct}%</dd></div>
          <div><dt>YTD return</dt><dd>{formatPct(detail.returnYtd)}</dd></div>
          <div><dt>3M return</dt><dd>{formatPct(detail.return3m)}</dd></div>
          <div><dt>Since inception</dt><dd>{formatPct(detail.returnSinceInception)}</dd></div>
        </dl>
      </section>

      <section className="emp-card">
        <AvailabilityTimeline events={events} />
      </section>
    </div>
  )
}
