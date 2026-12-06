import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Team from './pages/Team'
import TeamProfile from './pages/TeamProfile'
import { getTeamMemberBySlug } from './data/team'
import './styles/corporate_style.css'

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'portfolio' | 'team'>('home')
  const [selectedMemberSlug, setSelectedMemberSlug] = useState<string | null>(null)

  const handleNavigation = (item: string) => {
    const normalized = item.toLowerCase()
    setSelectedMemberSlug(null)
    if (normalized === 'portfolio') {
      setCurrentPage('portfolio')
    } else if (normalized === 'the team' || normalized === 'team') {
      setCurrentPage('team')
    } else {
      setCurrentPage('home')
    }
  }

  const selectedMember = selectedMemberSlug
    ? getTeamMemberBySlug(selectedMemberSlug)
    : undefined

  const isProfileView = currentPage === 'team' && selectedMember !== undefined
  const isViewportLocked = currentPage === 'portfolio' || isProfileView

  return (
    <div
      className={`app-container flex flex-col bg-black ${
        isViewportLocked
          ? 'min-h-screen xl:h-dvh xl:overflow-hidden'
          : 'min-h-screen'
      }`}
    >
      {/* Corporate Header component (hidden on TeamProfile) */}
      {!isProfileView && (
        <Header
          logoText="PinkBunnyStudios"
          menuItems={['Home', 'Services', 'Portfolio', 'The Team', 'Skills']}
          onNavigate={handleNavigation}
          activePage={currentPage}
        />
      )}

      <main
        className={`flex-1 ${
          isViewportLocked ? 'xl:min-h-0 xl:overflow-hidden' : ''
        }`}
      >
        {currentPage === 'home' && <Home />}
        {currentPage === 'portfolio' && <Portfolio />}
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