import { useState } from "react";
import { ProfileCard } from "@pinkbunny/design-system";
import { TEAM_MEMBERS } from "../data/team";
import TeamProfile from "./TeamProfile";
import "./Team.css";

export interface TeamProps {
  onSelectMember?: (slug: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Renders "The Team" editorial header and 3-column member directory grid.
 */
export function Team({ onSelectMember }: TeamProps) {
  const [internalSlug, setInternalSlug] = useState<string | null>(null);

  if (!onSelectMember && internalSlug) {
    return (
      <TeamProfile
        slug={internalSlug}
        onBack={() => setInternalSlug(null)}
      />
    );
  }

  const handleViewProfile = (slug: string) => {
    if (onSelectMember) {
      onSelectMember(slug);
    } else {
      setInternalSlug(slug);
    }
  };

  return (
    <section className="team-page" aria-labelledby="team-heading">
      <div className="team-page__container">
        <header className="team-page__header">
          <span className="team-page__eyebrow">PinkBunnyStudios</span>
          <h1 id="team-heading" className="team-page__title">
            The Team
          </h1>
          <p className="team-page__subtitle">
            Engineers and designers building reliable, high-impact digital
            products with precision telemetry and craft.
          </p>
        </header>

        <div className="team-page__grid">
          {TEAM_MEMBERS.map((member) => (
            <ProfileCard
              key={member.id}
              name={member.name}
              role={member.role}
              description={member.headline}
              avatarSrc={member.avatar}
              avatarInitials={getInitials(member.name)}
              avatarShape="circle"
              onClick={() => handleViewProfile(member.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
