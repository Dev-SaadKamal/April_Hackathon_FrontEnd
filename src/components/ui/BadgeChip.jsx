export const CATEGORY_COLORS = {
  Programming: 'bg-blue-100 text-blue-700',
  Design: 'bg-pink-100 text-pink-700',
  Math: 'bg-orange-100 text-orange-700',
  Science: 'bg-green-100 text-green-700',
  Language: 'bg-purple-100 text-purple-700',
  Other: 'bg-gray-100 text-gray-700',
}

export const URGENCY_COLORS = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
}

export default function BadgeChip({ label, color = 'bg-gray-100 text-gray-600' }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {label}
    </span>
  )
}