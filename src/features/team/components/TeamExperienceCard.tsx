import { useState } from 'react'
import { BasicCard } from '@pinkbunny/design-system'
import { ExternalLink } from 'lucide-react'
import type { ExperienceEntry } from '../interfaces/team.interface'
import useTranslations from '~/shared/hooks/useTranslations'
import { getInitials } from '~/shared/utils/words.utils'

export interface TeamExperienceCardProps {
  experience: ExperienceEntry[]
}

function CompanyLogo({ name, logoUrl }: { name: string; logoUrl?: string }) {
  const [failed, setFailed] = useState(false)

  if (!logoUrl || failed) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-elevated font-mono text-[9px] font-bold text-primary border border-border"
      >
        {getInitials(name)}
      </span>
    )
  }

  return (
    <img
      src={logoUrl}
      alt=""
      aria-hidden="true"
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-5 w-5 shrink-0 rounded bg-white object-contain p-0.5 border border-border/60"
    />
  )
}

/**
 * Displays the chronological work experience timeline for a team member.
 */
function TeamExperienceCard({ experience }: TeamExperienceCardProps) {
  const t = useTranslations().team

  return (
    <div id="experience" className="xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
      <BasicCard
        title={t.experienceHeading}
        className="text-left [&>h3]:text-text-primary! xl:flex! xl:h-full xl:min-h-0 xl:flex-1 xl:flex-col xl:[&>div]:flex xl:[&>div]:min-h-0 xl:[&>div]:flex-1 xl:[&>div]:flex-col"
      >
        <div className="xl:flex xl:min-h-0 xl:flex-1 xl:flex-col xl:overflow-y-auto xl:pr-1.5">
          <ol className="relative m-0 flex list-none flex-col gap-3 border-l border-primary-deep pl-5 xl:h-full xl:flex-[1_1_100%] xl:justify-between">
            {experience.map((entry) => (
              <li
                key={`${entry.company}-${entry.title}`}
                className="relative flex flex-col gap-0.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(228,0,124,0.5)]"
                />
                {entry.year && (
                  <span className="font-mono text-xs font-semibold text-primary xl:text-[11px]">
                    {entry.year}
                  </span>
                )}
                <strong className="text-sm font-bold leading-snug xl:text-[13px] text-text-primary">
                  {entry.title}
                </strong>
                <div className="flex items-center gap-1.5">
                  <CompanyLogo name={entry.company} logoUrl={entry.logoUrl} />
                  {entry.website ? (
                    <a
                      href={entry.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 py-1 text-[13px] xl:py-0 xl:text-xs font-medium text-text-secondary transition-colors hover:text-primary"
                    >
                      <span>{entry.company}</span>
                      <ExternalLink
                        className="h-3 w-3 shrink-0 opacity-70"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span className="text-[13px] text-text-secondary xl:text-xs">
                      {entry.company}
                    </span>
                  )}
                </div>
                {entry.client && (
                  <span className="font-mono text-xs text-secondary xl:text-[11px]">
                    {t.clientLabel}: {entry.client}
                  </span>
                )}
                {entry.summary && (
                  <p className="m-0 text-[13px] leading-snug xl:text-[11px] text-text-secondary/85">
                    {entry.summary}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </BasicCard>
    </div>
  )
}

export default TeamExperienceCard
