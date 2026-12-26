import { BasicCard } from '@pinkbunny/design-system'
import type { AboutCode } from '../interfaces/team.interface'
import useTranslations from '~/shared/hooks/useTranslations'

export interface CodeAboutCardProps {
  about: AboutCode
}

/**
 * Renders the About panel styled consistently with Experience and Contact.
 */
function CodeAboutCard({ about }: CodeAboutCardProps) {
  const t = useTranslations().team

  const entries = [
    { label: t.aboutLabels.studio, value: about.studio },
    { label: t.aboutLabels.roles, value: about.roles.join(' · ') },
    { label: t.aboutLabels.focus, value: about.focus },
    { label: t.aboutLabels.location, value: about.location },
    { label: t.aboutLabels.status, value: about.status },
  ]

  return (
    <BasicCard
      title={t.aboutHeading}
      className="text-left [&>h3]:text-text-primary!"
    >
      <dl className="m-0 flex flex-col gap-2 xl:gap-1">
        {entries.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <dt className="font-mono text-xs font-semibold text-[var(--color-primary)]">
              {item.label}
            </dt>
            <dd className="m-0 text-sm leading-snug text-[var(--color-text-secondary)]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </BasicCard>
  )
}

export default CodeAboutCard
