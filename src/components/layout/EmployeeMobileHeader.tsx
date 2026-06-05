import { Link } from 'react-router-dom'
import { DEMO_EMPLOYEE } from '@/lib/data'

export function EmployeeMobileHeader() {
  return (
    <header className="emp-header" role="banner">
      <Link to="/" className="emp-header-brand" aria-label="Back to portal home">
        <svg width="28" height="26" viewBox="0 0 40 36" fill="none" aria-hidden="true">
          <circle cx="20" cy="18" r="14" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 24c2-6 5-9 8-9s6 3 8 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="emp-header-title">My Pension</span>
      </Link>

      <div className="emp-header-actions">
        <Link to="/hr" className="emp-header-link" title="Switch to HR view">
          HR
        </Link>
        <div className="emp-header-avatar" aria-label={`Signed in as ${DEMO_EMPLOYEE.firstName}`}>
          {DEMO_EMPLOYEE.firstName[0]}
          {DEMO_EMPLOYEE.lastName[0]}
        </div>
      </div>
    </header>
  )
}
