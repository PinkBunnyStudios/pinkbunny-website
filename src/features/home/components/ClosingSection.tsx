import { Link } from 'react-router'
import useTranslations from '~/shared/hooks/useTranslations'
import { mapRoutes } from '~/shared/routes/routesMap'
import { CARD, HEADING, PRIMARY_LINK, SECTION, TEXT } from './home.styles'

/** Preguntas frecuentes y llamada final a contacto. */
const ClosingSection = () => {
  const t = useTranslations().home

  return (
    <section className={SECTION}>
      <h2 className={HEADING}>{t.faqHeading}</h2>
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        {t.faq.map((item) => (
          <details key={item.question} className={CARD}>
            <summary className="cursor-pointer font-bold text-text-primary">
              {item.question}
            </summary>
            <p className={`${TEXT} mt-3`}>{item.answer}</p>
          </details>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-primary bg-surface p-8 text-center">
        <h2 className={`${HEADING} mb-3`}>{t.closingHeading}</h2>
        <p className={`${TEXT} mb-6`}>{t.closingText}</p>
        <Link to={mapRoutes.contact} className={PRIMARY_LINK}>
          {t.primaryCta}
        </Link>
      </div>
    </section>
  )
}

export default ClosingSection
