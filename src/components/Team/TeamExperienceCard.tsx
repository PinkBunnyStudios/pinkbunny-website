import { useMemo } from "react";
import { BasicCard, Timeline } from "@pinkbunny/design-system";
import type { ExperienceEntry } from "../../data/team";

export interface TeamExperienceCardProps {
  experience: ExperienceEntry[];
}

/**
 * Displays the chronological work experience timeline for a team member.
 */
export function TeamExperienceCard({ experience }: TeamExperienceCardProps) {
  const items = useMemo(
    () =>
      experience.map((entry) => ({
        year: entry.year,
        title: entry.title,
        subtitle: entry.company,
      })),
    [experience],
  );

  return (
    <div id="experience" className="xl:flex xl:min-h-0 xl:flex-1 xl:flex-col">
      <BasicCard
        title="Experience"
        className="text-left xl:flex xl:min-h-0 xl:flex-1 xl:flex-col"
      >
        <div className="xl:min-h-0 xl:flex-1 xl:overflow-y-auto xl:pr-1.5">
          <Timeline items={items} />
        </div>
      </BasicCard>
    </div>
  );
}
