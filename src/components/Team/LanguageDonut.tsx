import { useMemo } from "react";
import { DonutChart, useOptionalI18n } from "@pinkbunny/design-system";
import type { LanguageSlice } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";

export interface LanguageDonutProps {
  languages: LanguageSlice[];
}

/**
 * Wraps the design-system DonutChart to render a team member's language split.
 */
export function LanguageDonut({ languages }: LanguageDonutProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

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
    <section
      aria-label={t.languageSplitHeading}
      className="flex h-full min-h-0 flex-1 flex-col"
    >
      <DonutChart title={t.languageSplitHeading} slices={slices} />
    </section>
  );
}

export default LanguageDonut;
