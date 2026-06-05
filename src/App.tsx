import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LandingPage } from '@/pages/LandingPage'
import { HRLayout } from '@/components/layout/HRLayout'
import { EmployeeLayout } from '@/components/layout/EmployeeLayout'
import { HRDashboardPage } from '@/pages/hr/HRDashboardPage'
import { HREmployeesPage } from '@/pages/hr/HREmployeesPage'
import { HRContributionsPage } from '@/pages/hr/HRContributionsPage'
import { HRInvestmentsPage } from '@/pages/hr/HRInvestmentsPage'
import { HRDisbursementsPage } from '@/pages/hr/HRDisbursementsPage'
import { HRReportsPage } from '@/pages/hr/HRReportsPage'
import { HRContractPage } from '@/pages/hr/HRContractPage'
import { HRSimulatorPage } from '@/pages/hr/HRSimulatorPage'
import { EmployeeDocumentsPage } from '@/pages/employee/EmployeeDocumentsPage'
import { EmployeeHomePage } from '@/pages/employee/EmployeeHomePage'
import { EmployeePortfolioPage } from '@/pages/employee/EmployeePortfolioPage'
import { EmployeeFundDetailPage } from '@/pages/employee/EmployeeFundDetailPage'
import { EmployeeAddPage } from '@/pages/employee/EmployeeAddPage'
import { EmployeeTransactionsPage } from '@/pages/employee/EmployeeTransactionsPage'
import { EmployeeRetirementPage } from '@/pages/employee/EmployeeRetirementPage'
import { EmployeeNotificationsPage } from '@/pages/employee/EmployeeNotificationsPage'
import { EmployeeServicesPage } from '@/pages/employee/EmployeeServicesPage'
import { EmployeeTeleconsultPage } from '@/pages/employee/EmployeeTeleconsultPage'
import { EmployeeEapPage } from '@/pages/employee/EmployeeEapPage'
import { EmployeeHealthCheckPage } from '@/pages/employee/EmployeeHealthCheckPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/hr" element={<HRLayout />}>
          <Route index element={<HRDashboardPage />} />
          <Route path="employees" element={<HREmployeesPage />} />
          <Route path="contributions" element={<HRContributionsPage />} />
          <Route path="investments" element={<HRInvestmentsPage />} />
          <Route path="simulator" element={<HRSimulatorPage />} />
          <Route path="contract" element={<HRContractPage />} />
          <Route path="disbursements" element={<HRDisbursementsPage />} />
          <Route path="reports" element={<HRReportsPage />} />
        </Route>
        <Route path="/employee" element={<EmployeeLayout />}>
          <Route index element={<EmployeeHomePage />} />
          <Route path="portfolio" element={<EmployeePortfolioPage />} />
          <Route path="portfolio/:fundId" element={<EmployeeFundDetailPage />} />
          <Route path="add" element={<EmployeeAddPage />} />
          <Route path="top-up" element={<Navigate to="/employee/add" replace />} />
          <Route path="notifications" element={<EmployeeNotificationsPage />} />
          <Route path="transactions" element={<EmployeeTransactionsPage />} />
          <Route path="retirement" element={<EmployeeRetirementPage />} />
          <Route path="documents" element={<EmployeeDocumentsPage />} />
          <Route path="services" element={<EmployeeServicesPage />} />
          <Route path="services/teleconsult" element={<EmployeeTeleconsultPage />} />
          <Route path="services/eap" element={<EmployeeEapPage />} />
          <Route path="services/health-check" element={<EmployeeHealthCheckPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
