import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

export function IconHome({ className, ...props }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" strokeLinejoin="round" />
    </svg>
  )
}

export function IconPortfolio({ className, ...props }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M4 19V5M4 19h16M8 17V9M12 17V7M16 17v-4" strokeLinecap="round" />
    </svg>
  )
}

export function IconTopUp({ className, ...props }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" strokeLinecap="round" />
    </svg>
  )
}

export function IconCare({ className, ...props }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" strokeLinejoin="round" />
      <path d="M12 8v4M10 10h4" strokeLinecap="round" />
    </svg>
  )
}

export function IconHistory({ className, ...props }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <path d="M4 6h16M4 12h16M4 18h10" strokeLinecap="round" />
    </svg>
  )
}

export function IconPlan({ className, ...props }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" strokeLinecap="round" />
    </svg>
  )
}

export const EMPLOYEE_NAV_ROUTES = [
  { id: 'home', to: '/employee', end: true, Icon: IconHome, label: 'Home' },
  { id: 'savings', to: '/employee/portfolio', end: false, Icon: IconPortfolio, label: 'Savings' },
  { id: 'topup', to: '/employee/top-up', end: false, Icon: IconTopUp, label: 'Top-Up' },
  { id: 'plan', to: '/employee/retirement', end: false, Icon: IconPlan, label: 'Plan' },
  { id: 'care', to: '/employee/services', end: false, Icon: IconCare, label: 'Care' },
] as const
