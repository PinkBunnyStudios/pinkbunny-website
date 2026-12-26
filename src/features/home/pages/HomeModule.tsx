import { Banner, BasicCard, Button, Image } from '@pinkbunny/design-system'
import useTranslations from '~/shared/hooks/useTranslations'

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

const HomeModule = () => {
  const t = useTranslations().home

  const handleExploreClick = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex w-full flex-col justify-center gap-10 py-8">
      {/* Intro Section */}
      <section
        id="home"
        className="py-[clamp(12px,1.8svh,24px)] text-center max-[769px]:py-10"
      >
        <div className="container mx-auto w-full grow px-6 py-3 text-center max-[769px]:p-[15px]">
          <Banner
            src="/images/BANNERPink_Bunny.svg"
            lightSrc="/images/BANNERPink_Bunny.svg"
            alt={t.heroTitle}
            variant="compact"
            overlay={false}
            className="mx-auto mb-3 max-w-xl border-0 bg-transparent min-h-0 p-1"
          />
          <p
            style={{
              fontSize: '0.95rem',
              color: 'var(--color-text-secondary)',
              maxWidth: '820px',
              margin: '0 auto 14px auto',
            }}
          >
            {t.heroTagline}
          </p>
          <Button variant="primary" size="md" onClick={handleExploreClick}>
            {t.exploreCta}
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="py-[clamp(12px,1.8svh,24px)] text-center max-[769px]:py-10"
      >
        <div className="container mx-auto w-full grow px-6 py-3 text-center max-[769px]:p-[15px]">
          <h2 className="light:text-white light:[text-shadow:0_2px_12px_rgba(0,0,0,0.22)]">
            {t.servicesHeading}
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-5 max-md:grid-cols-1">
            {t.services.map((service, idx) => {
              const media = SERVICE_MEDIA[idx]
              return (
                <BasicCard
                  key={service.title}
                  title={service.title}
                  border="animated"
                  className="text-left [&>h3]:text-text-primary!"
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

export default HomeModule
