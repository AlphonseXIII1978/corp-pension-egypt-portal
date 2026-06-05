import type { Fund } from '@/lib/data'

interface FundAllocationBarProps {
  funds: Fund[]
}

export function FundAllocationBar({ funds }: FundAllocationBarProps) {
  return (
    <div className="fund-allocation">
      <div className="fund-allocation-bar" role="img" aria-label="Portfolio allocation">
        {funds.map((fund) => (
          <div
            key={fund.id}
            className="fund-allocation-segment"
            style={{ width: `${fund.allocationPct}%`, background: fund.color }}
            title={`${fund.name}: ${fund.allocationPct}%`}
          />
        ))}
      </div>
      <ul className="fund-allocation-legend">
        {funds.map((fund) => (
          <li key={fund.id}>
            <span className="fund-legend-dot" style={{ background: fund.color }} />
            <span className="fund-legend-name">{fund.name}</span>
            <span className="fund-legend-pct">{fund.allocationPct}%</span>
            <span className="fund-legend-return">{fund.returnPct}% YTD</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
