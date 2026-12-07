import React from 'react'
import { Image } from '@pinkbunny/design-system'
import GitLabGraph from '../components/GitLabGraph/GitLabGraph'
import '../styles/Home.css'

const Home: React.FC = () => {
  const mockCommits = [4, 8, 15, 16, 23, 42, 8, 5, 12, 19, 25, 30, 14, 4];

  return (
    <div className="homepage-wrapper flex h-full flex-col justify-between overflow-hidden">
      {/* Intro Section */}
      <section id="home" className="section intro">
        <div className="container">
          <h1 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.6rem)', marginBottom: '10px' }}>PinkBunnyStudios</h1>
          <p style={{ fontSize: '0.95rem', color: '#e2e4ec', maxWidth: '820px', margin: '0 auto 14px auto' }}>
            Innovation with a touch of Pink. We bridge the gap between creative visual artistry and complex technological execution.
          </p>
          <a href="#services" className="btn-primary" style={{ marginTop: '4px', padding: '10px 22px' }}>
            EXPLORE SERVICES
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services">
        <div className="container">
          <h2>Our Services &amp; Story</h2>
          <div className="gallery-grid">
            <div className="gallery-item">
              <Image
                src="/images/pink_setup_desk.jpg"
                alt="Developer Setup"
                aspectRatio="16/9"
                fit="cover"
                rounded="none"
                bordered={false}
              />
              <div className="gallery-item-info">
                <h3>Creative Engineering</h3>
                <p>Aesthetics and engineering coexisting harmoniously in every software layer.</p>
              </div>
            </div>
            <div className="gallery-item">
              <Image
                src="/images/creative_workspace.jpg"
                alt="Creative Workspace"
                aspectRatio="16/9"
                fit="cover"
                rounded="none"
                bordered={false}
              />
              <div className="gallery-item-info">
                <h3>Visual Design</h3>
                <p>Distinctive brand identities and high-impact UI/UX architectures.</p>
              </div>
            </div>
            <div className="gallery-item">
              <Image
                src="/images/LOGOPink_Bunny.svg"
                alt="Brand Logo"
                aspectRatio="16/9"
                fit="contain"
                rounded="none"
                bordered={false}
                className="bg-[#0a0a0f] p-3"
              />
              <div className="gallery-item-info">
                <h3>Brand Identity</h3>
                <p>Authentic and unapologetic cyberpunk and neon brand foundations.</p>
              </div>
            </div>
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