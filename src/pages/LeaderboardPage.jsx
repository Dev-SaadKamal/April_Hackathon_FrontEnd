import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getLeaderboard } from '../services/userService'
import TrustScoreBadge from '../components/ui/TrustScoreBadge'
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
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">🏆 Top Helpers</h1>
          <p className="text-gray-600 mt-1">Recognizing the people who keep the community moving</p>
        </div>

        <div className="space-y-3">
          {users.map((leader, index) => {
            const isCurrentUser = leader._id === user?._id
            return (
              <div
                key={leader._id}
                className={`bg-white rounded-xl p-5 shadow-sm border ${isCurrentUser ? 'border-indigo-300 bg-indigo-50' : 'border-gray-100'}`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 text-center font-bold text-lg">{getRankIcon(index)}</div>
                  <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg font-bold">
                    {leader.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{leader.name}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {leader.skills?.slice(0, 3).map(skill => (
                        <span key={skill} className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Helped {leader.helpCount || 0} times</p>
                    <TrustScoreBadge score={leader.trustScore || 0} />
                  </div>
                </div>
              </div>
            )
          })}
          {users.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <p className="text-gray-500">No users found</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}