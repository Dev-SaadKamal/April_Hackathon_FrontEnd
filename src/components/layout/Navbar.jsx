import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated } = useAuth()

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
      <Link to="/" className="text-xl font-bold text-[#0F172A]">⚡ Helplytics AI</Link>
      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <Link to="/dashboard" className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors">
            Dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Login</Link>
            <Link to="/signup" className="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition-colors">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  )
}