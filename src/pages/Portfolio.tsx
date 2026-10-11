import React from 'react'
import ImageCard from '../components/ImageCard/ImageCard'
import TextCard from '../components/TextCard/TextCard'
import '../styles/Home.css'

const Portfolio: React.FC = () => {
    const projects = [
        {
            title: 'Creative Workspace',
            tags: ['CREATIVE', 'REACT'],
            img: '/images/creative_workspace.jpg',
            desc: 'Interactive creative studio workspace environment.'
        },
        {
            title: 'Developer Workstation',
            tags: ['REACT', 'NODE.JS'],
            img: '/images/pink_setup_desk.jpg',
            desc: 'High-performance multi-screen coding cockpit.'
        },
        {
            title: 'Cyberpunk Game Project',
            tags: ['REACT', 'UNREAL ENGINE'],
            img: '/images/cyberpunk_unreal.jpg',
            desc: 'Real-time Unreal Engine integration and shaders.'
        },
        {
            title: 'Pink Bunny Brand System',
            tags: ['LIVE CODE', 'GIT REPOS'],
            img: '/images/LOGOPink Bunny.png',
            desc: 'Design tokens and corporate styling architecture.'
        }
    ];

    return (
        <section className="section portfolio">
            <div className="container">
                <h2>Projects Portfolio</h2>
                <div className="gallery-grid">
                    {projects.map((proj, idx) => (
                        <div key={idx} className="gallery-item">
                            <img
                                src={proj.img}
                                alt={proj.title}
                                style={{
                                    objectFit: proj.img.endsWith('.png') ? 'contain' : 'cover',
                                    background: proj.img.endsWith('.png') ? '#0a0a0c' : undefined,
                                }}
                            />
                            <div className="gallery-item-info">
                                <h3>{proj.title}</h3>
                                <p>{proj.desc}</p>
                                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                                    {proj.tags.map((t, i) => (
                                        <span
                                            key={i}
                                            style={{
                                                background: '#ff69b4',
                                                color: '#000000',
                                                padding: '2px 8px',
                                                borderRadius: '4px',
                                                fontSize: '0.75rem',
                                                fontWeight: 'bold',
                                            }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio