import React from 'react'
import { BasicCard, Button, Image } from '@pinkbunny/design-system'
import GitLabGraph from '../components/GitLabGraph/GitLabGraph'
import '../styles/Home.css'

const SERVICES = [
  {
    title: 'Creative Engineering',
    src: '/images/pink_setup_desk.jpg',
    alt: 'Developer Setup',
    fit: 'cover' as const,
    className: '',
    description:
      'Aesthetics and engineering coexisting harmoniously in every software layer.',
  },
  {
    title: 'Visual Design',
    src: '/images/creative_workspace.jpg',
    alt: 'Creative Workspace',
    fit: 'cover' as const,
    className: '',
    description:
      'Distinctive brand identities and high-impact UI/UX architectures.',
  },
  {
    title: 'Brand Identity',
    src: '/images/LOGOPink_Bunny.svg',
    alt: 'Brand Logo',
    fit: 'contain' as const,
    className: 'bg-[#0a0a0f] p-3',
    description:
      'Authentic and unapologetic cyberpunk and neon brand foundations.',
  },
]

const Home: React.FC = () => {
  const mockCommits = [4, 8, 15, 16, 23, 42, 8, 5, 12, 19, 25, 30, 14, 4];

  const handleExploreClick = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="homepage-wrapper flex h-full flex-col justify-between overflow-hidden">
      {/* Intro Section */}
      <section id="home" className="section intro">
        <div className="container">
          <h1 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.6rem)', marginBottom: '10px' }}>PinkBunnyStudios</h1>
          <p style={{ fontSize: '0.95rem', color: '#e2e4ec', maxWidth: '820px', margin: '0 auto 14px auto' }}>
            Innovation with a touch of Pink. We bridge the gap between creative visual artistry and complex technological execution.
          </p>
          <Button variant="primary" size="md" onClick={handleExploreClick}>
            EXPLORE SERVICES
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services">
        <div className="container">
          <h2>Our Services &amp; Story</h2>
          <div className="gallery-grid">
            {SERVICES.map((service) => (
              <BasicCard
                key={service.title}
                title={service.title}
                className="text-left"
              >
                <div className="flex flex-col gap-3">
                  <Image
                    src={service.src}
                    alt={service.alt}
                    aspectRatio="16/9"
                    fit={service.fit}
                    rounded="md"
                    bordered={false}
                    className={service.className}
                  />
                  <p className="m-0 text-sm text-[var(--color-text-secondary)]">
                    {service.description}
                  </p>
                </div>
              </BasicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section contact">
        <div className="container">
          <h2 style={{ fontSize: '1.35rem', marginBottom: '12px' }}>Skills &amp; Contributions</h2>
          <div style={{ width: '100%', maxWidth: '1120px', margin: '0 auto' }}>
            <GitLabGraph title="Commit Activity Dashboard" dataPoints={mockCommits} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
