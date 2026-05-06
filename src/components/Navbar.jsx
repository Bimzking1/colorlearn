import { Link, useLocation } from 'react-router-dom'
import { useAuth } from './../context/AuthContext'
import DarkModeToggle from './DarkModeToggle'
import Logo from "./../images/logo.webp";

export default function Navbar() {
  const { user, signOut } = useAuth()
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <nav className="border-b border-surface-200 bg-surface-50/80 dark:bg-surface-100/80 backdrop-blur-sm sticky top-0 z-50 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-0 text-xl font-bold tracking-tight text-ink-900 dark:text-ink-50 transition-colors"
        >
          <img
            src={Logo}
            alt="ColorLearn logo"
            className="h-6 w-6 object-contain"
          />
          <span>
            <span className="text-brand-600">Color</span>Learn
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          <Link
            to="/"
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
              location.pathname === '/'
                ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400'
                : 'text-ink-500 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-50 hover:bg-surface-100 dark:hover:bg-surface-200'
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
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400'
                    : 'text-ink-500 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-50 hover:bg-surface-100 dark:hover:bg-surface-200'
                }`}
              >
                Admin
              </Link>
              <button
                onClick={signOut}
                className="text-sm font-medium text-ink-500 dark:text-ink-300 hover:text-red-600 dark:hover:text-red-400 px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/admin/login"
              className="text-sm font-medium text-ink-500 dark:text-ink-300 hover:text-ink-900 dark:hover:text-ink-50 px-3 py-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-200 transition-colors"
            >
              Admin Login
            </Link>
          )}

          {/* Dark Mode Toggle */}
          <div className="ml-1 pl-1 border-l border-surface-200 dark:border-surface-300">
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </nav>
  )
}