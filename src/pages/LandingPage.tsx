import { Link } from 'react-router-dom'

function PensionLogo() {
  return (
    <svg width="34" height="32" viewBox="0 0 40 36" fill="none" aria-hidden="true">
      <circle cx="20" cy="18" r="14" stroke="white" strokeWidth="1.8" />
      <path d="M12 24c2-6 5-9 8-9s6 3 8 9" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 8v4M20 26v2" stroke="#38b2ac" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function LandingPage() {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-brand">
          <PensionLogo />
          <div>
            <span className="brand-name">Pension Egypt</span>
            <span className="brand-tag">Corporate Retirement Platform</span>
          </div>
        </div>
      </header>

      <main className="landing-main">
        <section className="landing-hero">
          <span className="page-badge">Prototype · FRA Compliant</span>
          <h1>Secure retirement for your workforce</h1>
          <p>
            Dual-portal solution for employers and employees — inspired by Egypt&apos;s leading
            digital pension platforms. Manage contributions, investments, and disbursements in one place.
          </p>
        </section>

        <div className="landing-cards">
          <Link to="/hr" className="landing-card landing-card--hr">
            <span className="landing-card-icon" aria-hidden="true">🏢</span>
            <h2>HR Dashboard</h2>
            <p>
              Portfolio overview, employee onboarding, contribution management, investment control,
              and fund disbursements.
            </p>
            <span className="landing-card-cta">Enter HR Portal →</span>
          </Link>

          <Link to="/employee" className="landing-card landing-card--employee">
            <span className="landing-card-icon" aria-hidden="true">📱</span>
            <h2>Employee Portal</h2>
            <p>
              Mobile-first app experience — track savings, vested amounts, returns, top-ups,
              and retirement planning on the go.
            </p>
            <span className="landing-card-cta">Enter Employee Portal →</span>
          </Link>
        </div>

        <p className="landing-note">
          Demo data · Design tokens aligned with EB Solutions (Project_6)
        </p>
      </main>
    </div>
  )
}
