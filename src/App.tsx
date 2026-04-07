import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { LoginForm } from './admin/components/login/LoginForm'
import { SidebarLayout } from './library/components/layout/SidebarLayout'
import { BooksPage } from './library/pages/BooksPage'
import { AuthorsPage } from './library/pages/AuthorsPage'
import { CategoriesPage } from './library/pages/CategoriesPage'
import { LoansPage } from './library/pages/LoansPage'
import { DashboardPage } from './library/pages/DashboardPage'
import { SettingsPage } from './library/pages/SettingsPage'
import { ProtectedRoute } from './system/shared/components/ProtectedRoute'
import { useAuthStore } from './system/shared/store/authStore'

function App() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated())

  return (
    <Router>
      <Routes>
        <Route path="/" element={
           isAuthenticated ? <Navigate to="/library/dashboard" replace /> : <LoginForm />
        } />
        
        {/* Biblioteca Routes */}
        <Route path="/library/*" element={
          <ProtectedRoute>
            <SidebarLayout>
              <Routes>
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="books" element={<BooksPage />} />
                <Route path="authors" element={<AuthorsPage />} />
                <Route path="categories" element={<CategoriesPage />} />
                <Route path="loans" element={<LoansPage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/library/dashboard" replace />} />
              </Routes>
            </SidebarLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  )
}

export default App
