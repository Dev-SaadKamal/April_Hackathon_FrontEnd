export function getTier(score) {
  if (score >= 121) return 'Legend'
  if (score >= 61) return 'Expert'
  if (score >= 21) return 'Helper'
  return 'Newcomer'
}

export const TIER_COLORS = {
  Newcomer: 'bg-gray-100 text-gray-600',
  Helper: 'bg-blue-100 text-blue-700',
  Expert: 'bg-purple-100 text-purple-700',
  Legend: 'bg-yellow-100 text-yellow-700',
}