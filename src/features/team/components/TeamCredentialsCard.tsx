import { Badge, BasicCard } from '@pinkbunny/design-system'
import type { TeamMember } from '../interfaces/team.interface'
import useTranslations from '~/shared/hooks/useTranslations'

export interface TeamCredentialsCardProps {
  member: TeamMember
}

/**
 * Displays education, certifications, and spoken languages for a team member.
 */
function TeamCredentialsCard({ member }: TeamCredentialsCardProps) {
  const t = useTranslations().team

  return (
    <section
      id="credentials"
      aria-label={t.credentialsHeading}
      className="shrink-0"
    >
      <BasicCard
        title={t.credentialsHeading}
        className="text-left [&>h3]:text-text-primary!"
      >
        <div className="flex flex-col gap-2.5">
          {member.education && member.education.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                {t.educationLabel}
              </span>
              {member.education.map((edu) => (
                <div key={edu.degree} className="flex flex-col gap-0.5">
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    {edu.period}
                  </span>
                  <strong className="text-sm font-bold text-[var(--color-text-primary)]">
                    {edu.degree}
                  </strong>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {edu.institution}
                  </span>
                  {edu.credentialId && (
                    <span className="font-mono text-xs text-[var(--color-primary)]">
                      {edu.credentialId}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {member.certifications && member.certifications.length > 0 && (
            <div className="flex flex-col gap-1.5 border-t border-[var(--color-border)] pt-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                {t.certificationsLabel}
              </span>
              {member.certifications.map((cert) => (
                <div key={cert.name} className="flex flex-col gap-0.5">
                  <span className="font-mono text-xs text-[var(--color-text-muted)]">
                    {cert.date}
                  </span>
                  <strong className="text-sm font-bold text-[var(--color-text-primary)]">
                    {cert.name}
                  </strong>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          )}

          {member.spokenLanguages && member.spokenLanguages.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-[var(--color-border)] pt-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                {t.languagesLabel}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {member.spokenLanguages.map((lang) => (
                  <Badge key={lang.language} variant="neutral" size="sm">
                    {lang.language} · {lang.level}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </BasicCard>
    </section>
  )
}

export default TeamCredentialsCard
