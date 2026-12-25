import React from 'react'
import { Banner, BasicCard, Button, Image, useOptionalI18n } from '@pinkbunny/design-system'
import { SITE_TRANSLATIONS } from '../i18n/siteTranslations'
import '../styles/Home.css'

const SERVICE_MEDIA = [
  {
    src: '/images/pink_setup_desk.jpg',
    alt: 'Developer Setup',
    fit: 'cover' as const,
    className: '',
  },
  {
    src: '/images/creative_workspace.jpg',
    alt: 'Creative Workspace',
    fit: 'cover' as const,
    className: '',
  },
  {
    src: '/images/LOGOPink_Bunny.svg',
    alt: 'Brand Logo',
    fit: 'contain' as const,
    className: 'bg-[var(--color-bg)] p-3',
  },
]

const Home: React.FC = () => {
  const i18n = useOptionalI18n()
  const t = SITE_TRANSLATIONS[i18n?.locale ?? 'en'].home

  const handleExploreClick = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex w-full flex-col justify-center gap-10 py-8">
      {/* Intro Section */}
      <section id="home" className="section intro">
        <div className="container">
          <Banner
            src="/images/BANNERPink_Bunny.svg"
            lightSrc="/images/BANNERPink_Bunny.svg"
            alt={t.heroTitle}
            variant="compact"
            overlay={false}
            className="mx-auto mb-3 max-w-xl border-0 bg-transparent min-h-0 p-1"
          />
          <p style={{ fontSize: '0.95rem', color: 'var(--color-text-secondary)', maxWidth: '820px', margin: '0 auto 14px auto' }}>
            {t.heroTagline}
          </p>
          <Button variant="primary" size="md" onClick={handleExploreClick}>
            {t.exploreCta}
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services">
        <div className="container">
          <h2>{t.servicesHeading}</h2>
          <div className="gallery-grid">
            {t.services.map((service, idx) => {
              const media = SERVICE_MEDIA[idx]
              return (
                <BasicCard
                  key={service.title}
                  title={service.title}
                  border="animated"
                  className="text-left"
                >
                  <div className="flex flex-col gap-3">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      aspectRatio="16/9"
                      fit={media.fit}
                      rounded="md"
                      bordered={false}
                      className={media.className}
                    />
                    <p className="m-0 text-sm text-[var(--color-text-secondary)]">
                      {service.description}
                    </p>
                  </div>
                </BasicCard>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
