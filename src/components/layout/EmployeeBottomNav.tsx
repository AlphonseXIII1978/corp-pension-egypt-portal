import { NavLink } from 'react-router-dom'
import { EMPLOYEE_NAV_ROUTES } from './EmployeeBottomNavIcons'

export function EmployeeBottomNav() {
  return (
    <nav className="emp-bottom-nav" aria-label="Employee navigation">
      <ul className="emp-bottom-nav-list">
        {EMPLOYEE_NAV_ROUTES.map(({ id, to, end, Icon, label }) => {
          const featured = id === 'topup'
          return (
          <li key={id} className={`emp-bottom-nav-item${featured ? ' emp-bottom-nav-item--featured' : ''}`}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `emp-bottom-nav-link${isActive ? ' emp-bottom-nav-link--active' : ''}${featured ? ' emp-bottom-nav-link--featured' : ''}`
              }
              aria-label={label}
            >
              {({ isActive }) => (
                <>
                  <span className="emp-bottom-nav-icon-wrap" aria-hidden="true">
                    <Icon className="emp-bottom-nav-icon" />
                    {isActive && <span className="emp-bottom-nav-indicator" />}
                  </span>
                  <span className="emp-bottom-nav-label">{label}</span>
                </>
              )}
            </NavLink>
          </li>
          )
        })}
      </ul>
    </nav>
  )
}
