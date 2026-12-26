import { useMemo } from 'react'
import { DonutChart } from '@pinkbunny/design-system'
import type { LanguageSlice } from '../interfaces/team.interface'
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
      className="flex h-full min-h-0 flex-1 flex-col"
    >
      <DonutChart title={t.languageSplitHeading} slices={slices} />
    </section>
  )
}

export default LanguageDonut
