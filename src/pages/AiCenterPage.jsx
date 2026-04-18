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

  const urgencyCount = requests.reduce((acc, req) => {
    acc[req.urgency] = (acc[req.urgency] || 0) + 1
    return acc
  }, { high: 0, medium: 0, low: 0 })

  const tagCount = new Map()
  requests.forEach(req => {
    req.tags?.forEach(tag => tagCount.set(tag, (tagCount.get(tag) || 0) + 1))
  })
  const trendingTags = Array.from(tagCount.entries()).sort((a, b) => b[1] - a[1]).slice(0, 12)

  const categoryColors = {
    Programming: 'bg-blue-500',
    Design: 'bg-pink-500',
    Math: 'bg-orange-500',
    Science: 'bg-green-500',
    Language: 'bg-purple-500',
    Other: 'bg-gray-500',
  }

  const total = requests.length

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">🤖 AI Center</h1>
          <p className="text-gray-600 mt-1">See what the platform intelligence is noticing</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
            <p className="text-sm opacity-90 mb-1">TREND PULSE</p>
            <p className="text-2xl font-bold">{Object.entries(categoryCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}</p>
            <p className="text-sm opacity-90 mt-1">Most common support area</p>
          </div>
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-sm p-6 text-white">
            <p className="text-sm opacity-90 mb-1">URGENCY WATCH</p>
            <p className="text-2xl font-bold">{urgencyCount.high}</p>
            <p className="text-sm opacity-90 mt-1">High priority requests</p>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-sm p-6 text-white">
            <p className="text-sm opacity-90 mb-1">MENTOR POOL</p>
            <p className="text-2xl font-bold">24</p>
            <p className="text-sm opacity-90 mt-1">Trusted helpers available</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h2>
          <div className="space-y-3">
            {Object.entries(categoryCount).map(([category, count]) => {
              const percentage = (count / total) * 100
              return (
                <div key={category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{category}</span>
                    <span>{count} requests ({Math.round(percentage)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`${categoryColors[category] || 'bg-indigo-500'} h-2 rounded-full transition-all duration-500`} style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-50 rounded-xl p-4 border border-red-100">
            <p className="text-sm text-red-600 font-medium">⚠️ High Urgency</p>
            <p className="text-2xl font-bold text-red-700">{urgencyCount.high}</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-100">
            <p className="text-sm text-yellow-600 font-medium">⚡ Medium Urgency</p>
            <p className="text-2xl font-bold text-yellow-700">{urgencyCount.medium}</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 border border-green-100">
            <p className="text-sm text-green-600 font-medium">✅ Low Urgency</p>
            <p className="text-2xl font-bold text-green-700">{urgencyCount.low}</p>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">💡</span>
            <h3 className="font-semibold text-indigo-900">AI Insight</h3>
          </div>
          <p className="text-indigo-800">
            {user?.skills?.length > 0
              ? `Based on your skills in ${user.skills.slice(0, 3).join(', ')}, you're well-equipped to help with ${requests.filter(r => user.skills.some(skill => r.category.toLowerCase().includes(skill.toLowerCase()))).length} requests.`
              : 'Complete your profile to get personalized AI insights!'}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Trending Tags</h2>
          <div className="flex flex-wrap gap-2">
            {trendingTags.map(([tag, count]) => (
              <span key={tag} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                #{tag} ({count})
              </span>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}