import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { FundAllocationBar } from '@/components/ui/FundAllocationBar'
import { FUNDS, FUND_RETURN_DETAILS, getBlendedReturn, formatPct } from '@/lib/data'
import { ALLOCATION_PRESETS, type PresetId } from '@/lib/fundHistory'

export function HRInvestmentsPage() {
  const [allocations, setAllocations] = useState(
    Object.fromEntries(FUNDS.map((f) => [f.id, f.allocationPct])) as Record<string, number>,
  )
  const [activePreset, setActivePreset] = useState<PresetId | 'custom'>('balanced')
  const [showApproval, setShowApproval] = useState(false)
  const blendedReturn = getBlendedReturn()
  const totalAlloc = Object.values(allocations).reduce((s, v) => s + v, 0)

  function applyPreset(presetId: PresetId) {
    setActivePreset(presetId)
    setAllocations({ ...ALLOCATION_PRESETS[presetId].allocations })
  }

  function updateAllocation(fundId: string, value: number) {
    setActivePreset('custom')
    setAllocations({ ...allocations, [fundId]: Math.max(0, Math.min(100, value)) })
  }

  return (
    <div className="page-content">
      <PageHeader
        badge="Investment policy · View & approve"
        title="Investments"
        description="Review fund allocation and returns. HR views policy; members add to individual funds. Use Simulator for projections."
        actions={
          <div className="header-btn-group">
            <Link to="/hr/simulator" className="btn btn-secondary">Open simulator</Link>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowApproval(true)}
              disabled={totalAlloc !== 100}
            >
              Submit for approval
            </button>
          </div>
        }
      />

      <div className="blended-return-banner">
        <div>
          <span className="blended-return-label">Blended portfolio return (YTD)</span>
          <strong className="blended-return-value">{formatPct(blendedReturn)}</strong>
        </div>
        <p className="blended-return-note">
          HR reviews allocation policy. Members invest into specific funds individually — no fund transfers via slider.
        </p>
      </div>

      <article className="panel panel--accent">
        <div className="panel-head">
          <h2>Current allocation</h2>
          <span className="pill pill--done">FRA approved</span>
        </div>
        <FundAllocationBar funds={FUNDS.map((f) => ({ ...f, allocationPct: allocations[f.id] }))} />
        {totalAlloc !== 100 && (
          <p className="panel-note panel-note--warn">Allocations must total 100% (currently {totalAlloc}%)</p>
        )}
      </article>

      <article className="panel">
        <h2>Allocation presets</h2>
        <p className="text-muted panel-intro">Select a preset or enter custom percentages below.</p>
        <div className="preset-row">
          {(Object.keys(ALLOCATION_PRESETS) as PresetId[]).map((id) => (
            <button
              key={id}
              type="button"
              className={`preset-chip${activePreset === id ? ' preset-chip--active' : ''}`}
              onClick={() => applyPreset(id)}
            >
              {ALLOCATION_PRESETS[id].label}
            </button>
          ))}
        </div>
      </article>

      <div className="fund-return-table-wrap">
        <table className="data-table fund-return-table allocation-input-table">
          <thead>
            <tr>
              <th>Fund</th>
              <th>Allocation %</th>
              <th>1M</th>
              <th>3M</th>
              <th>YTD</th>
            </tr>
          </thead>
          <tbody>
            {FUNDS.map((fund) => {
              const detail = FUND_RETURN_DETAILS.find((d) => d.fundId === fund.id)!
              return (
                <tr key={fund.id}>
                  <td>
                    <span className="fund-dot" style={{ background: fund.color }} aria-hidden="true" />
                    <strong>{fund.name}</strong>
                  </td>
                  <td>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="alloc-input"
                      value={allocations[fund.id]}
                      onChange={(e) => updateAllocation(fund.id, Number(e.target.value))}
                      aria-label={`${fund.name} allocation percent`}
                    />
                  </td>
                  <td>{formatPct(detail.return1m)}</td>
                  <td>{formatPct(detail.return3m)}</td>
                  <td><strong>{formatPct(detail.returnYtd)}</strong></td>
                </tr>
              )
            })}
            <tr className="fund-return-total">
              <td><strong>Total</strong></td>
              <td><strong>{totalAlloc}%</strong></td>
              <td colSpan={3}><strong>Blended {formatPct(blendedReturn)}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      {showApproval && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="approval-title">
          <div className="modal-card">
            <h2 id="approval-title">Submit allocation change?</h2>
            <p className="text-muted">Sent to pension board for review and FRA notification.</p>
            <ul className="simple-list simple-list--compact">
              {FUNDS.map((f) => (
                <li key={f.id} className="simple-list-item">
                  <span>{f.name}</span>
                  <strong>{allocations[f.id]}%</strong>
                </li>
              ))}
            </ul>
            <div className="modal-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setShowApproval(false)}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={() => setShowApproval(false)}>Confirm submission</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
