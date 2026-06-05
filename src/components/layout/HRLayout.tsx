import { NavLink, Outlet, Link } from 'react-router-dom'
import { COMPANY } from '@/lib/data'

const NAV = [
  { to: '/hr', label: 'Dashboard', end: true },
  { to: '/hr/employees', label: 'Employees', end: false },
  { to: '/hr/contributions', label: 'Contributions', end: false },
  { to: '/hr/investments', label: 'Investments', end: false },
  { to: '/hr/simulator', label: 'Simulator', end: false },
  { to: '/hr/contract', label: 'Contract', end: false },
  { to: '/hr/disbursements', label: 'Disbursements', end: false },
  { to: '/hr/reports', label: 'Reports', end: false },
] as const

export function HRLayout() {
  return (
    <div className="app app--hr">
      <header className="portal-header" role="banner">
        <div className="portal-header-inner">
          <Link to="/" className="portal-brand">
            <div className="brand-logo">
              <svg width="34" height="32" viewBox="0 0 40 36" fill="none" aria-hidden="true">
                <circle cx="20" cy="18" r="14" stroke="white" strokeWidth="1.8" />
                <path d="M12 24c2-6 5-9 8-9s6 3 8 9" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <span className="brand-name">HR Dashboard</span>
              <span className="brand-tag">{COMPANY.name}</span>
            </div>
          </Link>

          <nav className="portal-nav portal-nav--visible" aria-label="HR navigation">
            <ul className="nav-list">
              {NAV.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="portal-header-actions">
            <Link to="/employee" className="btn btn-secondary btn-sm header-switch">
              Employee view
            </Link>
            <div className="portal-user">
              <span className="user-name">HR Admin</span>
              <div className="user-avatar" aria-hidden="true">HA</div>
            </div>
          </div>
        </div>
      </header>

      <main className="portal-main portal-main--hr">
        <Outlet />
      </main>

      <footer className="portal-footer">
        <p>{COMPANY.planName} · {COMPANY.fundId} · FRA Supervised</p>
      </footer>
    </div>
  )
}
