import useTranslations from '~/shared/hooks/useTranslations'
import { CARD, CARD_TITLE, HEADING, SECTION, TEXT } from './home.styles'

const ProcessSection = () => {
  const t = useTranslations().home

  return (
    <section className={SECTION}>
      <h2 className={HEADING}>{t.processHeading}</h2>
      <ol className="m-0 grid list-none grid-cols-4 gap-4 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {t.steps.map((step, index) => (
          <li key={step.title} className={CARD}>
            <span
              className="mb-2 block font-code text-3xl font-extrabold text-primary"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className={CARD_TITLE}>{step.title}</h3>
            <p className={TEXT}>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default ProcessSection
