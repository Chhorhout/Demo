import { Routes, Route, Navigate } from 'react-router'

// Components
import ProtectedRoute from './components/ProtectedRoute.jsx'
import App from './App.jsx'

// Pages
import SignInPage from './pages/sign-in.jsx'
import SignUpPage from './pages/sign-up.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/sign-in" element={<SignInPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />
      
      {/* Protected Routes - All main app routes use App component with sidebar */}
      <Route 
        path="/*" 
        element={
          <ProtectedRoute>
            <App />
          </ProtectedRoute>
        } 
      />

      {/* Catch all - redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
