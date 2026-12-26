import { Avatar, Badge, Button } from '@pinkbunny/design-system'
import { ArrowLeft } from 'lucide-react'
import useTranslations from '~/shared/hooks/useTranslations'
import { getInitials } from '~/shared/utils/words.utils'
import CodeAboutCard from '../components/CodeAboutCard'
import ContributionHeatmap from '../components/ContributionHeatmap'
import LanguageDonut from '../components/LanguageDonut'
import ProjectModal from '../components/ProjectModal'
import ProjectsCarousel from '../components/ProjectsCarousel'
import TeamContactCard from '../components/TeamContactCard'
import TeamCredentialsCard from '../components/TeamCredentialsCard'
import TeamExperienceCard from '../components/TeamExperienceCard'
import useTeamProfile from '../hooks/useTeamProfile'
import '../styles/TeamProfile.css'

const TeamProfileModule = () => {
  const t = useTranslations().team
  const {
    member,
    contributions,
    hasCredentials,
    selectedProject,
    onBack,
    onSelectProject,
    onCloseProject,
  } = useTeamProfile()

  return (
    <div className="min-h-svh w-full bg-[var(--color-bg)] px-4 py-3 font-mono text-[var(--color-text-secondary)] md:px-6">
      <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-3">
        <div className="shrink-0">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            onClick={onBack}
          >
            {t.backToTeam}
          </Button>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[minmax(285px,330px)_minmax(0,1fr)_minmax(275px,310px)] xl:grid-rows-[auto_auto_auto] xl:items-stretch">
          <aside
            className="order-5 flex min-w-0 flex-col xl:order-none xl:col-start-1 xl:row-start-1 xl:row-span-3"
            aria-label="Experience"
          >
            <TeamExperienceCard experience={member.experience} />
          </aside>

          <section
            className="team-profile__hero order-1 min-w-0 xl:order-none xl:col-start-2 xl:row-start-1"
            aria-label="Member overview"
          >
            <div className="team-profile__hero-copy">
              <Badge variant="status" size="sm">
                {member.statusLabel}
              </Badge>
              <h1 className="team-profile__headline">{member.headline}</h1>
            </div>

            <div className="team-profile__hero-media">
              <Avatar
                src={member.avatar}
                alt={`${member.name} portrait`}
                initials={getInitials(member.name)}
                size="lg"
                shape="square"
              />
            </div>
          </section>

          <div
            id="about"
            className="team-profile__aligned-card order-4 min-w-0 xl:order-none xl:col-start-3 xl:row-start-1 xl:flex xl:flex-col"
          >
            <CodeAboutCard about={member.about} />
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
              projects={member.projects}
              onSelectProject={onSelectProject}
            />
          </section>

          <div
            className="team-profile__aligned-card order-6 min-w-0 xl:order-none xl:col-start-3 xl:row-start-2 xl:flex xl:flex-col"
            aria-label="Contact"
          >
            <TeamContactCard contact={member.contact} />
          </div>

          <section
            id="telemetry"
            className="team-profile__telemetry order-3 min-w-0 xl:order-none xl:col-start-2 xl:row-start-3 xl:flex xl:flex-col"
            aria-label="Developer telemetry"
          >
            <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(230px,1fr)] xl:flex-1">
              <div className="team-profile__aligned-card flex min-w-0 flex-col overflow-hidden">
                <ContributionHeatmap
                  contributions={contributions.days}
                  totalContributionsOverride={contributions.totalContributions}
                />
              </div>
              <div className="team-profile__aligned-card flex min-w-0 flex-col overflow-hidden">
                <LanguageDonut languages={member.languageSplit} />
              </div>
            </div>
          </section>

          {hasCredentials && (
            <div className="team-profile__aligned-card order-7 min-w-0 xl:order-none xl:col-start-3 xl:row-start-3 xl:flex xl:flex-col">
              <TeamCredentialsCard member={member} />
            </div>
          )}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={onCloseProject} />
    </div>
  )
}

export default TeamProfileModule
