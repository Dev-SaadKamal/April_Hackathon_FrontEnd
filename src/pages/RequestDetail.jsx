import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getRequestById, offerHelp, markSolved } from '../services/requestService'
import BadgeChip, { CATEGORY_COLORS, URGENCY_COLORS } from '../components/ui/BadgeChip'
import TrustScoreBadge from '../components/ui/TrustScoreBadge'
import AppLayout from '../components/layout/AppLayout'

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`
  return `${Math.floor(mins / 1440)}d ago`
}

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

  const statusColors = {
    open: 'bg-emerald-100 text-emerald-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    solved: 'bg-gray-100 text-gray-700',
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <button onClick={() => navigate(-1)} className="text-gray-600 hover:text-gray-900 mb-4 inline-flex items-center gap-2">
          ← Back
        </button>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <BadgeChip label={request.category} color={CATEGORY_COLORS[request.category]} />
            <BadgeChip label={request.urgency.toUpperCase()} color={URGENCY_COLORS[request.urgency]} />
            <BadgeChip label={request.status} color={statusColors[request.status]} />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">{request.title}</h1>
          <p className="text-gray-700 whitespace-pre-wrap mb-6">{request.description}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {request.tags.map(tag => <BadgeChip key={tag} label={`#${tag}`} />)}
          </div>

          {request.aiSummary && (
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🤖</span>
                <h3 className="font-semibold text-gray-900">AI Summary</h3>
              </div>
              <p className="text-gray-700">{request.aiSummary}</p>
            </div>
          )}

          <div className="flex gap-3">
            {canOfferHelp && (
              <button onClick={handleOfferHelp} disabled={actionLoading} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50">
                {actionLoading ? 'Processing...' : '🤝 I Can Help'}
              </button>
            )}
            {canMarkSolved && (
              <button onClick={handleMarkSolved} disabled={actionLoading} className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50">
                {actionLoading ? 'Processing...' : '✅ Mark as Solved'}
              </button>
            )}
            <Link to={`/messages/${request._id}`} className="px-6 py-2 border-2 border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50">
              💬 Open Chat
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Requester</h2>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl font-bold">
              {request.createdBy?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900 text-lg">{request.createdBy?.name}</p>
              <p className="text-sm text-gray-600">{request.createdBy?.location || 'Location not set'}</p>
              <TrustScoreBadge score={request.createdBy?.trustScore || 0} />
            </div>
          </div>
        </div>

        {request.helpers?.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Helpers ({request.helpers.length})</h2>
            <div className="space-y-4">
              {request.helpers.map(helper => (
                <div key={helper._id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
                      {helper.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{helper.name}</p>
                      <TrustScoreBadge score={helper.trustScore || 0} />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {helper.badges?.slice(0, 2).map(badge => (
                      <span key={badge} className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-md text-xs">
                        {badge}
                      </span>
                    ))}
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