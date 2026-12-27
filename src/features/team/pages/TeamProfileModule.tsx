import { Avatar, Badge, Button } from '@pinkbunny/design-system'
import { ArrowLeft } from 'lucide-react'
import useTranslations from '~/shared/hooks/useTranslations'
import { getInitials } from '~/shared/utils/words.utils'
import CodeAboutCard from '../components/CodeAboutCard'
import ContributionHeatmap from '../components/ContributionHeatmap'
import LanguageDonut from '../components/LanguageDonut'
import MakerTeaserCard from '../components/MakerTeaserCard'
import ProjectModal from '../components/ProjectModal'
import ProjectsCarousel from '../components/ProjectsCarousel'
import TeamContactCard from '../components/TeamContactCard'
import TeamCredentialsCard from '../components/TeamCredentialsCard'
import TeamExperienceCard from '../components/TeamExperienceCard'
import { ALIGNED_CARD } from '../components/profile.styles'
import useMakerProfile from '../hooks/useMakerProfile'
import useTeamProfile from '../hooks/useTeamProfile'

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
  const { maker, onOpen } = useMakerProfile()
  const hasContributions = contributions.days.length > 0
  const hasLanguages = member.languageSplit.length > 0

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
            aria-label={t.experienceHeading}
          >
            <TeamExperienceCard experience={member.experience} />
          </aside>

          <section
            className="order-1 mb-0 grid min-w-0 grid-cols-[65fr_35fr] items-center gap-[clamp(16px,3vw,40px)] max-lg:mb-4 max-lg:grid-cols-1 max-lg:gap-8 xl:order-none xl:col-start-2 xl:row-start-1"
            aria-label={t.overviewAria}
          >
            <div className="flex flex-col items-start gap-5">
              <Badge variant="status" size="sm">
                {member.statusLabel}
              </Badge>
              <h1 className="m-0 text-left font-title text-[length:clamp(1.25rem,min(2vw,3svh),2.05rem)] max-xl:text-[length:clamp(1.5rem,5vw,2.25rem)]! leading-[1.15] font-extrabold tracking-[-0.02em] text-text-primary normal-case max-md:text-[2.25rem]">
                {member.headline}
              </h1>
            </div>

            <div className="flex justify-end max-lg:order-first max-lg:justify-start xl:[&>div]:size-[clamp(132px,16svh,176px)]!">
              <Avatar
                src={member.avatar}
                alt={`${member.name} ${t.portraitAlt}`}
                initials={getInitials(member.name)}
                size="lg"
                shape="square"
              />
            </div>
          </section>

          <div
            id="about"
            className={`${ALIGNED_CARD} order-4 xl:order-none xl:col-start-3 xl:row-start-1 xl:flex xl:flex-col`}
          >
            <CodeAboutCard about={member.about} />
          </div>

          <section
            id="work"
            className="order-2 flex min-w-0 flex-col gap-2 xl:order-none xl:col-start-2 xl:row-start-2 xl:min-h-0 xl:justify-center xl:[&_.aspect-video]:aspect-auto! xl:[&_.aspect-video]:h-[clamp(115px,21svh,210px)]!"
            aria-labelledby="featured-projects-heading"
          >
            <h2
              id="featured-projects-heading"
              className="m-0 mb-2 text-left font-code text-[1.25rem] font-extrabold tracking-[-0.02em] text-text-primary"
            >
              {t.featuredProjectsHeading}
            </h2>
            <ProjectsCarousel
              projects={member.projects}
              onSelectProject={onSelectProject}
            />
          </section>

          <div
            className={`${ALIGNED_CARD} order-6 xl:order-none xl:col-start-3 xl:row-start-2 xl:flex xl:flex-col`}
            aria-label={t.contactHeading}
          >
            <TeamContactCard contact={member.contact} />
          </div>

          {(hasContributions || hasLanguages || maker) && (
            <section
              id="telemetry"
              className="team-profile__telemetry order-3 min-w-0 xl:order-none xl:col-start-2 xl:row-start-3 xl:flex xl:flex-col"
              aria-label={t.telemetryAria}
            >
              <div
                className={`grid grid-cols-1 items-stretch gap-4 xl:flex-1 ${
                  hasContributions && hasLanguages
                    ? 'lg:grid-cols-[minmax(0,2fr)_minmax(230px,1fr)]'
                    : ''
                }`}
              >
                {hasContributions && (
                  <div
                    className={`${ALIGNED_CARD} flex flex-col overflow-hidden`}
                  >
                    <ContributionHeatmap
                      contributions={contributions.days}
                      totalContributionsOverride={
                        contributions.totalContributions
                      }
                    />
                  </div>
                )}
                {hasLanguages && (
                  <div
                    className={`${ALIGNED_CARD} flex flex-col overflow-hidden`}
                  >
                    <LanguageDonut languages={member.languageSplit} />
                  </div>
                )}
              </div>
              {maker && (
                <div className="mt-4">
                  <MakerTeaserCard maker={maker} onOpen={onOpen} />
                </div>
              )}
            </section>
          )}

          {hasCredentials && (
            <div
              className={`${ALIGNED_CARD} order-7 xl:order-none xl:col-start-3 xl:row-start-3 xl:flex xl:flex-col`}
            >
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
