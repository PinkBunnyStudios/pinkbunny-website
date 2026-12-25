import React, { useState } from 'react'
import {
  Configuration,
  EmptyState,
  ErrorPage404,
  I18nProvider,
  ThemeProvider,
  useI18n,
  useTheme,
} from '@pinkbunny/design-system'
import Header, { type NavPageKey } from './components/Header/Header'
import AnimatedGridBackground from './components/AnimatedGridBackground/AnimatedGridBackground'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Team from './pages/Team'
import TeamProfile from './pages/TeamProfile'
import { getTeamMemberBySlug } from './data/team'
import { SITE_TRANSLATIONS } from './i18n/siteTranslations'
import './styles/corporate_style.css'

interface RouteState {
  page: NavPageKey
  memberSlug: string | null
  isNotFound: boolean
}

const PAGE_PATHS: Record<NavPageKey, string> = {
  home: '/',
  portfolio: '/portfolio',
  team: '/team',
  contact: '/contact',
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

function AppShell() {
  const { locale, setLocale } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const t = SITE_TRANSLATIONS[locale]

  const initialRoute =
    typeof window === 'undefined'
      ? { page: 'home' as NavPageKey, memberSlug: null, isNotFound: false }
      : parseRoute(window.location.pathname)

  const [currentPage, setCurrentPage] = useState<NavPageKey>(initialRoute.page)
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
      document.title = isNotFound ? t.titles.notFound : t.titles[currentPage]
    }
  }, [currentPage, isNotFound, t])

  const navigateTo = (page: NavPageKey, memberSlug: string | null = null) => {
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
        actionLabel={t.notFound.actionLabel}
        onAction={() => {
          navigateTo('home')
        }}
      />
    )
  }

  const selectedMember = selectedMemberSlug
    ? getTeamMemberBySlug(selectedMemberSlug)
    : undefined

  const isProfileView = currentPage === 'team' && selectedMember !== undefined

  return (
    <div className="app-container relative flex min-h-svh flex-col bg-[var(--color-bg)] md:flex-row">
      <AnimatedGridBackground />

      {/* Vertical Sidebar Navigation + Configuration (hidden on TeamProfile) */}
      {!isProfileView && (
        <div className="relative z-20 shrink-0">
          <Header
            activePage={currentPage}
            onNavigate={(page) => navigateTo(page)}
          />
        </div>
      )}

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col justify-center">
          {currentPage === 'home' && <Home />}
          {currentPage === 'portfolio' && <Portfolio />}
          {currentPage === 'contact' && (
            <section
              className="flex h-full min-h-[60svh] w-full items-center justify-center px-6 py-12"
              aria-label={t.nav.contact}
            >
              <div className="w-full max-w-xl">
                <EmptyState
                  title={t.contact.title}
                  message={t.contact.message}
                  actionLabel={t.contact.actionLabel}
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
      </div>

      <div className="fixed right-4 bottom-4 z-40">
        <Configuration
          theme={theme}
          onToggleTheme={toggleTheme}
          language={locale}
          onChangeLanguage={setLocale}
          languages={['en', 'es']}
          placement="top-end"
        />
      </div>
    </div>
  )
}

function App() {
  return (
    <I18nProvider defaultLocale="en">
      <ThemeProvider defaultTheme="dark">
        <AppShell />
      </ThemeProvider>
    </I18nProvider>
  )
}

export default App
