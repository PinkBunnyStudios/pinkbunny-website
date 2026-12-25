import { useMemo } from "react";
import {
  ContributionHeatmap as DsContributionHeatmap,
  useOptionalI18n,
} from "@pinkbunny/design-system";
import type { ContributionCell } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";

export interface ContributionHeatmapProps {
  contributions: ContributionCell[];
}

/**
 * Wraps the design-system ContributionHeatmap for a team member's 52-week telemetry.
 */
export function ContributionHeatmap({
  contributions,
}: ContributionHeatmapProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  const totalContributions = useMemo(
    () => contributions.reduce((sum, cell) => sum + cell.count, 0),
    [contributions],
  );

  return (
    <section
      aria-label={t.contributionsHeading}
      className="flex h-full min-h-0 flex-1 flex-col"
    >
      <DsContributionHeatmap
        days={contributions}
        title={t.contributionsHeading}
        totalLabel={`${totalContributions.toLocaleString()} ${t.contributionsSuffix}`}
      />
    </section>
  );
}

export default ContributionHeatmap;
