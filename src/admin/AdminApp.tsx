import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminGuard } from './AdminGuard'
import { AdminLayout } from './AdminLayout'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { AdminContentPage } from './pages/AdminContentPage'
import { AdminProductsPage } from './pages/AdminProductsPage'
import { AdminServicesPage } from './pages/AdminServicesPage'
import { AdminBlogPage } from './pages/AdminBlogPage'
import { AdminInquiriesPage } from './pages/AdminInquiriesPage'
import { AdminUsersPage } from './pages/AdminUsersPage'
import { useAdminRole } from './AdminContext'

function SuperadminRoute({ children }: { children: React.ReactNode }) {
  const role = useAdminRole()
  if (role !== 'superadmin') return <Navigate to="/admin" replace />
  return <>{children}</>
}

export function AdminApp() {
  return (
    <AdminGuard>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="content" element={<AdminContentPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="services" element={<AdminServicesPage />} />
          <Route path="blog" element={<AdminBlogPage />} />
          <Route path="inquiries" element={<AdminInquiriesPage />} />
          <Route
            path="users"
            element={
              <SuperadminRoute>
                <AdminUsersPage />
              </SuperadminRoute>
            }
          />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AdminGuard>
  )
}
