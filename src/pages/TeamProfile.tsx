import { useState } from "react";
import { Avatar, Badge, Button } from "@pinkbunny/design-system";
import { ArrowLeft } from "lucide-react";
import {
  TEAM_MEMBERS,
  getTeamMemberBySlug,
  type ProjectItem,
  type TeamMember,
} from "../data/team";
import { CodeAboutCard } from "../components/Team/CodeAboutCard";
import { ContributionHeatmap } from "../components/Team/ContributionHeatmap";
import { LanguageDonut } from "../components/Team/LanguageDonut";
import { ProjectModal } from "../components/Team/ProjectModal";
import { ProjectsCarousel } from "../components/Team/ProjectsCarousel";
import { TeamContactCard } from "../components/Team/TeamContactCard";
import { TeamCredentialsCard } from "../components/Team/TeamCredentialsCard";
import { TeamExperienceCard } from "../components/Team/TeamExperienceCard";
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
  const activeMember =
    member ?? (slug ? getTeamMemberBySlug(slug) : undefined) ?? TEAM_MEMBERS[0];

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const hasCredentials =
    Boolean(activeMember.education?.length) ||
    Boolean(activeMember.certifications?.length) ||
    Boolean(activeMember.spokenLanguages?.length);

  return (
    <div className="team-profile-shell w-full bg-[var(--color-bg)] px-4 py-3 font-mono text-[var(--color-text-secondary)] md:px-6 xl:h-svh xl:overflow-hidden">
      <div className="flex h-full min-h-0 w-full flex-col gap-3">
        <div className="shrink-0">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            onClick={() => onBack?.()}
          >
            Back to The Team
          </Button>
        </div>

        <div className="team-profile__grid grid min-h-0 flex-1 grid-cols-1 items-start gap-5 xl:h-full xl:grid-cols-[minmax(250px,15%)_minmax(0,1fr)_minmax(250px,15%)] xl:items-stretch">
          <aside
            className="team-profile__sider-scroll order-2 flex min-h-0 min-w-0 flex-col gap-3 xl:order-1 xl:h-full xl:overflow-hidden"
            aria-label="Credentials and experience"
          >
            {hasCredentials && <TeamCredentialsCard member={activeMember} />}
            <TeamExperienceCard experience={activeMember.experience} />
          </aside>

          <div className="team-profile__center-pane order-1 flex w-full min-h-0 min-w-0 flex-col gap-4 xl:order-2 xl:h-full">
            <section className="team-profile__hero" aria-label="Member overview">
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

            <section id="work" className="flex min-h-0 flex-1 flex-col justify-center" aria-labelledby="featured-projects-heading">
              <h2 id="featured-projects-heading" className="team-profile__h2">
                Featured Projects
              </h2>
              <ProjectsCarousel
                projects={activeMember.projects}
                onSelectProject={setSelectedProject}
              />
            </section>

            <section id="telemetry" className="flex min-h-0 flex-1 flex-col" aria-label="Developer telemetry">
              <div className="grid h-full min-h-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-[2fr_1fr]">
                <ContributionHeatmap contributions={activeMember.contributions} />
                <LanguageDonut languages={activeMember.languageSplit} />
              </div>
            </section>
          </div>

          <aside
            className="team-profile__sider-scroll order-3 flex min-h-0 min-w-0 flex-col gap-3 xl:h-full xl:overflow-y-auto"
            aria-label="About and contact"
          >
            <div id="about">
              <CodeAboutCard about={activeMember.about} />
            </div>
            <TeamContactCard contact={activeMember.contact} />
          </aside>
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
