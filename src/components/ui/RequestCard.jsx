import { useNavigate } from 'react-router-dom'

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`
  return `${Math.floor(mins / 1440)}d ago`
}

export default function RequestCard({ request }) {
  const navigate = useNavigate()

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

  const statusColors = {
    open: 'bg-emerald-100 text-emerald-700',
    'in-progress': 'bg-blue-100 text-blue-700',
    solved: 'bg-gray-100 text-gray-700',
  }

  return (
    <div
      onClick={() => navigate(`/requests/${request._id}`)}
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 cursor-pointer transition-all"
    >
      {/* Header with badges */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryColors[request.category] || categoryColors.Other}`}>
            {request.category}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${urgencyColors[request.urgency]}`}>
            {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[request.status]}`}>
            {request.status === 'in-progress' ? 'In Progress' : request.status.charAt(0).toUpperCase() + request.status.slice(1)}
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-[#0F172A] text-base mb-2 line-clamp-2">
        {request.title}
      </h3>

      {/* Description preview */}
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {request.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {request.tags?.slice(0, 3).map(tag => (
          <span key={tag} className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
            {tag}
          </span>
        ))}
      </div>

      {/* Footer with user info */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-semibold">
            {request.createdBy?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{request.createdBy?.name}</p>
            <p className="text-xs text-gray-500">{request.createdBy?.location || 'Location not set'}</p>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          {request.helpers?.length || 0} helper{request.helpers?.length !== 1 ? 's' : ''} interested
        </div>
      </div>
    </div>
  )
}