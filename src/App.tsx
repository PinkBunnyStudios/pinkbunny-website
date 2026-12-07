import { useState } from 'react'
import { ErrorPage404 } from '@pinkbunny/design-system'
import '@pinkbunny/design-system/styles.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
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
      className={`app-container flex flex-col bg-[#0a0a0f] min-h-svh ${
        isViewportLocked ? 'team-profile-app-locked' : ''
      }`}
    >
      {/* Corporate Header component (hidden on TeamProfile) */}
      {!isProfileView && (
        <Header
          logoText="PinkBunnyStudios"
          menuItems={['Home', 'Portfolio', 'The Team', 'Contact Us']}
          onNavigate={handleNavigation}
          activePage={currentPage}
        />
      )}

      <main
        className={`flex-1 min-h-0 min-w-0 ${
          isViewportLocked ? 'team-profile-main-locked' : ''
        }`}
      >
        {currentPage === 'home' && <Home />}
        {currentPage === 'portfolio' && <Portfolio />}
        {currentPage === 'contact' && (
          <section className="h-full min-h-[60svh] w-full bg-[#0a0a0f]" aria-label="Contact Us" />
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
      {!isProfileView && <Footer copyrightName="PinkBunnyStudios" />}
    </div>
  )
}

export default App