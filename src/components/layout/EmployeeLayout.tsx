import { Outlet } from 'react-router-dom'
import { EmployeeMobileHeader } from './EmployeeMobileHeader'
import { EmployeeBottomNav } from './EmployeeBottomNav'

export function EmployeeLayout() {
  return (
    <div className="app app--employee">
      <div className="employee-shell">
        <EmployeeMobileHeader />
        <main className="employee-main" id="employee-main">
          <Outlet />
        </main>
        <EmployeeBottomNav />
      </div>
    </div>
  )
}
