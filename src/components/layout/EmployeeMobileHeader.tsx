import { Link } from 'react-router-dom'
import { DEMO_EMPLOYEE } from '@/lib/data'
import { EMPLOYEE_NOTIFICATIONS, getUnreadCount } from '@/lib/notifications'

export function EmployeeMobileHeader() {
  const unread = getUnreadCount(EMPLOYEE_NOTIFICATIONS)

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
        <Link
          to="/employee/notifications"
          className="emp-notif-bell"
          aria-label={`Notifications${unread > 0 ? `, ${unread} unread` : ''}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9z" strokeLinejoin="round" />
            <path d="M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" />
          </svg>
          {unread > 0 && <span className="emp-notif-badge">{unread}</span>}
        </Link>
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
