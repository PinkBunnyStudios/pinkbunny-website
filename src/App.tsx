import { useState } from 'react'
import { EmptyState, ErrorPage404 } from '@pinkbunny/design-system'
import '@pinkbunny/design-system/styles.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import AnimatedGridBackground from './components/AnimatedGridBackground/AnimatedGridBackground'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Team from './pages/Team'
import TeamProfile from './pages/TeamProfile'
import { getTeamMemberBySlug } from './data/team'
import './styles/corporate_style.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio' | 'team' | 'contact'>('home')
  const [selectedMemberSlug, setSelectedMemberSlug] = useState<string | null>(null)
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false
    return !['/', '/index.html'].includes(window.location.pathname)
  })

  if (isNotFound) {
    return (
      <ErrorPage404
        actionLabel="Return Home"
        onAction={() => {
          window.history.replaceState(null, '', '/')
          setIsNotFound(false)
          setCurrentPage('home')
        }}
      />
    )
  }

  const handleNavigation = (item: string) => {
    const normalized = item.toLowerCase()
    setSelectedMemberSlug(null)
    if (normalized === 'portfolio') {
      setCurrentPage('portfolio')
    } else if (normalized === 'the team' || normalized === 'team') {
      setCurrentPage('team')
    } else if (normalized === 'contact us' || normalized === 'contact') {
      setCurrentPage('contact')
    } else {
      setCurrentPage('home')
    }
  }

  const selectedMember = selectedMemberSlug
    ? getTeamMemberBySlug(selectedMemberSlug)
    : undefined

  const isProfileView = currentPage === 'team' && selectedMember !== undefined
  const isViewportLocked = currentPage === 'portfolio' || currentPage === 'home'

  return (
    <div
      className={`app-container relative flex flex-col bg-[var(--color-bg)] min-h-svh ${
        isViewportLocked ? 'team-profile-app-locked' : ''
      }`}
    >
      <AnimatedGridBackground />

      {/* Corporate Header component (hidden on TeamProfile) */}
      {!isProfileView && (
        <div className="relative z-10">
          <Header
            logoText="PinkBunnyStudios"
            menuItems={['Home', 'Portfolio', 'The Team', 'Contact Us']}
            onNavigate={handleNavigation}
            activePage={currentPage}
          />
        </div>
      )}

      <main
        className={`relative z-10 flex-1 min-h-0 min-w-0 ${
          isViewportLocked ? 'team-profile-main-locked' : ''
        }`}
      >
        {currentPage === 'home' && <Home />}
        {currentPage === 'portfolio' && <Portfolio />}
        {currentPage === 'contact' && (
          <section
            className="flex h-full min-h-[60svh] w-full items-center justify-center px-6 py-12"
            aria-label="Contact Us"
          >
            <div className="w-full max-w-xl">
              <EmptyState
                title="Contact PinkBunnyStudios"
                message="Ready to collaborate on web platforms, Web3 architecture, or AI tooling? Reach out to our engineering team."
                actionLabel="Email Our Team"
                onAction={() => {
                  window.location.href = 'mailto:contact@pinkbunnystudios.com'
                }}
              />
            </div>
          </section>
        )}
        {currentPage === 'team' &&
          (selectedMember ? (
            <TeamProfile
              member={selectedMember}
              onBack={() => setSelectedMemberSlug(null)}
            />
          ) : (
            <Team onSelectMember={setSelectedMemberSlug} />
          ))}
      </main>

      {/* Global Corporate Footer component (hidden on TeamProfile) */}
      {!isProfileView && (
        <div className="relative z-10">
          <Footer copyrightName="PinkBunnyStudios" />
        </div>
      )}
    </div>
  )
}

export default App