import { useState } from 'react'
import { MiniLineChart } from './MiniLineChart'
import { CHART_PERIODS, type ChartPeriod, type HistoryPoint } from '@/lib/fundHistory'

interface PeriodChartProps {
  dataByPeriod: Record<ChartPeriod, HistoryPoint[]>
  color?: string
  height?: number
  ariaLabel?: string
  showPerformance?: boolean
}

export function PeriodChart({
  dataByPeriod,
  color = '#38b2ac',
  height = 120,
  ariaLabel = 'Performance chart',
  showPerformance = true,
}: PeriodChartProps) {
  const [period, setPeriod] = useState<ChartPeriod>('3M')
  const data = dataByPeriod[period]
  const gain = data.length >= 2 ? data[data.length - 1].value - data[0].value : 0
  const pct = data.length >= 2
    ? ((data[data.length - 1].value - data[0].value) / data[0].value) * 100
    : 0

  return (
    <div className="period-chart">
      {showPerformance && data.length >= 2 && (
        <div className="period-chart-perf">
          <span className={gain >= 0 ? 'is-positive' : 'is-negative'}>
            {gain >= 0 ? '+' : ''}{pct.toFixed(2)}%
          </span>
          <span className="period-chart-period-label">Last {period}</span>
        </div>
      )}
      <MiniLineChart data={data} height={height} color={color} ariaLabel={ariaLabel} />
      <div className="period-tabs" role="tablist" aria-label="Chart period">
        {CHART_PERIODS.map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={period === p}
            className={`period-tab${period === p ? ' period-tab--active' : ''}`}
            onClick={() => setPeriod(p)}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  )
}
