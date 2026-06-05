type Accent = 'teal' | 'navy' | 'coral' | 'green'

interface KpiCardProps {
  icon: string
  value: string
  label: string
  sub?: string
  accent?: Accent
}

export function KpiCard({ icon, value, label, sub, accent = 'navy' }: KpiCardProps) {
  return (
    <div className={`home-kpi-card home-kpi-card--${accent}`}>
      <span className={`home-kpi-icon home-kpi-icon--${accent}`} aria-hidden="true">
        {icon}
      </span>
      <span className="home-kpi-value">{value}</span>
      <span className="home-kpi-body">
        <span className="home-kpi-label">{label}</span>
        {sub && <span className="home-kpi-sub">{sub}</span>}
      </span>
    </div>
  )
}
