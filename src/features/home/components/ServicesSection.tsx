import { Palette, Rocket, Sparkles } from 'lucide-react'
import useTranslations from '~/shared/hooks/useTranslations'
import { CARD, CARD_TITLE, HEADING, SECTION, TEXT } from './home.styles'

// Mismo orden que `home.services` en las traducciones.
const ICONS = [Rocket, Sparkles, Palette]

const ServicesSection = () => {
  const t = useTranslations().home

  return (
    <section className={SECTION}>
      <h2 className={HEADING}>{t.servicesHeading}</h2>
      <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-1">
        {t.services.map((service, index) => {
          const Icon = ICONS[index]
          return (
            <article key={service.title} className={CARD}>
              <Icon className="mb-3 h-7 w-7 text-primary" aria-hidden="true" />
              <h3 className={CARD_TITLE}>{service.title}</h3>
              <p className={`${TEXT} mb-3`}>{service.description}</p>
              <ul className="m-0 flex flex-col gap-1 pl-4 text-xs text-text-secondary marker:text-primary">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ServicesSection
