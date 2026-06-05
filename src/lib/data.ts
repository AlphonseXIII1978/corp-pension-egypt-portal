export type FundId = 'money-market' | 'fixed-income' | 'equities' | 'gold' | 'usd'

export interface Fund {
  id: FundId
  name: string
  returnPct: number
  allocationPct: number
  color: string
}

export interface Employee {
  id: string
  name: string
  department: string
  grade: string
  joinDate: string
  status: 'active' | 'pending' | 'terminated'
  balanceEgp: number
  vestedPct: number
  employerPct: number
  employeePct: number
}

export interface Transaction {
  id: string
  date: string
  type: 'contribution' | 'top-up' | 'return' | 'disbursement'
  label: string
  amountEgp: number
  fund?: string
}

export interface DisbursementRequest {
  id: string
  employee: string
  type: 'retirement' | 'resignation' | 'partial'
  amountEgp: number
  status: 'pending' | 'approved' | 'paid'
  requestedAt: string
}

export const COMPANY = {
  name: 'Nile Industries S.A.E.',
  planName: 'Nile Corporate Pension Fund',
  fundId: 'FRA-PIF-2024-0847',
  members: 248,
  aumEgp: 12_450_000,
  ytdReturnPct: 28.4,
  participationRate: 94,
}

export const DEMO_EMPLOYEE = {
  id: 'EMP-1042',
  firstName: 'Ahmed',
  lastName: 'Hassan',
  department: 'Engineering',
  grade: 'Senior Specialist',
  joinDate: '2019-03-15',
  balanceEgp: 186_420,
  vestedEgp: 142_680,
  employerContributionEgp: 98_200,
  employeeContributionEgp: 88_220,
  ytdReturnPct: 31.2,
  employerPct: 5,
  employeePct: 3,
  retirementAge: 60,
  currentAge: 38,
}

export const FUNDS: Fund[] = [
  { id: 'money-market', name: 'Money Market', returnPct: 24, allocationPct: 25, color: '#38b2ac' },
  { id: 'fixed-income', name: 'Fixed Income', returnPct: 30, allocationPct: 30, color: '#2c5282' },
  { id: 'equities', name: 'Equities', returnPct: 31, allocationPct: 25, color: '#1b365d' },
  { id: 'gold', name: 'Gold Fund', returnPct: 37, allocationPct: 10, color: '#c05621' },
  { id: 'usd', name: 'USD Fund', returnPct: 22, allocationPct: 10, color: '#276749' },
]

export interface FundReturnDetail {
  fundId: FundId
  return1m: number
  return3m: number
  returnYtd: number
  returnSinceInception: number
}

export const FUND_RETURN_DETAILS: FundReturnDetail[] = [
  { fundId: 'money-market', return1m: 2.1, return3m: 6.2, returnYtd: 24, returnSinceInception: 89 },
  { fundId: 'fixed-income', return1m: 2.8, return3m: 7.5, returnYtd: 30, returnSinceInception: 112 },
  { fundId: 'equities', return1m: 3.2, return3m: 8.1, returnYtd: 31, returnSinceInception: 145 },
  { fundId: 'gold', return1m: 4.5, return3m: 11.2, returnYtd: 37, returnSinceInception: 168 },
  { fundId: 'usd', return1m: 1.8, return3m: 5.4, returnYtd: 22, returnSinceInception: 76 },
]

export const BALANCE_HISTORY = [
  { month: 'Jun', balance: 142000 },
  { month: 'Jul', balance: 148500 },
  { month: 'Aug', balance: 153200 },
  { month: 'Sep', balance: 158800 },
  { month: 'Oct', balance: 162400 },
  { month: 'Nov', balance: 168900 },
  { month: 'Dec', balance: 174200 },
  { month: 'Jan', balance: 176800 },
  { month: 'Feb', balance: 179500 },
  { month: 'Mar', balance: 182100 },
  { month: 'Apr', balance: 184600 },
  { month: 'May', balance: 186420 },
]

export function getBlendedReturn(): number {
  const total = FUNDS.reduce((sum, f) => sum + f.allocationPct * f.returnPct, 0)
  return Math.round((total / 100) * 10) / 10
}

export const HR_KPIS = [
  { id: 'aum', icon: '💰', value: 'EGP 12.45M', label: 'Total AUM', sub: '+18% vs last year', accent: 'navy' as const },
  { id: 'members', icon: '👥', value: '248', label: 'Active Members', sub: '94% participation', accent: 'teal' as const },
  { id: 'return', icon: '📈', value: '28.4%', label: 'YTD Return', sub: 'Blended portfolio', accent: 'green' as const },
  { id: 'pending', icon: '⏳', value: '3', label: 'Pending Disbursements', sub: 'EGP 420K total', accent: 'coral' as const },
]

export const EMPLOYEES: Employee[] = [
  { id: 'EMP-1042', name: 'Ahmed Hassan', department: 'Engineering', grade: 'Senior Specialist', joinDate: '2019-03-15', status: 'active', balanceEgp: 186420, vestedPct: 100, employerPct: 5, employeePct: 3 },
  { id: 'EMP-1088', name: 'Fatima El-Sayed', department: 'Finance', grade: 'Manager', joinDate: '2017-08-01', status: 'active', balanceEgp: 312800, vestedPct: 100, employerPct: 7, employeePct: 4 },
  { id: 'EMP-1156', name: 'Omar Khalil', department: 'Sales', grade: 'Associate', joinDate: '2024-01-10', status: 'pending', balanceEgp: 0, vestedPct: 0, employerPct: 5, employeePct: 3 },
  { id: 'EMP-0921', name: 'Nour Ibrahim', department: 'HR', grade: 'Director', joinDate: '2015-06-20', status: 'active', balanceEgp: 445600, vestedPct: 100, employerPct: 8, employeePct: 5 },
  { id: 'EMP-1203', name: 'Youssef Mahmoud', department: 'Operations', grade: 'Specialist', joinDate: '2022-11-05', status: 'active', balanceEgp: 78400, vestedPct: 60, employerPct: 5, employeePct: 3 },
]

export const TRANSACTIONS: Transaction[] = [
  { id: 'TX-001', date: '2026-05-01', type: 'contribution', label: 'Monthly contribution', amountEgp: 4200, fund: 'Blended' },
  { id: 'TX-002', date: '2026-04-15', type: 'top-up', label: 'Voluntary top-up', amountEgp: 5000, fund: 'Gold Fund' },
  { id: 'TX-003', date: '2026-04-01', type: 'contribution', label: 'Monthly contribution', amountEgp: 4200, fund: 'Blended' },
  { id: 'TX-004', date: '2026-03-31', type: 'return', label: 'Q1 investment return', amountEgp: 8420, fund: 'Portfolio' },
  { id: 'TX-005', date: '2026-03-01', type: 'contribution', label: 'Monthly contribution', amountEgp: 4200, fund: 'Blended' },
  { id: 'TX-006', date: '2026-02-01', type: 'contribution', label: 'Monthly contribution', amountEgp: 4200, fund: 'Blended' },
]

export const DISBURSEMENTS: DisbursementRequest[] = [
  { id: 'DIS-301', employee: 'Karim Abdel', type: 'retirement', amountEgp: 285000, status: 'pending', requestedAt: '2026-05-28' },
  { id: 'DIS-298', employee: 'Layla Mostafa', type: 'resignation', amountEgp: 92000, status: 'approved', requestedAt: '2026-05-20' },
  { id: 'DIS-295', employee: 'Hassan Farouk', type: 'partial', amountEgp: 43000, status: 'paid', requestedAt: '2026-05-10' },
]

export const MONTHLY_CONTRIBUTIONS = [
  { month: 'Jan', employer: 420000, employee: 248000 },
  { month: 'Feb', employer: 425000, employee: 251000 },
  { month: 'Mar', employer: 430000, employee: 255000 },
  { month: 'Apr', employer: 435000, employee: 258000 },
  { month: 'May', employer: 440000, employee: 262000 },
]

export function formatEgp(amount: number, compact = false): string {
  if (compact && amount >= 1_000_000) {
    return `EGP ${(amount / 1_000_000).toFixed(2)}M`
  }
  if (compact && amount >= 1_000) {
    return `EGP ${(amount / 1_000).toFixed(0)}K`
  }
  return new Intl.NumberFormat('en-EG', {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatPct(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`
}
