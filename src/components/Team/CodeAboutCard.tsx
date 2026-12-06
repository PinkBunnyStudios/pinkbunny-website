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
    <div className="rounded-xl border border-[#262626] bg-[#121212] p-5">
      <h3 className="m-0 mb-4 border-b border-[#262626] pb-2.5 text-left font-sans text-lg font-bold text-white">
        About
      </h3>
      <dl className="m-0 flex flex-col gap-3">
        {entries.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <dt className="font-mono text-xs font-semibold text-[#ff69b4]">
              {item.label}
            </dt>
            <dd className="m-0 text-sm leading-snug text-[#cccccc]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default CodeAboutCard;
