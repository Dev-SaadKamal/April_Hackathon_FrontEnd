import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useRequests } from '../hooks/useRequests'
import { useNotifications } from '../hooks/useNotifications'
import StatCard from '../components/ui/StatCard'
import RequestCard from '../components/ui/RequestCard'
import AppLayout from '../components/layout/AppLayout'

export default function Dashboard() {
  const { user } = useAuth()
  const { requests, loading } = useRequests({})
  const { unreadCount } = useNotifications()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  const myRequests = requests.filter(r => r.createdBy?._id === user?._id)
  const helpedCount = user?.helpCount || 0

  const recentRequests = requests.slice(0, 6)

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {greeting}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-600 mt-1">Here's what's happening with your community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon="📝" label="My Requests" value={myRequests.length} />
          <StatCard icon="🤝" label="Helped Others" value={helpedCount} color="bg-green-50 text-green-600" />
          <StatCard icon="⭐" label="Trust Score" value={user?.trustScore || 0} color="bg-yellow-50 text-yellow-600" />
          <StatCard icon="🔔" label="Notifications" value={unreadCount} color="bg-purple-50 text-purple-600" />
        </div>

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🤖</span>
            <h3 className="text-lg font-semibold">AI Insight</h3>
          </div>
          <p className="text-white/90">
            {requests.filter(r => r.category === 'Programming').length} people need help in Programming —
            {user?.skills?.length > 0 ? ' your top skill!' : ' check the explore feed to see where you can help!'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/create-request" className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">➕</div>
            <h3 className="font-semibold text-gray-900">Create Request</h3>
            <p className="text-sm text-gray-600 mt-1">Get help from the community</p>
          </Link>
          <Link to="/explore" className="bg-white rounded-xl shadow-sm p-6 text-center hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">🔍</div>
            <h3 className="font-semibold text-gray-900">Browse Feed</h3>
            <p className="text-sm text-gray-600 mt-1">Help others in need</p>
          </Link>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Recent Requests</h2>
            <Link to="/explore" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
              View all →
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : recentRequests.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <p className="text-gray-500">No requests yet. Be the first to create one!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentRequests.map(request => (
                <RequestCard key={request._id} request={request} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}