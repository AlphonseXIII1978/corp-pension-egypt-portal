import type { FundId } from './data'

export type ChartPeriod = '3M' | '6M' | '1Y' | '3Y' | '5Y'

export interface HistoryPoint {
  label: string
  value: number
}

const PORTFOLIO_INVESTMENT: Record<ChartPeriod, HistoryPoint[]> = {
  '3M': [
    { label: 'Mar', value: 182100 },
    { label: 'Apr', value: 184600 },
    { label: 'May', value: 186420 },
  ],
  '6M': [
    { label: 'Dec', value: 174200 },
    { label: 'Jan', value: 176800 },
    { label: 'Feb', value: 179500 },
    { label: 'Mar', value: 182100 },
    { label: 'Apr', value: 184600 },
    { label: 'May', value: 186420 },
  ],
  '1Y': [
    { label: 'Jun', value: 142000 },
    { label: 'Aug', value: 153200 },
    { label: 'Oct', value: 162400 },
    { label: 'Dec', value: 174200 },
    { label: 'Feb', value: 179500 },
    { label: 'May', value: 186420 },
  ],
  '3Y': [
    { label: '2023', value: 98000 },
    { label: '2024', value: 132000 },
    { label: '2025', value: 168000 },
    { label: '2026', value: 186420 },
  ],
  '5Y': [
    { label: '2021', value: 62000 },
    { label: '2022', value: 78000 },
    { label: '2023', value: 98000 },
    { label: '2024', value: 132000 },
    { label: '2026', value: 186420 },
  ],
}

const PORTFOLIO_CONTRIBUTIONS: Record<ChartPeriod, HistoryPoint[]> = {
  '3M': [
    { label: 'Mar', value: 168680 },
    { label: 'Apr', value: 172880 },
    { label: 'May', value: 177080 },
  ],
  '6M': [
    { label: 'Dec', value: 156080 },
    { label: 'Jan', value: 160280 },
    { label: 'Feb', value: 164480 },
    { label: 'Mar', value: 168680 },
    { label: 'Apr', value: 172880 },
    { label: 'May', value: 177080 },
  ],
  '1Y': [
    { label: 'Jun', value: 127280 },
    { label: 'Aug', value: 135680 },
    { label: 'Oct', value: 144080 },
    { label: 'Dec', value: 156080 },
    { label: 'Feb', value: 164480 },
    { label: 'May', value: 177080 },
  ],
  '3Y': [
    { label: '2023', value: 72000 },
    { label: '2024', value: 108000 },
    { label: '2025', value: 148000 },
    { label: '2026', value: 177080 },
  ],
  '5Y': [
    { label: '2021', value: 36000 },
    { label: '2022', value: 54000 },
    { label: '2023', value: 72000 },
    { label: '2024', value: 108000 },
    { label: '2026', value: 177080 },
  ],
}

const FUND_INVESTMENT: Record<FundId, Record<ChartPeriod, HistoryPoint[]>> = {
  'money-market': {
    '3M': [{ label: 'Mar', value: 44800 }, { label: 'Apr', value: 45500 }, { label: 'May', value: 46605 }],
    '6M': [{ label: 'Dec', value: 42000 }, { label: 'Feb', value: 44000 }, { label: 'May', value: 46605 }],
    '1Y': [{ label: 'Jun', value: 36000 }, { label: 'Dec', value: 42000 }, { label: 'May', value: 46605 }],
    '3Y': [{ label: '2023', value: 28000 }, { label: '2024', value: 36000 }, { label: '2026', value: 46605 }],
    '5Y': [{ label: '2021', value: 18000 }, { label: '2023', value: 28000 }, { label: '2026', value: 46605 }],
  },
  'fixed-income': {
    '3M': [{ label: 'Mar', value: 53200 }, { label: 'Apr', value: 54100 }, { label: 'May', value: 55926 }],
    '6M': [{ label: 'Dec', value: 50000 }, { label: 'Feb', value: 52000 }, { label: 'May', value: 55926 }],
    '1Y': [{ label: 'Jun', value: 42000 }, { label: 'Dec', value: 50000 }, { label: 'May', value: 55926 }],
    '3Y': [{ label: '2023', value: 32000 }, { label: '2024', value: 42000 }, { label: '2026', value: 55926 }],
    '5Y': [{ label: '2021', value: 20000 }, { label: '2023', value: 32000 }, { label: '2026', value: 55926 }],
  },
  equities: {
    '3M': [{ label: 'Mar', value: 44200 }, { label: 'Apr', value: 45500 }, { label: 'May', value: 46605 }],
    '6M': [{ label: 'Dec', value: 40000 }, { label: 'Feb', value: 43000 }, { label: 'May', value: 46605 }],
    '1Y': [{ label: 'Jun', value: 34000 }, { label: 'Dec', value: 40000 }, { label: 'May', value: 46605 }],
    '3Y': [{ label: '2023', value: 26000 }, { label: '2024', value: 34000 }, { label: '2026', value: 46605 }],
    '5Y': [{ label: '2021', value: 16000 }, { label: '2023', value: 26000 }, { label: '2026', value: 46605 }],
  },
  gold: {
    '3M': [{ label: 'Mar', value: 17200 }, { label: 'Apr', value: 18200 }, { label: 'May', value: 18642 }],
    '6M': [{ label: 'Dec', value: 15000 }, { label: 'Feb', value: 16500 }, { label: 'May', value: 18642 }],
    '1Y': [{ label: 'Jun', value: 12000 }, { label: 'Dec', value: 15000 }, { label: 'May', value: 18642 }],
    '3Y': [{ label: '2023', value: 8000 }, { label: '2024', value: 12000 }, { label: '2026', value: 18642 }],
    '5Y': [{ label: '2021', value: 4000 }, { label: '2023', value: 8000 }, { label: '2026', value: 18642 }],
  },
  usd: {
    '3M': [{ label: 'Mar', value: 17800 }, { label: 'Apr', value: 18200 }, { label: 'May', value: 18642 }],
    '6M': [{ label: 'Dec', value: 16500 }, { label: 'Feb', value: 17500 }, { label: 'May', value: 18642 }],
    '1Y': [{ label: 'Jun', value: 14000 }, { label: 'Dec', value: 16500 }, { label: 'May', value: 18642 }],
    '3Y': [{ label: '2023', value: 10000 }, { label: '2024', value: 14000 }, { label: '2026', value: 18642 }],
    '5Y': [{ label: '2021', value: 6000 }, { label: '2023', value: 10000 }, { label: '2026', value: 18642 }],
  },
}

export const CHART_PERIODS: ChartPeriod[] = ['3M', '6M', '1Y', '3Y', '5Y']

export function getPortfolioInvestmentHistory(period: ChartPeriod): HistoryPoint[] {
  return PORTFOLIO_INVESTMENT[period]
}

export function getPortfolioContributionHistory(period: ChartPeriod): HistoryPoint[] {
  return PORTFOLIO_CONTRIBUTIONS[period]
}

export function getFundInvestmentHistory(fundId: FundId, period: ChartPeriod): HistoryPoint[] {
  return FUND_INVESTMENT[fundId][period]
}

export function getPeriodReturnPct(data: HistoryPoint[]): number {
  if (data.length < 2) return 0
  const first = data[0].value
  const last = data[data.length - 1].value
  return Math.round(((last - first) / first) * 1000) / 10
}

export function getPeriodGainEgp(data: HistoryPoint[]): number {
  if (data.length < 2) return 0
  return data[data.length - 1].value - data[0].value
}

export const ALLOCATION_PRESETS = {
  conservative: { label: 'Conservative', allocations: { 'money-market': 40, 'fixed-income': 40, equities: 10, gold: 5, usd: 5 } },
  balanced: { label: 'Balanced', allocations: { 'money-market': 25, 'fixed-income': 30, equities: 25, gold: 10, usd: 10 } },
  growth: { label: 'Growth', allocations: { 'money-market': 10, 'fixed-income': 15, equities: 45, gold: 15, usd: 15 } },
} as const

export type PresetId = keyof typeof ALLOCATION_PRESETS
