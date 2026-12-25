import { BasicCard, useOptionalI18n } from "@pinkbunny/design-system";
import type { AboutCode } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";

export interface CodeAboutCardProps {
  about: AboutCode;
}

/**
 * Renders the About panel styled consistently with Experience and Contact.
 */
export function CodeAboutCard({ about }: CodeAboutCardProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  const entries = [
    { label: t.aboutLabels.studio, value: about.studio },
    { label: t.aboutLabels.roles, value: about.roles.join(" · ") },
    { label: t.aboutLabels.focus, value: about.focus },
    { label: t.aboutLabels.location, value: about.location },
    { label: t.aboutLabels.status, value: about.status },
  ];

  return (
    <BasicCard title={t.aboutHeading} className="text-left">
      <dl className="m-0 flex flex-col gap-2">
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
  );
}

export default CodeAboutCard;
