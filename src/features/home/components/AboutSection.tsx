import useTranslations from '~/shared/hooks/useTranslations'
import { CARD, SECTION } from './home.styles'

const AboutSection = () => {
  const t = useTranslations().home
  const statements = [
    { label: t.missionLabel, text: t.mission },
    { label: t.visionLabel, text: t.vision },
  ]

  return (
    <section className={SECTION}>
      <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
        {statements.map((statement) => (
          <article key={statement.label} className={CARD}>
            <h2 className="m-0 mb-2 text-left font-code text-xl font-extrabold normal-case text-primary">
              {statement.label}
            </h2>
            <p className="m-0 text-base leading-relaxed text-text-primary">
              {statement.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutSection
