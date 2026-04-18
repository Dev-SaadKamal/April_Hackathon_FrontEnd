import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { to: '/explore', icon: '🔍', label: 'Explore' },
  { to: '/create-request', icon: '➕', label: 'Create Request' },
  { to: '/leaderboard', icon: '🏆', label: 'Leaderboard' },
  { to: '/ai-center', icon: '🤖', label: 'AI Center' },
  { to: '/notifications', icon: '🔔', label: 'Notifications' },
  { to: '/admin', icon: '⚙️', label: 'Admin' },
]

export default function Sidebar({ onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="w-64 h-full bg-[#0F172A] text-white flex flex-col">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-bold">⚡ Helplytics AI</h1>
        <p className="text-xs text-gray-400 mt-1">Community Support</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
              ${isActive ? 'bg-indigo-500 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
        {user && (
          <NavLink to={`/profile/${user._id}`} onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
              ${isActive ? 'bg-indigo-500 text-white' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`
            }
          >
            <span>👤</span> Profile
          </NavLink>
        )}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  )
}