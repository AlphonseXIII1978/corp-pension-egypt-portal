type Status = 'active' | 'pending' | 'terminated' | 'approved' | 'paid' | 'retirement' | 'resignation' | 'partial'

const LABELS: Record<Status, string> = {
  active: 'Active',
  pending: 'Pending',
  terminated: 'Terminated',
  approved: 'Approved',
  paid: 'Paid',
  retirement: 'Retirement',
  resignation: 'Resignation',
  partial: 'Partial',
}

interface StatusBadgeProps {
  status: Status
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`status-badge status-badge--${status}`}>{LABELS[status]}</span>
}
