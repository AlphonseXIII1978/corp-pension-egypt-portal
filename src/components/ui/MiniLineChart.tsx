interface DataPoint {
  label: string
  value: number
}

interface MiniLineChartProps {
  data: DataPoint[]
  height?: number
  color?: string
  fillColor?: string
  className?: string
  ariaLabel?: string
}

export function MiniLineChart({
  data,
  height = 80,
  color = '#38b2ac',
  fillColor = 'rgba(56, 178, 172, 0.15)',
  className = '',
  ariaLabel = 'Balance trend chart',
}: MiniLineChartProps) {
  if (data.length < 2) return null

  const width = 320
  const padding = { top: 8, right: 4, bottom: 20, left: 4 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  const values = data.map((d) => d.value)
  const min = Math.min(...values) * 0.95
  const max = Math.max(...values) * 1.02
  const range = max - min || 1

  const points = data.map((d, i) => {
    const x = padding.left + (i / (data.length - 1)) * chartW
    const y = padding.top + chartH - ((d.value - min) / range) * chartH
    return { x, y, ...d }
  })

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padding.top + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padding.top + chartH).toFixed(1)} Z`

  const labelIndices = [0, Math.floor(data.length / 2), data.length - 1]

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`mini-line-chart ${className}`}
      role="img"
      aria-label={ariaLabel}
      preserveAspectRatio="none"
    >
      <path d={areaPath} fill={fillColor} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} />
      ))}
      {labelIndices.map((i) => (
        <text
          key={i}
          x={points[i].x}
          y={height - 4}
          textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}
          className="mini-line-chart-label"
        >
          {data[i].label}
        </text>
      ))}
    </svg>
  )
}
