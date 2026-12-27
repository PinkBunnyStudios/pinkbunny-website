import { useMemo } from 'react'
import { ContributionHeatmap as DsContributionHeatmap } from '@pinkbunny/design-system'
import type { ContributionCell } from '../interfaces/team.interface'
import { TELEMETRY_PANEL } from './profile.styles'
import useTranslations from '~/shared/hooks/useTranslations'

// El año completo cabe en la tarjeta; sin esto se ocultan los últimos meses.
const FIT_YEAR =
  'md:[&_.grid-flow-col]:auto-cols-fr md:[&_.grid-flow-col]:gap-[2px]! md:[&_.grid-flow-col>button]:aspect-square md:[&_.grid-flow-col>button]:h-auto! md:[&_.grid-flow-col>button]:w-full!'

// Escala para tema claro: de gris (sin actividad) a rosa intenso.
const LIGHT_LEVELS =
  "light:[&_[style*='30,_30,_42']]:bg-[#e8e4e6]! light:[&_[style*='74,_21,_51']]:bg-[#f8bbd4]! light:[&_[style*='143,_36,_97']]:bg-[#ec6ea6]! light:[&_[style*='176,_0,_94']]:bg-[#cf2a6b]! light:[&_[style*='228,_0,_124']]:bg-[#880e4f]!"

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
    <section
      aria-label={t.contributionsHeading}
      className={`${TELEMETRY_PANEL} ${LIGHT_LEVELS} ${FIT_YEAR}`}
    >
      <DsContributionHeatmap
        days={contributions}
        title={t.contributionsHeading}
        totalLabel={`${totalContributions.toLocaleString()} ${t.contributionsSuffix}`}
      />
    </section>
  )
}

export default ContributionHeatmap
