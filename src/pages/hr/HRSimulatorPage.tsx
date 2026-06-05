import { useMemo, useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { MiniLineChart } from '@/components/ui/MiniLineChart'
import { COMPANY } from '@/lib/data'
import { getBlendedReturnPct, projectPension } from '@/lib/pensionSimulator'
import { formatEgp } from '@/lib/data'

export function HRSimulatorPage() {
  const [avgSalary, setAvgSalary] = useState(35000)
  const [employerPct, setEmployerPct] = useState(5)
  const [employeePct, setEmployeePct] = useState(3)
  const [retirementAge, setRetirementAge] = useState(60)
  const [avgAge, setAvgAge] = useState(38)
  const [annualReturn, setAnnualReturn] = useState(getBlendedReturnPct())

  const projection = useMemo(() => {
    const monthlyContrib = avgSalary * ((employerPct + employeePct) / 100)
    const perMemberBalance = 186420
    return projectPension({
      currentBalance: perMemberBalance,
      currentAge: avgAge,
      retirementAge,
      monthlyContribution: monthlyContrib,
      monthlyTopUp: 0,
      annualReturnPct: annualReturn,
      employerContributionPct: employerPct,
      employeeContributionPct: employeePct,
      avgMonthlySalary: avgSalary,
    })
  }, [avgSalary, employerPct, employeePct, retirementAge, avgAge, annualReturn])

  const chartData = projection.yearlyProjection.map((p) => ({
    label: String(p.age),
    value: p.balance,
  }))

  const planWideBalance = projection.projectedBalance * COMPANY.members

  return (
    <div className="page-content">
      <PageHeader
        badge="Planning tool"
        title="Pension Simulator"
        description="Adjust assumptions on the left and see projected fund growth update live on the right."
      />

      <div className="simulator-layout">
        <div className="simulator-workspace">
          <aside className="panel simulator-controls">
            <h2>Assumptions</h2>
            <div className="simulator-fields">
              <label className="sim-field">
                <div className="sim-field-head">
                  <span>Avg. monthly salary</span>
                  <strong>{formatEgp(avgSalary)}</strong>
                </div>
                <input type="range" min={15000} max={80000} step={1000} value={avgSalary} onChange={(e) => setAvgSalary(Number(e.target.value))} />
              </label>
              <label className="sim-field">
                <div className="sim-field-head">
                  <span>Employer contribution</span>
                  <strong>{employerPct}%</strong>
                </div>
                <input type="range" min={3} max={10} step={0.5} value={employerPct} onChange={(e) => setEmployerPct(Number(e.target.value))} />
              </label>
              <label className="sim-field">
                <div className="sim-field-head">
                  <span>Employee contribution</span>
                  <strong>{employeePct}%</strong>
                </div>
                <input type="range" min={1} max={8} step={0.5} value={employeePct} onChange={(e) => setEmployeePct(Number(e.target.value))} />
              </label>
              <label className="sim-field">
                <div className="sim-field-head">
                  <span>Avg. member age</span>
                  <strong>{avgAge}</strong>
                </div>
                <input type="range" min={25} max={55} value={avgAge} onChange={(e) => setAvgAge(Number(e.target.value))} />
              </label>
              <label className="sim-field">
                <div className="sim-field-head">
                  <span>Retirement age</span>
                  <strong>{retirementAge}</strong>
                </div>
                <input type="range" min={55} max={65} value={retirementAge} onChange={(e) => setRetirementAge(Number(e.target.value))} />
              </label>
              <label className="sim-field">
                <div className="sim-field-head">
                  <span>Expected annual return</span>
                  <strong>{annualReturn}%</strong>
                </div>
                <input type="range" min={15} max={35} step={0.5} value={annualReturn} onChange={(e) => setAnnualReturn(Number(e.target.value))} />
              </label>
            </div>
          </aside>

          <section className="panel panel--accent simulator-chart-panel">
            <div className="simulator-chart-head">
              <h2>Projection at age {retirementAge}</h2>
              <div className="sim-results sim-results--inline">
                <div className="sim-result-card">
                  <span className="sim-result-label">Per member</span>
                  <strong className="sim-result-value">{formatEgp(projection.projectedBalance)}</strong>
                </div>
                <div className="sim-result-card">
                  <span className="sim-result-label">Monthly annuity</span>
                  <strong className="sim-result-value">{formatEgp(projection.monthlyAnnuity)}</strong>
                </div>
                <div className="sim-result-card">
                  <span className="sim-result-label">Plan-wide AUM</span>
                  <strong className="sim-result-value">{formatEgp(planWideBalance, true)}</strong>
                </div>
              </div>
            </div>

            <div className="sim-chart-wrap sim-chart-wrap--large">
              <p className="sim-chart-title">Fund growth over time (per member)</p>
              <MiniLineChart
                data={chartData}
                height={180}
                className="mini-line-chart--hr"
                ariaLabel="Projected balance by age"
              />
            </div>
          </section>
        </div>

        <section className="panel panel--highlight">
          <h2>Tax equivalent</h2>
          <dl className="tax-equiv-grid">
            <div>
              <dt>Annual employer tax benefit</dt>
              <dd>{formatEgp(projection.taxBenefitAnnual)}</dd>
              <span className="text-muted">22.5% corporate tax on employer contributions</span>
            </div>
            <div>
              <dt>Lifetime tax benefit (to retirement)</dt>
              <dd>{formatEgp(projection.taxBenefitLifetime, true)}</dd>
              <span className="text-muted">Cumulative employer contribution deduction</span>
            </div>
          </dl>
          <p className="panel-note">
            Illustrative only. Tax treatment subject to Egyptian tax law and AXA Egypt product terms.
          </p>
        </section>
      </div>
    </div>
  )
}
