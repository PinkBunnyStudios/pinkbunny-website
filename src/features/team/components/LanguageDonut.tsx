import { useMemo } from 'react'
import { DonutChart } from '@pinkbunny/design-system'
import type { LanguageSlice } from '../interfaces/team.interface'
import { TELEMETRY_PANEL } from './profile.styles'
import useTranslations from '~/shared/hooks/useTranslations'

export interface LanguageDonutProps {
  languages: LanguageSlice[]
}

/**
 * Wraps the design-system DonutChart to render a team member's language split.
 */
function LanguageDonut({ languages }: LanguageDonutProps) {
  const t = useTranslations().team

  const slices = useMemo(
    () =>
      languages.map((item) => ({
        name: item.name,
        percent: item.percentage,
        color: item.color,
      })),
    [languages],
  )

  return (
    <section
      aria-label={t.languageSplitHeading}
      className={`${TELEMETRY_PANEL} xl:[&_.h-48.w-48]:size-[clamp(220px,24svh,260px)]! xl:[&_svg]:size-[clamp(220px,24svh,260px)]! [&_button_.truncate]:overflow-visible! [&_button_.truncate]:whitespace-normal! [&_button_span]:text-left max-sm:[&_.grid-cols-2]:grid-cols-1! [&_span.truncate]:max-w-[110px]! [&_span.truncate]:whitespace-normal! [&_span.truncate]:text-center`}
    >
      <DonutChart title={t.languageSplitHeading} slices={slices} />
    </section>
  )
}

export default LanguageDonut
