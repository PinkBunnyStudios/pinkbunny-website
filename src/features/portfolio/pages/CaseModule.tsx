import { Badge } from '@pinkbunny/design-system'
import { ArrowLeft } from 'lucide-react'
import { Link, Navigate } from 'react-router'
import useTranslations from '~/shared/hooks/useTranslations'
import { mapRoutes } from '~/shared/routes/routesMap'
import { projectCover } from '~/shared/utils/project-cover.utils'
import usePortfolio from '../hooks/usePortfolio'

const HEADING =
  'm-0 mb-2 text-left font-code text-lg font-extrabold normal-case text-primary'
const TEXT = 'm-0 text-base leading-relaxed text-text-secondary'

const CaseModule = () => {
  const t = useTranslations().portfolio
  const { current } = usePortfolio()

  if (!current) return <Navigate to={mapRoutes.portfolio} replace />

  return (
    <article className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10 text-left">
      <Link
        to={mapRoutes.portfolio}
        className="inline-flex items-center gap-2 self-start py-2 text-sm font-bold text-primary no-underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t.back}
      </Link>

      <header>
        <Badge variant="pink" size="sm">
          {t.status[current.status]}
        </Badge>
        <h1 className="m-0 mt-3 mb-2 text-left font-title text-3xl font-extrabold normal-case text-text-primary md:text-4xl">
          {current.title}
        </h1>
        <p className={TEXT}>{current.summary}</p>
      </header>

      <img
        src={projectCover(current.id)}
        alt=""
        className="aspect-video w-full rounded-xl object-cover"
      />

      <section>
        <h2 className={HEADING}>{t.problemHeading}</h2>
        <p className={TEXT}>{current.problem}</p>
      </section>
      <section>
        <h2 className={HEADING}>{t.solutionHeading}</h2>
        <p className={TEXT}>{current.solution}</p>
      </section>
      {current.steps && (
        <section>
          <h2 className={HEADING}>{t.stepsHeading}</h2>
          <ol
            className={`${TEXT} flex list-decimal flex-col gap-2 pl-5 marker:text-primary`}
          >
            {current.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      )}
      {current.example && (
        <aside className="rounded-xl border border-border bg-surface p-5">
          <h2 className={HEADING}>{t.exampleHeading}</h2>
          <p className={TEXT}>{current.example}</p>
        </aside>
      )}
      <section>
        <h2 className={HEADING}>{t.featuresHeading}</h2>
        <ul className={`${TEXT} list-disc pl-5 marker:text-primary`}>
          {current.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className={HEADING}>{t.techHeading}</h2>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {current.techStack.map((tech) => (
            <li key={tech}>
              <Badge variant="pink" size="sm">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
        {current.repoUrl && (
          <a
            href={current.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-bold text-primary"
          >
            {t.repoLabel}
          </a>
        )}
      </section>

      <div className="rounded-2xl border border-primary bg-surface p-6 text-center">
        <p className="m-0 mb-4 text-lg font-bold text-text-primary">
          {t.ctaText}
        </p>
        <Link
          to={mapRoutes.contact}
          className="inline-flex rounded-lg bg-[#c2185b] px-5 py-3 text-sm font-bold text-white no-underline"
        >
          {t.ctaLabel}
        </Link>
      </div>
    </article>
  )
}

export default CaseModule
