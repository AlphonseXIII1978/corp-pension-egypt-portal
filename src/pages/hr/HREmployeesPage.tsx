import { PageHeader } from '@/components/ui/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EMPLOYEES, formatEgp } from '@/lib/data'

export function HREmployeesPage() {
  return (
    <div className="page-content">
      <PageHeader
        badge="Member management"
        title="Employees"
        description="Onboard new members, manage eligibility, and track vesting status across your workforce."
        actions={
          <>
            <button type="button" className="btn btn-secondary">Import CSV</button>
            <button type="button" className="btn btn-primary">+ Onboard employee</button>
          </>
        }
      />

      <div className="table-toolbar">
        <input type="search" className="search-input" placeholder="Search by name or ID…" aria-label="Search employees" />
        <select className="select-input" aria-label="Filter by status">
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Grade</th>
              <th>Join date</th>
              <th>Contribution</th>
              <th>Balance</th>
              <th>Vested</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {EMPLOYEES.map((emp) => (
              <tr key={emp.id}>
                <td>
                  <strong>{emp.name}</strong>
                  <span className="text-muted table-sub">{emp.id}</span>
                </td>
                <td>{emp.department}</td>
                <td>{emp.grade}</td>
                <td>{emp.joinDate}</td>
                <td>{emp.employerPct}% + {emp.employeePct}%</td>
                <td>{emp.balanceEgp > 0 ? formatEgp(emp.balanceEgp, true) : '—'}</td>
                <td>{emp.vestedPct > 0 ? `${emp.vestedPct}%` : '—'}</td>
                <td><StatusBadge status={emp.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
