import { Navigate } from 'react-router-dom'
import { useAuth } from './../context/AuthContext'

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  // Show spinner while checking session
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin" />
      </div>
    )
  }

  // Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  // Logged in but wrong email → redirect home
  if (ADMIN_EMAIL && user.email !== ADMIN_EMAIL) {
    return <Navigate to="/" replace />
  }

  return children
}