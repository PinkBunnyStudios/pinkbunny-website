import type { ExperienceEntry } from "../../data/team";

export interface TeamExperienceCardProps {
  experience: ExperienceEntry[];
}

/**
 * Displays the chronological work experience timeline for a team member.
 */
export function TeamExperienceCard({ experience }: TeamExperienceCardProps) {
  return (
    <div
      id="experience"
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5 xl:flex xl:min-h-0 xl:flex-1 xl:flex-col"
    >
      <h3 className="m-0 mb-2.5 shrink-0 border-b border-[var(--color-border)] pb-1.5 text-left font-mono text-base font-bold text-[var(--color-text-primary)]">
        Experience
      </h3>
      <ol className="team-profile__timeline xl:min-h-0 xl:flex-1 xl:overflow-y-auto xl:pr-1.5">
        {experience.map((entry) => (
          <li
            key={`${entry.year}-${entry.title}`}
            className="team-profile__timeline-item"
          >
            <span className="team-profile__timeline-year">{entry.year}</span>
            <strong className="team-profile__timeline-role">{entry.title}</strong>
            <span className="team-profile__timeline-company">{entry.company}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
