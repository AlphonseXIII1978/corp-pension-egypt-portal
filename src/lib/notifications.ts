export type NotificationType = 'action' | 'info'

export interface AppNotification {
  id: string
  type: NotificationType
  title: string
  body: string
  dueDate?: string
  link: string
  read: boolean
  priority: 'high' | 'normal'
}

export const EMPLOYEE_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'N-001',
    type: 'action',
    title: 'Review your 2025 annual statement',
    body: 'Your annual member statement is ready to download.',
    dueDate: '2026-06-15',
    link: '/employee/documents',
    read: false,
    priority: 'high',
  },
  {
    id: 'N-002',
    type: 'action',
    title: 'Consider adding to your Gold fund',
    body: 'Voluntary contributions can hedge against EGP depreciation.',
    link: '/employee/add?fund=gold',
    read: false,
    priority: 'normal',
  },
  {
    id: 'N-003',
    type: 'info',
    title: '100% vesting achieved',
    body: 'Your employer share is fully vested as of March 2026.',
    link: '/employee/retirement',
    read: false,
    priority: 'normal',
  },
  {
    id: 'N-004',
    type: 'action',
    title: 'Download tax certificate',
    body: '2025 tax deduction certificate available for filing.',
    dueDate: '2026-07-01',
    link: '/employee/documents',
    read: true,
    priority: 'high',
  },
  {
    id: 'N-005',
    type: 'info',
    title: 'Q1 returns credited',
    body: 'EGP 8,420 investment return added to your portfolio.',
    link: '/employee/transactions',
    read: true,
    priority: 'normal',
  },
]

export const HR_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'HN-001',
    type: 'action',
    title: '3 disbursements pending review',
    body: 'Retirement and resignation requests awaiting approval.',
    link: '/hr/disbursements',
    read: false,
    priority: 'high',
  },
  {
    id: 'HN-002',
    type: 'action',
    title: 'FRA quarterly report due',
    body: 'Q2 investment report draft due 15 July 2026.',
    dueDate: '2026-07-15',
    link: '/hr/reports',
    read: false,
    priority: 'high',
  },
  {
    id: 'HN-003',
    type: 'info',
    title: 'Contract renewal in 7 months',
    body: 'Plan renewal scheduled for January 2027.',
    link: '/hr/contract',
    read: true,
    priority: 'normal',
  },
]

export function getUnreadCount(notifications: AppNotification[]): number {
  return notifications.filter((n) => !n.read).length
}

export function getActionItems(notifications: AppNotification[]): AppNotification[] {
  return notifications.filter((n) => n.type === 'action' && !n.read)
}
