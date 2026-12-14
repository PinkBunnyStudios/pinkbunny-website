import { useMemo } from "react";
import { DonutChart } from "@pinkbunny/design-system";
import type { LanguageSlice } from "../../data/team";

export interface LanguageDonutProps {
  languages: LanguageSlice[];
}

/**
 * Wraps the design-system DonutChart to render a team member's language split.
 */
export function LanguageDonut({ languages }: LanguageDonutProps) {
  const slices = useMemo(
    () =>
      languages.map((item) => ({
        name: item.name,
        percent: item.percentage,
        color: item.color,
      })),
    [languages],
  );

  return (
    <section aria-label="Language Split">
      <DonutChart title="Language Split" slices={slices} />
    </section>
  );
}

export default LanguageDonut;
