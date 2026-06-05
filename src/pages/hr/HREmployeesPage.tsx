import { useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { EMPLOYEES, formatEgp } from '@/lib/data'

type ImportStep = 'idle' | 'upload' | 'preview' | 'done'

const MOCK_IMPORT_ROWS = [
  { id: 'EMP-1301', name: 'Sara Nabil', department: 'Marketing', status: 'valid' as const },
  { id: 'EMP-1302', name: 'Duplicate ID', department: 'Sales', status: 'error' as const, error: 'Duplicate employee ID' },
  { id: 'EMP-1303', name: 'Karim Fathy', department: 'IT', status: 'valid' as const },
]

export function HREmployeesPage() {
  const [importStep, setImportStep] = useState<ImportStep>('idle')

  return (
    <div className="page-content">
      <PageHeader
        badge="Member management"
        title="Employees"
        description="Onboard new members, manage eligibility, and track vesting status across your workforce."
        actions={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setImportStep('upload')}>
              Import CSV
            </button>
            <button type="button" className="btn btn-primary">+ Onboard employee</button>
          </>
        }
      />

      {importStep !== 'idle' && (
        <article className="panel panel--accent import-wizard">
          <div className="panel-head">
            <h2>Import employee updates</h2>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setImportStep('idle')}>✕ Close</button>
          </div>

          <div className="import-steps">
            <span className={`import-step${importStep === 'upload' ? ' import-step--active' : ['preview', 'done'].includes(importStep) ? ' import-step--done' : ''}`}>1. Upload</span>
            <span className={`import-step${importStep === 'preview' ? ' import-step--active' : importStep === 'done' ? ' import-step--done' : ''}`}>2. Preview</span>
            <span className={`import-step${importStep === 'done' ? ' import-step--active' : ''}`}>3. Confirm</span>
          </div>

          {importStep === 'upload' && (
            <div className="import-upload">
              <div className="import-dropzone">
                <span aria-hidden="true">📁</span>
                <p>Drop CSV file or click to browse</p>
                <span className="text-muted">Columns: ID, Name, Department, Grade, Join date, Contribution %</span>
              </div>
              <button type="button" className="btn btn-primary" onClick={() => setImportStep('preview')}>
                Upload sample file
              </button>
            </div>
          )}

          {importStep === 'preview' && (
            <div className="import-preview">
              <p className="text-muted">3 rows found · 1 error · 2 valid</p>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_IMPORT_ROWS.map((row) => (
                    <tr key={row.id} className={row.status === 'error' ? 'row-error' : ''}>
                      <td>{row.id}</td>
                      <td>{row.name}</td>
                      <td>{row.department}</td>
                      <td>
                        {row.status === 'error' ? (
                          <span className="pill pill--pending">{row.error}</span>
                        ) : (
                          <span className="pill pill--done">Valid</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="import-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setImportStep('upload')}>Back</button>
                <button type="button" className="btn btn-primary" onClick={() => setImportStep('done')}>
                  Import 2 employees
                </button>
              </div>
            </div>
          )}

          {importStep === 'done' && (
            <div className="import-done">
              <p className="import-done-msg">✓ 2 employees imported successfully. 1 row skipped due to errors.</p>
              <p className="text-muted">Production: integrate with payroll / HRIS API for automated sync.</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setImportStep('idle')}>Done</button>
            </div>
          )}
        </article>
      )}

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
