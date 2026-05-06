import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import QuizPage from './pages/QuizPage'
import ResultPage from './pages/ResultPage'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="border-t border-surface-200 dark:border-surface-300 py-6 text-center transition-colors">
        <p className="font-medium text-sm text-ink-700 dark:text-brand-400">
          ColorLearn — Helping everyone see colors differently
        </p>
        <p className="mt-1 text-sm font-bold text-brand-600 dark:text-brand-500">
          © 2026 Paul Bimo. All rights reserved.
        </p>
      </footer>
    </div>
  )
}