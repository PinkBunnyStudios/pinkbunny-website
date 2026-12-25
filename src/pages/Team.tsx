import { useState } from "react";
import { ProfileCard, useOptionalI18n } from "@pinkbunny/design-system";
import { TEAM_MEMBERS } from "../data/team";
import { SITE_TRANSLATIONS } from "../i18n/siteTranslations";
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
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;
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
          <span className="team-page__eyebrow">{t.eyebrow}</span>
          <h1 id="team-heading" className="team-page__title">
            {t.heading}
          </h1>
          <p className="team-page__subtitle">{t.subtitle}</p>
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
              className="team-profile-card-lg"
              onClick={() => handleViewProfile(member.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
