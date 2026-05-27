import { Navigate, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { DashboardPage } from '@/pages/Dashboard'
import { PlaceholderPage } from '@/pages/PlaceholderPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="students/*" element={<PlaceholderPage title="Students" />} />
        <Route path="teachers/*" element={<PlaceholderPage title="Teachers" />} />
        <Route path="parents" element={<PlaceholderPage title="Parents" />} />
        <Route path="attendance/*" element={<PlaceholderPage title="Attendance" />} />
        <Route path="exams/*" element={<PlaceholderPage title="Exams" />} />
        <Route path="fees/*" element={<PlaceholderPage title="Fees" />} />
        <Route path="accounting" element={<PlaceholderPage title="Accounting" />} />
        <Route path="library" element={<PlaceholderPage title="Library" />} />
        <Route path="transport" element={<PlaceholderPage title="Transport" />} />
        <Route path="hostel" element={<PlaceholderPage title="Hostel" />} />
        <Route path="hr" element={<PlaceholderPage title="HR Management" />} />
        <Route path="payroll" element={<PlaceholderPage title="Payroll" />} />
        <Route path="reports" element={<PlaceholderPage title="Reports" />} />
        <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
