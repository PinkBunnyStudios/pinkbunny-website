import { useState } from "react";
import { BasicCard, useOptionalI18n } from "@pinkbunny/design-system";
import { ExternalLink } from "lucide-react";
import type { ExperienceEntry } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";

export interface TeamExperienceCardProps {
  experience: ExperienceEntry[];
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function CompanyLogo({ name, logoUrl }: { name: string; logoUrl?: string }) {
  const [failed, setFailed] = useState(false);

  if (!logoUrl || failed) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-elevated font-mono text-[9px] font-bold text-primary border border-border"
      >
        {getInitials(name)}
      </span>
    );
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
  );
}

/**
 * Displays the chronological work experience timeline for a team member.
 */
export function TeamExperienceCard({ experience }: TeamExperienceCardProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  return (
    <div id="experience" className="xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
      <BasicCard
        title={t.experienceHeading}
        className="text-left xl:flex xl:min-h-0 xl:flex-1 xl:flex-col"
      >
        <div className="xl:flex xl:min-h-0 xl:flex-1 xl:flex-col xl:overflow-y-auto xl:pr-1.5">
          <ol className="relative m-0 flex list-none flex-col gap-3 border-l border-primary-deep pl-5">
            {experience.map((entry) => (
              <li
                key={`${entry.year}-${entry.title}`}
                className="relative flex flex-col gap-0.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(228,0,124,0.5)]"
                />
                <span className="font-mono text-[11px] font-semibold text-primary">
                  {entry.year}
                </span>
                <strong className="text-[13px] font-bold leading-snug text-text-primary">
                  {entry.title}
                </strong>
                <div className="flex items-center gap-1.5">
                  <CompanyLogo name={entry.company} logoUrl={entry.logoUrl} />
                  {entry.website ? (
                    <a
                      href={entry.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary transition-colors hover:text-primary"
                    >
                      <span>{entry.company}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-xs text-text-secondary">{entry.company}</span>
                  )}
                </div>
                {entry.client && (
                  <span className="font-mono text-[11px] text-secondary">
                    Client: {entry.client}
                  </span>
                )}
                {entry.summary && (
                  <p className="m-0 text-[11px] leading-snug text-text-secondary/85">
                    {entry.summary}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </BasicCard>
    </div>
  );
}
