import { useState } from "react";
import { Avatar, Badge, Button, useOptionalI18n } from "@pinkbunny/design-system";
import { ArrowLeft } from "lucide-react";
import {
  TEAM_MEMBERS,
  getTeamMemberBySlug,
  type ProjectItem,
  type TeamMember,
} from "../data/team";
import { SITE_TRANSLATIONS } from "../i18n/siteTranslations";
import { CodeAboutCard } from "../components/Team/CodeAboutCard";
import { ContributionHeatmap } from "../components/Team/ContributionHeatmap";
import { LanguageDonut } from "../components/Team/LanguageDonut";
import { ProjectModal } from "../components/Team/ProjectModal";
import { ProjectsCarousel } from "../components/Team/ProjectsCarousel";
import { TeamContactCard } from "../components/Team/TeamContactCard";
import { TeamCredentialsCard } from "../components/Team/TeamCredentialsCard";
import { TeamExperienceCard } from "../components/Team/TeamExperienceCard";
import { useGitHubContributions } from "../hooks/useGitHubContributions";
import "./TeamProfile.css";

export interface TeamProfileProps {
  member?: TeamMember;
  slug?: string;
  onBack?: () => void;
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
 * Renders the 3-column zero-scrollbar desktop profile view for a team member.
 */
export function TeamProfile({ member, slug, onBack }: TeamProfileProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  const activeMember =
    member ?? (slug ? getTeamMemberBySlug(slug) : undefined) ?? TEAM_MEMBERS[0];

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const githubContributions = useGitHubContributions(
    activeMember.githubUsername,
    activeMember.contributions,
  );

  const hasCredentials =
    Boolean(activeMember.education?.length) ||
    Boolean(activeMember.certifications?.length) ||
    Boolean(activeMember.spokenLanguages?.length);

  return (
    <div className="team-profile-shell min-h-svh w-full bg-[var(--color-bg)] px-4 py-3 font-mono text-[var(--color-text-secondary)] md:px-6 xl:h-svh xl:overflow-hidden">
      <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-3 xl:h-full xl:min-h-0">
        <div className="shrink-0">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            onClick={() => onBack?.()}
          >
            {t.backToTeam}
          </Button>
        </div>

        <div className="team-profile__grid grid grid-cols-1 items-start gap-4 xl:min-h-0 xl:flex-1 xl:grid-cols-[minmax(285px,330px)_minmax(0,1fr)_minmax(275px,310px)] xl:grid-rows-[auto_1fr_auto] xl:items-stretch">
          <aside
            className="order-5 flex min-w-0 flex-col xl:order-none xl:col-start-1 xl:row-start-1 xl:row-span-3 xl:h-full xl:min-h-0"
            aria-label="Experience"
          >
            <TeamExperienceCard experience={activeMember.experience} />
          </aside>

          <section
            className="team-profile__hero order-1 min-w-0 xl:order-none xl:col-start-2 xl:row-start-1"
            aria-label="Member overview"
          >
            <div className="team-profile__hero-copy">
              <Badge variant="status" size="sm">
                {activeMember.statusLabel}
              </Badge>
              <h1 className="team-profile__headline">{activeMember.headline}</h1>
            </div>

            <div className="team-profile__hero-media">
              <Avatar
                src={activeMember.avatar}
                alt={`${activeMember.name} portrait`}
                initials={getInitials(activeMember.name)}
                size="lg"
                shape="rounded"
              />
            </div>
          </section>

          <div
            id="about"
            className="team-profile__aligned-card order-4 min-w-0 xl:order-none xl:col-start-3 xl:row-start-1 xl:flex xl:flex-col"
          >
            <CodeAboutCard about={activeMember.about} />
          </div>

          <section
            id="work"
            className="team-profile__work order-2 flex min-w-0 flex-col gap-2 xl:order-none xl:col-start-2 xl:row-start-2 xl:min-h-0 xl:justify-center"
            aria-labelledby="featured-projects-heading"
          >
            <h2 id="featured-projects-heading" className="team-profile__h2">
              {t.featuredProjectsHeading}
            </h2>
            <ProjectsCarousel
              projects={activeMember.projects}
              onSelectProject={setSelectedProject}
            />
          </section>

          <div
            className="team-profile__aligned-card order-6 min-w-0 xl:order-none xl:col-start-3 xl:row-start-2 xl:flex xl:flex-col"
            aria-label="Contact"
          >
            <TeamContactCard contact={activeMember.contact} />
          </div>

          <section
            id="telemetry"
            className="team-profile__telemetry order-3 min-w-0 xl:order-none xl:col-start-2 xl:row-start-3 xl:flex xl:flex-col"
            aria-label="Developer telemetry"
          >
            <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(230px,1fr)] xl:flex-1">
              <div className="team-profile__aligned-card flex min-w-0 flex-col overflow-hidden">
                <ContributionHeatmap
                  contributions={githubContributions.days}
                  totalContributionsOverride={
                    githubContributions.totalContributions
                  }
                />
              </div>
              <div className="team-profile__aligned-card flex min-w-0 flex-col overflow-hidden">
                <LanguageDonut languages={activeMember.languageSplit} />
              </div>
            </div>
          </section>

          {hasCredentials && (
            <div className="team-profile__aligned-card team-profile__credentials-slot order-7 min-w-0 xl:order-none xl:col-start-3 xl:row-start-3 xl:flex xl:flex-col">
              <TeamCredentialsCard member={activeMember} />
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default TeamProfile;
