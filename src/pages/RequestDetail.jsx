import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRequestById, offerHelp, markSolved } from '../services/requestService'
import AppLayout from '../components/layout/AppLayout'

export default function RequestDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    fetchRequest()
  }, [id])

  const fetchRequest = async () => {
    try {
      const data = await getRequestById(id)
      setRequest(data.data)
    } catch (error) {
      console.error('Failed to fetch request', error)
    } finally {
      setLoading(false)
    }
  }

  const handleOfferHelp = async () => {
    setActionLoading(true)
    try {
      const updated = await offerHelp(id)
      setRequest(updated.data)
    } catch (error) {
      console.error('Failed to offer help', error)
    } finally {
      setActionLoading(false)
    }
  }

  const handleMarkSolved = async () => {
    setActionLoading(true)
    try {
      const updated = await markSolved(id)
      setRequest(updated.data)
    } catch (error) {
      console.error('Failed to mark solved', error)
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) return <AppLayout><div className="text-center py-12">Loading...</div></AppLayout>
  if (!request) return <AppLayout><div>Request not found</div></AppLayout>

  const isCreator = user?._id === request.createdBy?._id
  const alreadyHelping = request.helpers?.some(h => h._id === user?._id)
  const canOfferHelp = !isCreator && !alreadyHelping && request.status !== 'solved'
  const canMarkSolved = isCreator && request.status !== 'solved'

  const urgencyColors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  }

  const categoryColors = {
    Programming: 'bg-blue-100 text-blue-700',
    Design: 'bg-pink-100 text-pink-700',
    Math: 'bg-orange-100 text-orange-700',
    Science: 'bg-green-100 text-green-700',
    Language: 'bg-purple-100 text-purple-700',
    Career: 'bg-indigo-100 text-indigo-700',
    'Web Development': 'bg-blue-100 text-blue-700',
    Other: 'bg-gray-100 text-gray-700',
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back button */}
        <button onClick={() => navigate(-1)} className="text-gray-600 hover:text-gray-900 mb-4 inline-flex items-center gap-2">
          ← Back
        </button>

        {/* Main Request Card */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[request.category]}`}>
              {request.category}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${urgencyColors[request.urgency]}`}>
              {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
            </span>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${request.status === 'solved' ? 'bg-gray-100 text-gray-700' :
                request.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                  'bg-emerald-100 text-emerald-700'
              }`}>
              {request.status === 'in-progress' ? 'In Progress' : request.status.charAt(0).toUpperCase() + request.status.slice(1)}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-4">{request.title}</h1>
          <p className="text-gray-700 whitespace-pre-wrap mb-6">{request.description}</p>

          {/* AI Summary Box */}
          {request.aiSummary && (
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">🤖</span>
                <h3 className="font-semibold text-gray-900">AI SUMMARY</h3>
              </div>
              <p className="text-gray-700 text-sm">{request.aiSummary}</p>
              <div className="flex gap-3 mt-3">
                {request.tags?.slice(0, 3).map(tag => (
                  <span key={tag} className="text-xs text-indigo-600 bg-indigo-100 px-2 py-1 rounded-md">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {canOfferHelp && (
              <button onClick={handleOfferHelp} disabled={actionLoading} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                🤝 I Can Help
              </button>
            )}
            {canMarkSolved && (
              <button onClick={handleMarkSolved} disabled={actionLoading} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                ✅ Mark as Solved
              </button>
            )}
            <Link to={`/messages/${request._id}`} className="px-6 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50">
              💬 Open Chat
            </Link>
          </div>
        </div>

        {/* Requester Section */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">REQUESTER</h2>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-lg font-bold">
              {request.createdBy?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{request.createdBy?.name}</p>
              <p className="text-sm text-gray-500">{request.createdBy?.location || 'Location not set'}</p>
              <div className="flex gap-3 mt-1 text-xs text-gray-500">
                <span>⭐ {request.createdBy?.trustScore || 0}% Trust</span>
                <span>🤝 Helped {request.createdBy?.helpCount || 0} times</span>
              </div>
            </div>
          </div>
        </div>

        {/* Helpers Section */}
        {request.helpers?.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">HELPERS</h2>
            <p className="text-sm text-gray-500 mb-4">People ready to support</p>
            <div className="space-y-4">
              {request.helpers.map(helper => (
                <div key={helper._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-600">
                      {helper.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{helper.name}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {helper.skills?.slice(0, 3).map(skill => (
                          <span key={skill} className="text-xs text-gray-600 bg-white px-2 py-0.5 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-green-600">Trust {helper.trustScore || 0}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}