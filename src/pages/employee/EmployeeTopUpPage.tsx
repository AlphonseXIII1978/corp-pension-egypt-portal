import { useState } from 'react'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { FUNDS, formatEgp } from '@/lib/data'

export function EmployeeTopUpPage() {
  const [amount, setAmount] = useState(5000)
  const [fundId, setFundId] = useState(FUNDS[3].id)

  const selected = FUNDS.find((f) => f.id === fundId)!

  return (
    <div className="emp-page emp-page--topup">
      <EmployeePageTitle
        title="Top-up"
        subtitle="Boost savings across money market, fixed income, equities, USD, and gold."
      />

      <section className="emp-card">
        <label className="emp-field">
          <span className="emp-field-label">Amount (EGP)</span>
          <input
            type="number"
            inputMode="numeric"
            className="emp-field-input emp-field-input--amount"
            value={amount}
            min={500}
            step={500}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </label>

        <div className="emp-chip-row">
          {[2000, 5000, 10000, 25000].map((v) => (
            <button
              key={v}
              type="button"
              className={`emp-chip${amount === v ? ' emp-chip--active' : ''}`}
              onClick={() => setAmount(v)}
            >
              {formatEgp(v, true)}
            </button>
          ))}
        </div>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">Select fund</p>
        <div className="emp-fund-picker">
          {FUNDS.map((fund) => (
            <button
              key={fund.id}
              type="button"
              className={`emp-fund-pick${fundId === fund.id ? ' emp-fund-pick--active' : ''}`}
              onClick={() => setFundId(fund.id)}
              style={{ borderTopColor: fund.color }}
            >
              <strong>{fund.name}</strong>
              <span>{fund.returnPct}% YTD</span>
            </button>
          ))}
        </div>
      </section>

      <section className="emp-card emp-card--summary">
        <dl className="emp-summary-list">
          <div><dt>Fund</dt><dd>{selected.name}</dd></div>
          <div><dt>Amount</dt><dd>{formatEgp(amount)}</dd></div>
          <div><dt>Expected YTD</dt><dd>{selected.returnPct}%</dd></div>
          <div><dt>Fees</dt><dd>None</dd></div>
        </dl>
      </section>

      <div className="emp-sticky-cta">
        <button type="button" className="emp-cta-btn">
          Confirm top-up · {formatEgp(amount)}
        </button>
        <p className="emp-cta-note">Managed by EFG Hermes & Azimut AM</p>
      </div>
    </div>
  )
}
