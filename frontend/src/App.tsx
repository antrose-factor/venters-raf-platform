import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { Dashboard } from './pages/Dashboard'
import { CasesList } from './pages/CasesList'
import { CaseDetail } from './pages/CaseDetail'
import { ClientsList } from './pages/ClientsList'
import { PrescriptionAlerts } from './pages/PrescriptionAlerts'
import { DirectorView } from './pages/DirectorView'
import { AppProvider } from './context/AppContext'
import { ToastProvider } from './context/ToastContext'
import { TimeTrackingProvider } from './context/TimeTrackingContext'
import './index.css'

function App() {
  return (
    <AppProvider>
      <TimeTrackingProvider>
        <ToastProvider>
          <BrowserRouter>
            <DashboardLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/cases" element={<CasesList />} />
              <Route path="/cases/:id" element={<CaseDetail />} />
              <Route path="/clients" element={<ClientsList />} />
              <Route path="/prescription-alerts" element={<PrescriptionAlerts />} />
              <Route path="/director" element={<DirectorView />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </DashboardLayout>
        </BrowserRouter>
      </ToastProvider>
      </TimeTrackingProvider>
    </AppProvider>
  )
}

export default App
