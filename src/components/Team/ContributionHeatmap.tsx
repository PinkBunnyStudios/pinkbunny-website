import { useMemo } from "react";
import { ContributionHeatmap as DsContributionHeatmap } from "@pinkbunny/design-system";
import type { ContributionCell } from "../../data/team";

export interface ContributionHeatmapProps {
  contributions: ContributionCell[];
}

/**
 * Wraps the design-system ContributionHeatmap for a team member's 52-week telemetry.
 */
export function ContributionHeatmap({
  contributions,
}: ContributionHeatmapProps) {
  const totalContributions = useMemo(
    () => contributions.reduce((sum, cell) => sum + cell.count, 0),
    [contributions],
  );

  return (
    <section aria-label="Year of Contributions">
      <DsContributionHeatmap
        days={contributions}
        title="Year of Contributions"
        totalLabel={`${totalContributions.toLocaleString()} contributions`}
      />
    </section>
  );
}

export default ContributionHeatmap;
