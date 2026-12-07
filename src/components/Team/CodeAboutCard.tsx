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
    <div className="rounded-xl border border-[#2a2a38] bg-[#16161f] p-3.5">
      <h3 className="m-0 mb-2.5 border-b border-[#2a2a38] pb-1.5 text-left font-mono text-base font-bold text-white">
        About
      </h3>
      <dl className="m-0 flex flex-col gap-2">
        {entries.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <dt className="font-mono text-xs font-semibold text-[#e4007c]">
              {item.label}
            </dt>
            <dd className="m-0 text-sm leading-snug text-[#e2e4ec]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default CodeAboutCard;
