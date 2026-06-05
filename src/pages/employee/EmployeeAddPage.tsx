import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { FUNDS, formatEgp, type FundId } from '@/lib/data'

type PaymentType = 'one-time' | 'recurring'
type Frequency = 'monthly' | 'quarterly'

export function EmployeeAddPage() {
  const [searchParams] = useSearchParams()
  const initialFund = (searchParams.get('fund') as FundId) || FUNDS[3].id

  const [amount, setAmount] = useState(5000)
  const [fundId, setFundId] = useState<FundId>(
    FUNDS.some((f) => f.id === initialFund) ? initialFund : FUNDS[3].id,
  )
  const [paymentType, setPaymentType] = useState<PaymentType>('one-time')
  const [frequency, setFrequency] = useState<Frequency>('monthly')
  const [videoOpen, setVideoOpen] = useState(false)

  const selected = FUNDS.find((f) => f.id === fundId)!
  const nextDebit = paymentType === 'recurring'
    ? frequency === 'monthly' ? '5 Jul 2026' : '5 Sep 2026'
    : null

  return (
    <div className="emp-page emp-page--add">
      <EmployeePageTitle
        title="Add to fund"
        subtitle="Invest a one-time amount or set up recurring contributions to a specific fund."
      />

      <section className="emp-card emp-card--video">
        <div className="emp-video-card">
          <button
            type="button"
            className="emp-video-play"
            onClick={() => setVideoOpen(!videoOpen)}
            aria-label="Play: Why add to your fund?"
          >
            <span className="emp-video-play-icon" aria-hidden="true">▶</span>
          </button>
          <div className="emp-video-body">
            <strong>Why add to a fund?</strong>
            <p>See how voluntary investments compound and diversify your pension portfolio.</p>
            <button type="button" className="emp-link" onClick={() => setVideoOpen(!videoOpen)}>
              {videoOpen ? 'Hide video' : 'Watch 2-min guide'}
            </button>
          </div>
        </div>
        {videoOpen && (
          <div className="emp-video-placeholder" role="img" aria-label="Add to fund video placeholder">
            <p>Video: Voluntary Investment Benefits Guide</p>
          </div>
        )}
        <a href="#" className="emp-doc-attachment" onClick={(e) => e.preventDefault()}>
          <span aria-hidden="true">📎</span>
          Investment Benefits Guide (PDF)
        </a>
      </section>

      <section className="emp-card">
        <p className="emp-field-label">Payment type</p>
        <div className="emp-chip-row">
          <button
            type="button"
            className={`emp-chip${paymentType === 'one-time' ? ' emp-chip--active' : ''}`}
            onClick={() => setPaymentType('one-time')}
          >
            One-time
          </button>
          <button
            type="button"
            className={`emp-chip${paymentType === 'recurring' ? ' emp-chip--active' : ''}`}
            onClick={() => setPaymentType('recurring')}
          >
            Recurring
          </button>
        </div>

        {paymentType === 'recurring' && (
          <div className="emp-recurring-options">
            <label className="emp-field">
              <span className="emp-field-label">Frequency</span>
              <select
                className="emp-field-select"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as Frequency)}
              >
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
              </select>
            </label>
            <p className="emp-recurring-note">Next debit: <strong>{nextDebit}</strong></p>
          </div>
        )}
      </section>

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
          <div><dt>Type</dt><dd>{paymentType === 'one-time' ? 'One-time' : `Recurring (${frequency})`}</dd></div>
          <div><dt>Fund</dt><dd>{selected.name}</dd></div>
          <div><dt>Amount</dt><dd>{formatEgp(amount)}{paymentType === 'recurring' ? '/period' : ''}</dd></div>
          <div><dt>Available</dt><dd>{paymentType === 'one-time' ? 'T+3 business days' : 'After each debit'}</dd></div>
          <div><dt>Fees</dt><dd>None</dd></div>
        </dl>
      </section>

      <div className="emp-sticky-cta">
        <button type="button" className="emp-cta-btn">
          Confirm {paymentType === 'one-time' ? 'investment' : 'recurring plan'} · {formatEgp(amount)}
        </button>
        <p className="emp-cta-note">Managed by EFG Hermes & Azimut AM</p>
      </div>
    </div>
  )
}
