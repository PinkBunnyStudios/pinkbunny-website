import { Badge, BasicCard, Button } from '@pinkbunny/design-system'
import { ArrowLeft } from 'lucide-react'
import { Navigate } from 'react-router'
import { mapRoutes } from '~/shared/routes/routesMap'
import useMakerProfile from '../hooks/useMakerProfile'

const CARD = 'h-full text-left [&>h3]:text-text-primary!'
const GRID = 'grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4'
const HEADING = 'm-0 mb-3 text-left font-code text-xl font-extrabold'

const MakerModule = () => {
  const { maker, onBack } = useMakerProfile()

  if (!maker) return <Navigate to={mapRoutes.team} replace />

  return (
    <div className="min-h-svh w-full bg-[var(--color-bg)] px-4 py-3 pb-20 font-mono text-text-secondary md:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div>
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            onClick={onBack}
          >
            {maker.back}
          </Button>
        </div>

        <header>
          <h1 className="m-0 mb-3 text-left text-[2.25rem] leading-tight normal-case text-text-primary">
            {maker.title}
          </h1>
          <p className="m-0 max-w-3xl text-base">{maker.intro}</p>
        </header>

        <section aria-labelledby="maker-areas">
          <h2 id="maker-areas" className={HEADING}>
            {maker.areasHeading}
          </h2>
          <div className={GRID}>
            {maker.areas.map((area) => (
              <BasicCard key={area.title} title={area.title} className={CARD}>
                <p className="m-0 mb-3 text-sm">{area.description}</p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {area.skills.map((skill) => (
                    <li key={skill}>
                      <Badge variant="pink" size="sm">
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </BasicCard>
            ))}
          </div>
        </section>

        <section aria-labelledby="maker-projects">
          <h2 id="maker-projects" className={HEADING}>
            {maker.projectsHeading}
          </h2>
          <div className={GRID}>
            {maker.projects.map((project) => (
              <BasicCard
                key={project.title}
                title={project.title}
                className={CARD}
              >
                <p className="m-0 mb-3 text-sm">{project.description}</p>
                <p className="m-0 mb-3 text-xs text-text-muted">
                  {project.techStack.join(' · ')}
                </p>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 text-sm font-semibold text-primary"
                  >
                    {maker.repoAction}
                  </a>
                )}
              </BasicCard>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="maker-next"
          className="rounded-xl border border-border bg-surface p-5"
        >
          <h2 id="maker-next" className={HEADING}>
            {maker.nextHeading}
          </h2>
          <p className="m-0 text-sm">{maker.nextText}</p>
        </section>
      </div>
    </div>
  )
}

export default MakerModule
