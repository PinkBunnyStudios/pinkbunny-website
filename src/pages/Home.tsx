import React from 'react'
import TextCard from '../components/TextCard/TextCard'
import ImageCard from '../components/ImageCard/ImageCard'
import GitLabGraph from '../components/GitLabGraph/GitLabGraph'
import '../styles/Home.css'

const Home: React.FC = () => {
  const mockCommits = [4, 8, 15, 16, 23, 42, 8, 5, 12, 19, 25, 30, 14, 4];

  return (
    <div className="homepage-wrapper">
      {/* Intro Section */}
      <section id="home" className="section intro">
        <div className="container">
          <h1>PinkBunnyStudios</h1>
          <p style={{ fontSize: '1.2em', color: '#f0f0f0', maxWidth: '820px', margin: '0 auto 25px auto' }}>
            Innovation with a touch of Pink. We bridge the gap between creative visual artistry and complex technological execution.
          </p>
          <a href="#services" className="btn-primary">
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
              <img src="/images/pink_setup_desk.jpg" alt="Developer Setup" />
              <div className="gallery-item-info">
                <h3>Creative Engineering</h3>
                <p>Aesthetics and engineering coexisting harmoniously in every software layer.</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/creative_workspace.jpg" alt="Creative Workspace" />
              <div className="gallery-item-info">
                <h3>Visual Design</h3>
                <p>Distinctive brand identities and high-impact UI/UX architectures.</p>
              </div>
            </div>
            <div className="gallery-item">
              <img
                src="/images/LOGOPink Bunny.png"
                alt="Brand Logo"
                style={{ objectFit: 'contain', background: '#0a0a0c', padding: '10px' }}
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
          <h2>Skills &amp; Contributions</h2>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <GitLabGraph title="Commit Activity Dashboard" dataPoints={mockCommits} />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home