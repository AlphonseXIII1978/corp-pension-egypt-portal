import { useState } from 'react'
import { EmployeePageTitle } from '@/components/ui/EmployeePageTitle'
import { TRANSACTIONS, formatEgp } from '@/lib/data'

const FILTERS = ['All', 'Contributions', 'Top-ups', 'Returns'] as const

const TYPE_MAP = {
  All: null,
  Contributions: 'contribution',
  'Top-ups': 'top-up',
  Returns: 'return',
} as const

const TYPE_ICONS = {
  contribution: '💳',
  'top-up': '➕',
  return: '📈',
  disbursement: '💸',
} as const

export function EmployeeTransactionsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const typeFilter = TYPE_MAP[filter]
  const items = typeFilter
    ? TRANSACTIONS.filter((tx) => tx.type === typeFilter)
    : TRANSACTIONS

  return (
    <div className="emp-page">
      <EmployeePageTitle
        title="History"
        subtitle="Full transaction breakdown for transparent retirement planning."
      />

      <div className="emp-filter-row" role="tablist" aria-label="Filter transactions">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={`emp-filter-chip${filter === f ? ' emp-filter-chip--active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="emp-tx-list">
        {items.map((tx) => (
          <li key={tx.id} className="emp-tx-item">
            <div className={`emp-tx-icon emp-tx-icon--${tx.type}`} aria-hidden="true">
              {TYPE_ICONS[tx.type]}
            </div>
            <div className="emp-tx-body">
              <strong>{tx.label}</strong>
              <span>{tx.date} · {tx.fund}</span>
            </div>
            <span className={`emp-tx-amount${tx.type === 'return' ? ' is-positive' : ''}`}>
              {tx.type === 'return' ? '+' : ''}{formatEgp(tx.amountEgp, true)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
