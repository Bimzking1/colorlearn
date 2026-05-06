import { Link, useLocation } from 'react-router-dom'
import { useAuth } from './../context/AuthContext'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <nav className="border-b border-surface-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-tight text-ink-900">
          <span className="text-brand-600">Color</span>Learn
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/'
                ? 'bg-brand-50 text-brand-700'
                : 'text-ink-500 hover:text-ink-700 hover:bg-surface-100'
            }`}
          >
            Quiz
          </Link>

          {user ? (
            <>
              <Link
                to="/admin"
                className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
                  isAdmin
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-ink-500 hover:text-ink-700 hover:bg-surface-100'
                }`}
              >
                Admin
              </Link>
              <button
                onClick={signOut}
                className="text-sm font-medium text-ink-500 hover:text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/admin/login"
              className="text-sm font-medium text-ink-500 hover:text-ink-700 px-3 py-2 rounded-lg hover:bg-surface-100 transition-colors"
            >
              Admin Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}