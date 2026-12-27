import { Link } from 'react-router'
import useTranslations from '~/shared/hooks/useTranslations'
import { mapRoutes } from '~/shared/routes/routesMap'
import {
  CARD,
  CARD_TITLE,
  HEADING,
  SECONDARY_LINK,
  SECTION,
  TEXT,
} from './home.styles'

const WorkSection = () => {
  const t = useTranslations().home

  return (
    <section id="work" className={SECTION}>
      <h2 className={`${HEADING} mb-2`}>{t.workHeading}</h2>
      <p className={`${TEXT} mb-6 text-center`}>{t.workNote}</p>
      <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-1">
        {t.work.map((project) => (
          <article key={project.title} className={CARD}>
            <h3 className={`${CARD_TITLE} mb-4`}>{project.title}</h3>
            <dl className="m-0 flex flex-col gap-3">
              {(['problem', 'solution', 'result'] as const).map((key) => (
                <div key={key}>
                  <dt className="text-xs font-bold tracking-wider text-primary uppercase">
                    {t.labels[key]}
                  </dt>
                  <dd className={TEXT}>{project[key]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Link to={mapRoutes.portfolio} className={SECONDARY_LINK}>
          {t.workLink}
        </Link>
      </div>
    </section>
  )
}

export default WorkSection
