import React, { useState } from 'react'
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

type PageKey = 'home' | 'portfolio' | 'team' | 'contact'

interface RouteState {
  page: PageKey
  memberSlug: string | null
  isNotFound: boolean
}

const PAGE_PATHS: Record<PageKey, string> = {
  home: '/',
  portfolio: '/portfolio',
  team: '/team',
  contact: '/contact',
}

const PAGE_TITLES: Record<PageKey, string> = {
  home: 'PinkBunnyStudios | Home',
  portfolio: 'PinkBunnyStudios | Portfolio',
  team: 'PinkBunnyStudios | The Team',
  contact: 'PinkBunnyStudios | Contact Us',
}

function parseRoute(pathname: string): RouteState {
  const normalized = pathname.replace(/\/+$/, '') || '/'

  if (normalized === '/' || normalized === '/index.html') {
    return { page: 'home', memberSlug: null, isNotFound: false }
  }
  if (normalized === '/portfolio') {
    return { page: 'portfolio', memberSlug: null, isNotFound: false }
  }
  if (normalized === '/contact') {
    return { page: 'contact', memberSlug: null, isNotFound: false }
  }
  if (normalized === '/team') {
    return { page: 'team', memberSlug: null, isNotFound: false }
  }
  if (normalized.startsWith('/team/')) {
    const slug = decodeURIComponent(normalized.slice('/team/'.length))
    const member = getTeamMemberBySlug(slug)
    if (member) {
      return { page: 'team', memberSlug: member.slug, isNotFound: false }
    }
  }

  return { page: 'home', memberSlug: null, isNotFound: true }
}

function App() {
  const initialRoute =
    typeof window === 'undefined'
      ? { page: 'home' as PageKey, memberSlug: null, isNotFound: false }
      : parseRoute(window.location.pathname)

  const [currentPage, setCurrentPage] = useState<PageKey>(initialRoute.page)
  const [selectedMemberSlug, setSelectedMemberSlug] = useState<string | null>(
    initialRoute.memberSlug,
  )
  const [isNotFound, setIsNotFound] = useState(initialRoute.isNotFound)

  React.useEffect(() => {
    const handlePopState = () => {
      const next = parseRoute(window.location.pathname)
      setCurrentPage(next.page)
      setSelectedMemberSlug(next.memberSlug)
      setIsNotFound(next.isNotFound)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = isNotFound
        ? 'PinkBunnyStudios | 404'
        : PAGE_TITLES[currentPage]
    }
  }, [currentPage, isNotFound])

  const navigateTo = (page: PageKey, memberSlug: string | null = null) => {
    const targetPath =
      page === 'team' && memberSlug
        ? `/team/${encodeURIComponent(memberSlug)}`
        : PAGE_PATHS[page]
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath)
    }
    setIsNotFound(false)
    setCurrentPage(page)
    setSelectedMemberSlug(memberSlug)
  }

  if (isNotFound) {
    return (
      <ErrorPage404
        actionLabel="Return Home"
        onAction={() => {
          navigateTo('home')
        }}
      />
    )
  }

  const handleNavigation = (item: string) => {
    const normalized = item.toLowerCase()
    if (normalized === 'portfolio') {
      navigateTo('portfolio')
    } else if (normalized === 'the team' || normalized === 'team') {
      navigateTo('team')
    } else if (normalized === 'contact us' || normalized === 'contact') {
      navigateTo('contact')
    } else {
      navigateTo('home')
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
              onBack={() => navigateTo('team')}
            />
          ) : (
            <Team onSelectMember={(slug) => navigateTo('team', slug)} />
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