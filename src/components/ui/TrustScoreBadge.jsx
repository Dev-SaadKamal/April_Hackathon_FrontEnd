import { getTier, TIER_COLORS } from '../../utils/trustScore'

export default function TrustScoreBadge({ score }) {
  const tier = getTier(score)
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${TIER_COLORS[tier]}`}>
      ⭐ {tier} ({score})
    </span>
  )
}