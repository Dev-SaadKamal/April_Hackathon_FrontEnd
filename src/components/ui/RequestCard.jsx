import { useNavigate } from 'react-router-dom'
import BadgeChip, { CATEGORY_COLORS, URGENCY_COLORS } from './BadgeChip'

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  if (mins < 1440) return `${Math.floor(mins / 60)}h ago`
  return `${Math.floor(mins / 1440)}d ago`
}

export default function RequestCard({ request }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/requests/${request._id}`)}
      className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-200 cursor-pointer transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-[#0F172A] text-sm leading-snug line-clamp-2">
          {request.title}
        </h3>
        <BadgeChip label={request.urgency.toUpperCase()} color={URGENCY_COLORS[request.urgency]} />
      </div>
      <div className="flex flex-wrap gap-2 mb-3">
        <BadgeChip label={request.category} color={CATEGORY_COLORS[request.category]} />
        {request.tags.slice(0, 3).map(tag => <BadgeChip key={tag} label={tag} />)}
      </div>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>👤 {request.createdBy?.name ?? 'Unknown'}</span>
        <span>{timeAgo(request.createdAt)}</span>
      </div>
    </div>
  )
}