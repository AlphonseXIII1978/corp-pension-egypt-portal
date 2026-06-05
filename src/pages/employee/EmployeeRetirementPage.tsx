import { useMemo, useState } from 'react'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { DEMO_EMPLOYEE, formatEgp } from '@/lib/data'

export function EmployeeRetirementPage() {
  const [retireAge, setRetireAge] = useState(DEMO_EMPLOYEE.retirementAge)
  const [monthlyTopUp, setMonthlyTopUp] = useState(2000)

  const projection = useMemo(() => {
    const yearsLeft = Math.max(retireAge - DEMO_EMPLOYEE.currentAge, 1)
    const monthlyContrib = DEMO_EMPLOYEE.balanceEgp * 0.004 + monthlyTopUp
    const rate = 0.28 / 12
    let balance = DEMO_EMPLOYEE.balanceEgp
    for (let i = 0; i < yearsLeft * 12; i++) {
      balance = balance * (1 + rate) + monthlyContrib
    }
    const monthlyIncome = (balance * 0.04) / 12
    return { balance, monthlyIncome, yearsLeft }
  }, [retireAge, monthlyTopUp])

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="Retirement plan"
        subtitle="Project your savings based on contributions and optional top-ups."
      />

      <section className="emp-card emp-card--projection">
        <p className="emp-projection-eyebrow">At age {retireAge}</p>
        <p className="emp-projection-balance">{formatEgp(projection.balance)}</p>
        <p className="emp-projection-sub">Estimated balance</p>
        <div className="emp-projection-income">
          <span>Est. monthly income</span>
          <strong>{formatEgp(projection.monthlyIncome)}</strong>
        </div>
      </section>

      <section className="emp-card">
        <label className="emp-slider-field">
          <div className="emp-slider-head">
            <span className="emp-field-label">Retirement age</span>
            <span className="emp-slider-value">{retireAge}</span>
          </div>
          <input
            type="range"
            min={55}
            max={65}
            value={retireAge}
            onChange={(e) => setRetireAge(Number(e.target.value))}
            className="emp-slider"
          />
        </label>

        <label className="emp-slider-field">
          <div className="emp-slider-head">
            <span className="emp-field-label">Monthly top-up</span>
            <span className="emp-slider-value">{formatEgp(monthlyTopUp, true)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={10000}
            step={500}
            value={monthlyTopUp}
            onChange={(e) => setMonthlyTopUp(Number(e.target.value))}
            className="emp-slider"
          />
        </label>
      </section>

      <section className="emp-card">
        <dl className="emp-summary-list">
          <div><dt>Current age</dt><dd>{DEMO_EMPLOYEE.currentAge}</dd></div>
          <div><dt>Years to retire</dt><dd>{projection.yearsLeft}</dd></div>
          <div><dt>Current balance</dt><dd>{formatEgp(DEMO_EMPLOYEE.balanceEgp, true)}</dd></div>
          <div><dt>Vested today</dt><dd>{formatEgp(DEMO_EMPLOYEE.vestedEgp, true)}</dd></div>
        </dl>
        <p className="emp-disclaimer">
          Illustrative projection at 28% annual return. Not financial advice.
        </p>
      </section>
    </div>
  )
}
