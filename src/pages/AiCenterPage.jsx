import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getRequests } from '../services/requestService'
import AppLayout from '../components/layout/AppLayout'

export default function AiCenterPage() {
  const { user } = useAuth()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRequests()
  }, [])

  const fetchRequests = async () => {
    try {
      const data = await getRequests({})
      setRequests(data.data)
    } catch (error) {
      console.error('Failed to fetch requests', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>

  const categoryCount = requests.reduce((acc, req) => {
    acc[req.category] = (acc[req.category] || 0) + 1
    return acc
  }, {})

  const topCategory = Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'
  const highUrgencyCount = requests.filter(r => r.urgency === 'high').length

  const urgentRequests = requests.filter(r => r.urgency === 'high' && r.status === 'open').slice(0, 3)

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI CENTER</h1>
          <p className="text-gray-600 mt-1">See what the platform intelligence is noticing.</p>
          <p className="text-sm text-gray-500 mt-1">AI-like insights summarize demand trends, helper readiness, urgency signals, and request recommendations.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-indigo-600 text-2xl mb-2">📊</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">TREND PULSE</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{topCategory}</p>
            <p className="text-sm text-gray-500 mt-1">Most common support area based on active community requests.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-red-600 text-2xl mb-2">⚠️</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">URGENCY WATCH</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">{highUrgencyCount}</p>
            <p className="text-sm text-gray-500 mt-1">Requests currently flagged high priority by the urgency detector.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="text-green-600 text-2xl mb-2">👥</div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">MENTOR POOL</h3>
            <p className="text-2xl font-bold text-gray-900 mt-2">24</p>
            <p className="text-sm text-gray-500 mt-1">Trusted helpers with strong response history and contribution signals.</p>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">AI RECOMMENDATIONS</h2>
          <p className="text-sm text-gray-500 mb-4">Requests needing attention</p>

          <div className="space-y-4">
            {urgentRequests.map(request => (
              <div key={request._id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded">
                    {request.urgency.toUpperCase()} URGENCY
                  </span>
                  <span className="text-xs text-gray-500">{request.category}</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{request.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{request.aiSummary || request.description.substring(0, 100)}...</p>
                <div className="flex gap-2">
                  {request.tags?.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">#{tag}</span>
                  ))}
                </div>
              </div>
            ))}

            {urgentRequests.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No urgent requests at the moment! 🎉
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}