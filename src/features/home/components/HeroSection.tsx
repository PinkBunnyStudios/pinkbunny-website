import { Banner } from '@pinkbunny/design-system'
import { Link } from 'react-router'
import useTranslations from '~/shared/hooks/useTranslations'
import { mapRoutes } from '~/shared/routes/routesMap'
import { PRIMARY_LINK, SECONDARY_LINK, SECTION } from './home.styles'

const HeroSection = () => {
  const t = useTranslations().home

  return (
    <section className={`${SECTION} pt-6 text-center`}>
      <Banner
        src="/images/BANNERPink_Bunny.svg"
        lightSrc="/images/BANNERPink_Bunny_light.svg"
        alt={t.heroTitle}
        variant="compact"
        overlay={false}
        className="mx-auto mb-4 max-w-md border-0 bg-transparent min-h-0 p-1"
      />
      <h1 className="m-0 mx-auto mb-4 max-w-3xl text-center font-title text-3xl leading-tight font-extrabold normal-case text-text-primary md:text-5xl">
        {t.headline}
      </h1>
      <p className="m-0 mx-auto mb-6 max-w-2xl text-base text-text-secondary">
        {t.heroTagline}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to={mapRoutes.contact} className={PRIMARY_LINK}>
          {t.primaryCta}
        </Link>
        <a href="#work" className={SECONDARY_LINK}>
          {t.secondaryCta}
        </a>
      </div>
    </section>
  )
}

export default HeroSection
