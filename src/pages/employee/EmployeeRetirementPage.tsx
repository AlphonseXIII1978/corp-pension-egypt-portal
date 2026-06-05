import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { MiniLineChart } from '@/components/ui/MiniLineChart'
import { COMPANY, DEMO_EMPLOYEE, formatEgp } from '@/lib/data'
import { CONTRACT, PENSION_ADVICE } from '@/lib/documents'
import { getBlendedReturnPct, projectPension } from '@/lib/pensionSimulator'

const monthlyContrib = 4200

type PlanTab = 'coverage' | 'simulator'

export function EmployeeRetirementPage() {
  const [tab, setTab] = useState<PlanTab>('coverage')
  const [retireAge, setRetireAge] = useState(DEMO_EMPLOYEE.retirementAge)
  const [monthlyAdd, setMonthlyAdd] = useState(2000)
  const [scenario, setScenario] = useState<'current' | 'add' | 'later'>('current')

  const inputs = useMemo(() => {
    const base = {
      currentBalance: DEMO_EMPLOYEE.balanceEgp,
      currentAge: DEMO_EMPLOYEE.currentAge,
      annualReturnPct: getBlendedReturnPct(),
      monthlyContribution: monthlyContrib,
      employerContributionPct: DEMO_EMPLOYEE.employerPct,
      employeeContributionPct: DEMO_EMPLOYEE.employeePct,
      avgMonthlySalary: 35000,
    }
    if (scenario === 'add') return { ...base, retirementAge: retireAge, monthlyTopUp: monthlyAdd }
    if (scenario === 'later') return { ...base, retirementAge: retireAge + 3, monthlyTopUp: 0 }
    return { ...base, retirementAge: retireAge, monthlyTopUp: monthlyAdd }
  }, [retireAge, monthlyAdd, scenario])

  const projection = useMemo(() => projectPension(inputs), [inputs])
  const chartData = projection.yearlyProjection
    .filter((_, i) => i % 2 === 0 || i === projection.yearlyProjection.length - 1)
    .map((p) => ({ label: String(p.age), value: p.balance }))
  const baseline = useMemo(
    () => projectPension({ ...inputs, monthlyTopUp: 0, retirementAge: DEMO_EMPLOYEE.retirementAge }),
    [inputs],
  )

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="My plan"
        subtitle="Your coverage details and retirement projections."
      />

      <div className="emp-plan-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'coverage'}
          className={`emp-plan-tab${tab === 'coverage' ? ' emp-plan-tab--active' : ''}`}
          onClick={() => setTab('coverage')}
        >
          Coverage
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'simulator'}
          className={`emp-plan-tab${tab === 'simulator' ? ' emp-plan-tab--active' : ''}`}
          onClick={() => setTab('simulator')}
        >
          Simulator
        </button>
      </div>

      {tab === 'coverage' ? (
        <>
          <section className="emp-card emp-card--accent">
            <h2 className="emp-card-title">{COMPANY.planName}</h2>
            <span className="emp-policy-badge">Active · FRA supervised</span>
            <dl className="emp-summary-list emp-summary-list--spaced">
              <div><dt>Plan ID</dt><dd>{CONTRACT.fundId}</dd></div>
              <div><dt>Employer</dt><dd>{CONTRACT.employerName}</dd></div>
              <div><dt>Member since</dt><dd>{DEMO_EMPLOYEE.joinDate}</dd></div>
              <div><dt>Retirement age</dt><dd>{DEMO_EMPLOYEE.retirementAge}</dd></div>
              <div><dt>Employer contribution</dt><dd>{DEMO_EMPLOYEE.employerPct}% of salary</dd></div>
              <div><dt>Your contribution</dt><dd>{DEMO_EMPLOYEE.employeePct}% of salary</dd></div>
              <div><dt>Vesting</dt><dd>{CONTRACT.vestingSchedule}</dd></div>
              <div><dt>Fund manager</dt><dd>{CONTRACT.fundManager}</dd></div>
            </dl>
          </section>

          <section className="emp-card">
            <h2 className="emp-card-title">Your coverage today</h2>
            <dl className="emp-summary-list">
              <div><dt>Total balance</dt><dd>{formatEgp(DEMO_EMPLOYEE.balanceEgp)}</dd></div>
              <div><dt>Vested amount</dt><dd>{formatEgp(DEMO_EMPLOYEE.vestedEgp)}</dd></div>
              <div><dt>Employer share</dt><dd>{formatEgp(DEMO_EMPLOYEE.employerContributionEgp, true)}</dd></div>
              <div><dt>Your share</dt><dd>{formatEgp(DEMO_EMPLOYEE.employeeContributionEgp, true)}</dd></div>
            </dl>
            <Link to="/employee/documents" className="emp-link">View plan documents →</Link>
          </section>

          <section className="emp-card">
            <h2 className="emp-card-title">Pension advice</h2>
            <ul className="emp-advice-list">
              {PENSION_ADVICE.slice(0, 3).map((item) => (
                <li key={item.id} className="emp-advice-item">
                  <span className="emp-advice-icon" aria-hidden="true">{item.icon}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <>
          <section className="emp-card emp-card--projection">
            <p className="emp-projection-eyebrow">At age {inputs.retirementAge}</p>
            <p className="emp-projection-balance">{formatEgp(projection.projectedBalance)}</p>
            <p className="emp-projection-sub">Estimated balance (illustrative)</p>
            <div className="emp-projection-income">
              <span>Est. monthly annuity</span>
              <strong>{formatEgp(projection.monthlyAnnuity)}</strong>
            </div>
          </section>

          <section className="emp-card emp-card--chart">
            <h2 className="emp-card-title">Fund growth projection</h2>
            <MiniLineChart data={chartData} height={120} ariaLabel="Projected balance by age" />
          </section>

          <section className="emp-card">
            <p className="emp-field-label">Compare scenarios</p>
            <div className="emp-chip-row">
              {([
                ['current', 'Current plan'],
                ['add', 'With recurring add'],
                ['later', 'Retire +3 yrs'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`emp-chip${scenario === id ? ' emp-chip--active' : ''}`}
                  onClick={() => setScenario(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          <section className="emp-card">
            <label className="emp-slider-field">
              <div className="emp-slider-head">
                <span className="emp-field-label">Retirement age</span>
                <span className="emp-slider-value">{retireAge}</span>
              </div>
              <input type="range" min={55} max={65} value={retireAge} onChange={(e) => setRetireAge(Number(e.target.value))} className="emp-slider" />
            </label>
            <label className="emp-slider-field">
              <div className="emp-slider-head">
                <span className="emp-field-label">Monthly add to fund</span>
                <span className="emp-slider-value">{formatEgp(monthlyAdd, true)}</span>
              </div>
              <input type="range" min={0} max={10000} step={500} value={monthlyAdd} onChange={(e) => setMonthlyAdd(Number(e.target.value))} className="emp-slider" />
            </label>
          </section>

          <section className="emp-card emp-card--tax">
            <h2 className="emp-card-title">Tax equivalent</h2>
            <dl className="emp-summary-list">
              <div><dt>Annual employer tax benefit</dt><dd>{formatEgp(projection.taxBenefitAnnual)}</dd></div>
              <div><dt>Lifetime benefit (to retirement)</dt><dd>{formatEgp(projection.taxBenefitLifetime, true)}</dd></div>
              <div><dt>Extra from adds vs baseline</dt><dd className="is-positive">+{formatEgp(projection.projectedBalance - baseline.projectedBalance, true)}</dd></div>
            </dl>
            <Link to="/employee/documents" className="emp-link">View tax certificates →</Link>
          </section>

          <p className="emp-disclaimer">
            Simulator only — not your actual coverage. Verify annuity rates with AXA Egypt.
          </p>
        </>
      )}
    </div>
  )
}
