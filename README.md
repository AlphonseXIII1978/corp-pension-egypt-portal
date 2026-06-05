# Corporate Pension Egypt — Portal Prototype

Dual-portal prototype for Egypt's corporate pension market (HR Dashboard + Employee Portal), based on the prior market analysis and Kaf Insurance feature benchmark.

Design tokens match **Project_6** (EB Solutions): navy `#1b365d`, teal `#38b2ac`, coral accents.

## Quick start

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5174

Or:

```bash
chmod +x start-portal.sh
./start-portal.sh
```

## Screens

### Landing
- Portal selector (HR vs Employee)

### HR Dashboard (`/hr`)
- Dashboard — AUM, members, portfolio, contributions chart, disbursements
- Employees — member list, onboarding
- Contributions — payroll processing
- Investments — fund allocation (Money Market, Fixed Income, Equities, Gold, USD)
- Disbursements — approval workflow
- Reports — FRA compliance reports

### Employee Portal (`/employee`) — Mobile First
- Optimized for phone screens (430px shell on desktop)
- Dock-style bottom navigation: Home · Savings · Top-Up · Plan · Care
- **Care & Benefits** (`/employee/services`) — Egypt-market EB services:
  - GP & Specialist **Tele-consultation** (Arabic/English, 24/7)
  - **EAP / Mental Health** counseling & crisis line
  - **Annual Health Screening** at partner clinics (Cairo, Alexandria, Giza)
  - Financial wellness coaching, chronic care, fitness challenges
- Home — pension hero, contribution stats, portfolio & activity
- Savings — portfolio & fund performance
- Top-up — voluntary pension contributions
- History — transaction list (linked from Home)
- Retirement — projection simulator

## Stack

- React 19 + TypeScript + Vite
- React Router 7
- No backend (demo mock data in `src/lib/data.ts`)
