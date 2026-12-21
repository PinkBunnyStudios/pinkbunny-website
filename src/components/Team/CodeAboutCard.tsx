import { BasicCard } from "@pinkbunny/design-system";
import type { AboutCode } from "../../data/team";

export interface CodeAboutCardProps {
  about: AboutCode;
}

/**
 * Renders the About panel styled consistently with Experience and Contact.
 */
export function CodeAboutCard({ about }: CodeAboutCardProps) {
  const entries = [
    { label: "Studio", value: about.studio },
    { label: "Roles", value: about.roles.join(" · ") },
    { label: "Focus", value: about.focus },
    { label: "Location", value: about.location },
    { label: "Status", value: about.status },
  ];

  return (
    <BasicCard title="About" className="text-left">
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
