import { useState } from "react";
import { TEAM_MEMBERS, type TeamMember } from "../data/team";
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

interface TeamAvatarProps {
  member: TeamMember;
}

function TeamAvatar({ member }: TeamAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="team-card__avatar-ring">
      {hasError ? (
        <span className="team-card__avatar-fallback" aria-hidden="true">
          {getInitials(member.name)}
        </span>
      ) : (
        <img
          src={member.avatar}
          alt={`${member.name}, ${member.role}`}
          className="team-card__avatar-img"
          onError={() => setHasError(true)}
        />
      )}
    </div>
  );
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
            <article key={member.id} className="team-card">
              <div className="team-card__top">
                <TeamAvatar member={member} />
                <span className="team-card__role">{member.role}</span>
              </div>

              <div className="team-card__body">
                <h2 className="team-card__name">{member.name}</h2>
                <p className="team-card__headline">{member.headline}</p>
              </div>

              <button
                type="button"
                className="team-card__cta"
                onClick={() => handleViewProfile(member.slug)}
                aria-label={`View profile for ${member.name}`}
              >
                <span>View Profile</span>
                <span className="team-card__cta-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
