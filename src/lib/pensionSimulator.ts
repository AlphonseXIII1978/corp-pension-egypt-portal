import { FUNDS } from './data'

export interface SimulatorInput {
  currentBalance: number
  currentAge: number
  retirementAge: number
  monthlyContribution: number
  monthlyTopUp: number
  annualReturnPct: number
  employerContributionPct?: number
  employeeContributionPct?: number
  avgMonthlySalary?: number
}

export interface YearlyProjection {
  year: number
  age: number
  balance: number
  contributions: number
  returns: number
}

export interface SimulatorResult {
  projectedBalance: number
  monthlyAnnuity: number
  yearsLeft: number
  yearlyProjection: YearlyProjection[]
  taxBenefitAnnual: number
  taxBenefitLifetime: number
}

const ANNUITY_RATE = 0.048
const EMPLOYER_TAX_RATE = 0.225

export function getBlendedReturnPct(): number {
  const total = FUNDS.reduce((sum, f) => sum + f.allocationPct * f.returnPct, 0)
  return Math.round((total / 100) * 10) / 10
}

export function projectPension(input: SimulatorInput): SimulatorResult {
  const yearsLeft = Math.max(input.retirementAge - input.currentAge, 1)
  const monthlyRate = input.annualReturnPct / 100 / 12
  const monthlyInflow = input.monthlyContribution + input.monthlyTopUp

  let balance = input.currentBalance
  const yearlyProjection: YearlyProjection[] = []
  const startYear = new Date().getFullYear()

  for (let y = 0; y <= yearsLeft; y++) {
    const age = input.currentAge + y
    let yearContrib = 0
    let yearReturns = 0

    if (y > 0) {
      for (let m = 0; m < 12; m++) {
        const monthReturn = balance * monthlyRate
        balance += monthReturn + monthlyInflow
        yearContrib += monthlyInflow
        yearReturns += monthReturn
      }
    }

    yearlyProjection.push({
      year: startYear + y,
      age,
      balance: Math.round(balance),
      contributions: Math.round(yearContrib),
      returns: Math.round(yearReturns),
    })
  }

  const projectedBalance = Math.round(balance)
  const monthlyAnnuity = Math.round((projectedBalance * ANNUITY_RATE) / 12)

  const salary = input.avgMonthlySalary ?? 35000
  const employerPct = input.employerContributionPct ?? 5
  const annualEmployerContrib = salary * 12 * (employerPct / 100)
  const taxBenefitAnnual = Math.round(annualEmployerContrib * EMPLOYER_TAX_RATE)
  const taxBenefitLifetime = Math.round(taxBenefitAnnual * yearsLeft)

  return {
    projectedBalance,
    monthlyAnnuity,
    yearsLeft,
    yearlyProjection,
    taxBenefitAnnual,
    taxBenefitLifetime,
  }
}

export function annuityFromBalance(balance: number): number {
  return Math.round((balance * ANNUITY_RATE) / 12)
}

export function annuityEquivalent(
  currentBalance: number,
  currentAge: number,
  retirementAge: number,
  monthlyContribution: number,
  monthlyTopUp = 0,
  annualReturnPct = getBlendedReturnPct(),
): { monthlyAtRetirement: number; projectedBalance: number } {
  const result = projectPension({
    currentBalance,
    currentAge,
    retirementAge,
    monthlyContribution,
    monthlyTopUp,
    annualReturnPct,
  })
  return {
    monthlyAtRetirement: result.monthlyAnnuity,
    projectedBalance: result.projectedBalance,
  }
}
