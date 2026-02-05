import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './AppLayout'
import ProtectedRoute from './ProtectedRoute'
import LoginPage from '../features/auth/LoginPage'
import AdminDashboardPage from '../features/admin/pages/AdminDashboardPage'
import AdminEquipmentPage from '../features/admin/pages/AdminEquipmentPage'
import AdminRentalsPage from '../features/admin/pages/AdminRentalsPage'
import AdminUsersPage from '../features/admin/pages/AdminUsersPage'
import ForemanDashboardPage from '../features/foreman/pages/ForemanDashboardPage'
import ForemanEquipmentPage from '../features/foreman/pages/ForemanEquipmentPage'
import ForemanEquipmentDetailPage from '../features/foreman/pages/ForemanEquipmentDetailPage'
import ForemanRentalsPage from '../features/foreman/pages/ForemanRentalsPage'
import NotFoundPage from './NotFoundPage'
import { getCurrentRole } from '../lib/auth'

function RootRedirect() {
  const role = getCurrentRole()

  if (role === 'admin') {
    return <Navigate replace to="/admin/dashboard" />
  }

  if (role === 'foreman') {
    return <Navigate replace to="/foreman/dashboard" />
  }

  return <Navigate replace to="/login" />
}

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<LoginPage />} path="/login" />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route element={<RootRedirect />} index />

          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route element={<AdminDashboardPage />} path="/admin/dashboard" />
            <Route element={<AdminEquipmentPage />} path="/admin/equipment" />
            <Route element={<AdminRentalsPage />} path="/admin/rentals" />
            <Route element={<AdminUsersPage />} path="/admin/users" />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={['foreman']} />}>
            <Route element={<ForemanDashboardPage />} path="/foreman/dashboard" />
            <Route element={<ForemanEquipmentPage />} path="/foreman/equipment" />
            <Route element={<ForemanEquipmentDetailPage />} path="/foreman/equipment/:id" />
            <Route element={<ForemanRentalsPage />} path="/foreman/rentals" />
          </Route>
        </Route>
      </Route>

      <Route element={<NotFoundPage />} path="*" />
    </Routes>
  )
}
