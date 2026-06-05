interface EmployeePageTitleProps {
  title: string
  subtitle?: string
}

export function EmployeePageTitle({ title, subtitle }: EmployeePageTitleProps) {
  return (
    <header className="emp-page-title">
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  )
}
