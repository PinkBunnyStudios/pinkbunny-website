import { useMemo } from 'react'
import { ContributionHeatmap as DsContributionHeatmap } from '@pinkbunny/design-system'
import type { ContributionCell } from '../interfaces/team.interface'
import { TELEMETRY_PANEL } from './profile.styles'
import useTranslations from '~/shared/hooks/useTranslations'

export interface ContributionHeatmapProps {
  contributions: ContributionCell[]
  totalContributionsOverride?: number | null
}

/**
 * Wraps the design-system ContributionHeatmap for a team member's 52-week telemetry.
 */
function ContributionHeatmap({
  contributions,
  totalContributionsOverride,
}: ContributionHeatmapProps) {
  const t = useTranslations().team

  const computedTotal = useMemo(
    () => contributions.reduce((sum, cell) => sum + cell.count, 0),
    [contributions],
  )
  const totalContributions = totalContributionsOverride ?? computedTotal

  return (
    <section aria-label={t.contributionsHeading} className={TELEMETRY_PANEL}>
      <DsContributionHeatmap
        days={contributions}
        title={t.contributionsHeading}
        totalLabel={`${totalContributions.toLocaleString()} ${t.contributionsSuffix}`}
      />
    </section>
  )
}

export default ContributionHeatmap
