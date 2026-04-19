import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getLeaderboard } from '../services/userService'
import AppLayout from '../components/layout/AppLayout'

export default function LeaderboardPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      const data = await getLeaderboard()
      setUsers(data.data)
    } catch (error) {
      console.error('Failed to fetch leaderboard', error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (index) => {
    if (index === 0) return '🥇'
    if (index === 1) return '🥈'
    if (index === 2) return '🥉'
    return `#${index + 1}`
  }

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">LEADERBOARD</h1>
          <p className="text-gray-600 mt-1">Recognize the people who keep the community moving.</p>
          <p className="text-sm text-gray-500 mt-1">Trust score, contribution count, and badges create visible momentum for reliable helpers.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-900">TOP HELPERS</h2>
            <p className="text-sm text-gray-500">Rankings</p>
          </div>

          <div className="divide-y divide-gray-100">
            {users.map((leader, index) => {
              const isCurrentUser = leader._id === user?._id
              return (
                <div key={leader._id} className={`p-6 ${isCurrentUser ? 'bg-indigo-50' : ''}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 text-center">
                      <span className="text-2xl">{getRankIcon(index)}</span>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg font-bold">
                      {leader.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{leader.name}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {leader.skills?.slice(0, 3).map(skill => (
                          <span key={skill} className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-green-600">{leader.trustScore || 0}%</p>
                      <p className="text-xs text-gray-500">{leader.helpCount || 0} contributions</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Badge System Section */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100">
          <h3 className="font-semibold text-gray-900 mb-2">🏆 BADGE SYSTEM</h3>
          <p className="text-sm text-gray-600">Trust and achievement</p>
          <div className="flex gap-4 mt-4">
            <div className="flex-1 text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">🏅</div>
              <p className="text-xs font-medium">Code Rescuer</p>
            </div>
            <div className="flex-1 text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">🐛</div>
              <p className="text-xs font-medium">Bug Hunter</p>
            </div>
            <div className="flex-1 text-center p-3 bg-white rounded-lg">
              <div className="text-2xl mb-1">💬</div>
              <p className="text-xs font-medium">Community Voice</p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}