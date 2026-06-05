export interface AvailabilityEvent {
  id: string
  label: string
  investedDate: string
  availableDate: string
  amountEgp: number
  status: 'available' | 'pending' | 'locked'
  fundName?: string
}

export const AVAILABILITY_EVENTS: AvailabilityEvent[] = [
  {
    id: 'AV-001',
    label: 'Monthly contribution',
    investedDate: '2026-05-01',
    availableDate: '2026-06-01',
    amountEgp: 4200,
    status: 'pending',
    fundName: 'Blended',
  },
  {
    id: 'AV-002',
    label: 'One-time add — Gold Fund',
    investedDate: '2026-04-15',
    availableDate: '2026-04-18',
    amountEgp: 5000,
    status: 'available',
    fundName: 'Gold Fund',
  },
  {
    id: 'AV-003',
    label: 'Q1 investment return',
    investedDate: '2026-03-31',
    availableDate: '2026-04-01',
    amountEgp: 8420,
    status: 'available',
    fundName: 'Portfolio',
  },
  {
    id: 'AV-004',
    label: 'Recurring add — Equities',
    investedDate: '2026-05-05',
    availableDate: '2026-06-05',
    amountEgp: 2000,
    status: 'pending',
    fundName: 'Equities',
  },
]

export function getAvailabilityForFund(fundName: string): AvailabilityEvent[] {
  return AVAILABILITY_EVENTS.filter(
    (e) => e.fundName === fundName || e.fundName === 'Blended' || e.fundName === 'Portfolio',
  )
}
