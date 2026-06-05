export type DocumentCategory = 'tax' | 'statements' | 'guides' | 'regulatory'

export interface PortalDocument {
  id: string
  title: string
  category: DocumentCategory
  date: string
  size: string
  description?: string
}

export interface ContractInfo {
  planName: string
  fundId: string
  effectiveDate: string
  renewalDate: string
  employerName: string
  employerContributionPct: number
  employeeContributionPct: number
  vestingSchedule: string
  fundManager: string
  custodian: string
  status: 'active' | 'pending-renewal'
}

export interface ContractAmendment {
  id: string
  date: string
  summary: string
  type: 'rate-change' | 'allocation' | 'renewal' | 'amendment'
}

export const CONTRACT: ContractInfo = {
  planName: 'Nile Corporate Pension Fund',
  fundId: 'FRA-PIF-2024-0847',
  effectiveDate: '2024-01-01',
  renewalDate: '2027-01-01',
  employerName: 'Nile Industries S.A.E.',
  employerContributionPct: 5,
  employeeContributionPct: 3,
  vestingSchedule: '100% after 3 years of service',
  fundManager: 'EFG Hermes AM / Azimut AM',
  custodian: 'CIB Custody',
  status: 'active',
}

export const CONTRACT_AMENDMENTS: ContractAmendment[] = [
  { id: 'AMD-003', date: '2025-06-01', summary: 'Added Gold & USD fund options for member top-ups', type: 'allocation' },
  { id: 'AMD-002', date: '2024-09-15', summary: 'Employer contribution increased from 4% to 5%', type: 'rate-change' },
  { id: 'AMD-001', date: '2024-01-01', summary: 'Initial plan establishment and FRA registration', type: 'renewal' },
]

export const EMPLOYEE_DOCUMENTS: PortalDocument[] = [
  { id: 'DOC-TAX-2025', title: '2025 Tax Deduction Certificate', category: 'tax', date: '2026-01-15', size: '245 KB', description: 'Employer & employee contribution deductions' },
  { id: 'DOC-TAX-2024', title: '2024 Tax Deduction Certificate', category: 'tax', date: '2025-01-20', size: '238 KB' },
  { id: 'DOC-STMT-2025', title: 'Annual Member Statement 2025', category: 'statements', date: '2026-02-01', size: '512 KB', description: 'Full year balance, contributions & returns' },
  { id: 'DOC-STMT-Q1', title: 'Q1 2026 Statement', category: 'statements', date: '2026-04-05', size: '186 KB' },
  { id: 'DOC-GUIDE-TOPUP', title: 'Voluntary Top-up Benefits Guide', category: 'guides', date: '2025-11-10', size: '1.2 MB', description: 'Why and how to boost your pension savings' },
  { id: 'DOC-GUIDE-RETIRE', title: 'Retirement Planning Guide', category: 'guides', date: '2025-08-22', size: '890 KB' },
  { id: 'DOC-REG-FRA', title: 'FRA Fund Disclosure (Art. 68)', category: 'regulatory', date: '2026-03-31', size: '420 KB' },
  { id: 'DOC-REG-KIID', title: 'Key Investor Information Document', category: 'regulatory', date: '2026-01-01', size: '356 KB' },
]

export const PENSION_ADVICE = [
  {
    id: 'adv-1',
    icon: '📈',
    title: 'Start topping up early',
    body: 'Even small voluntary contributions compound significantly over 20+ years. Consider EGP 2,000/month from age 35.',
  },
  {
    id: 'adv-2',
    icon: '🛡️',
    title: 'Diversify across funds',
    body: 'Your company allocation balances growth and stability. Top-ups into Gold or USD funds can hedge against EGP depreciation.',
  },
  {
    id: 'adv-3',
    icon: '⏳',
    title: 'Avoid early withdrawals',
    body: 'Partial disbursements before retirement reduce your annuity equivalent. Review the Plan simulator before requesting a withdrawal.',
  },
  {
    id: 'adv-4',
    icon: '📋',
    title: 'Review tax certificates annually',
    body: 'Download your tax deduction certificate from Documents each January for your annual tax filing.',
  },
  {
    id: 'adv-5',
    icon: '💬',
    title: 'Get personalised guidance',
    body: 'Book a tele-consultation via Care for one-on-one retirement planning with a licensed advisor.',
  },
]

export const DOC_CATEGORY_LABELS: Record<DocumentCategory, string> = {
  tax: 'Tax',
  statements: 'Statements',
  guides: 'Guides',
  regulatory: 'Regulatory',
}
