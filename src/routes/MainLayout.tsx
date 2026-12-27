import { Configuration, useI18n, useTheme } from '@pinkbunny/design-system'
import { useEffect } from 'react'
import { Outlet, useLocation, useMatch, useNavigate } from 'react-router'
import NotFoundModule from '~/features/not-found/pages/NotFoundModule'
import { getCaseBySlug } from '~/features/portfolio/data/cases.data'
import { getTeamMemberBySlug } from '~/features/team/data/team.data'
import AnimatedGridBackground from '~/shared/components/AnimatedGridBackground/AnimatedGridBackground'
import Footer from '~/shared/components/Footer/Footer'
import Header from '~/shared/components/Header/Header'
import useDocumentTitle from '~/shared/hooks/useDocumentTitle'
import useTranslations from '~/shared/hooks/useTranslations'
import { mapRoutes, type NavPageKey } from '~/shared/routes/routesMap'

const getActivePage = (pathname: string): NavPageKey => {
  if (pathname.startsWith(mapRoutes.portfolio)) return 'portfolio'
  if (pathname.startsWith(mapRoutes.team)) return 'team'
  if (pathname.startsWith(mapRoutes.contact)) return 'contact'
  return 'home'
}

const MainLayoutContent = ({ isProfileView }: { isProfileView: boolean }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { locale, setLocale } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const caseSlug = useMatch(mapRoutes.portfolioCase)?.params.slug
  const study = caseSlug ? getCaseBySlug(caseSlug) : undefined
  const t = useTranslations()
  const activePage = getActivePage(pathname)

  useDocumentTitle(
    study
      ? `PinkBunnyStudios | ${study.text[locale === 'es' ? 'es' : 'en'].title}`
      : t.titles[activePage],
  )

  // Cada página nueva empieza arriba, no donde quedó la anterior.
  useEffect(() => {
    document.documentElement.scrollTop = 0
  }, [pathname])

  return (
    <div className="relative flex min-h-svh flex-col bg-[var(--color-bg)]">
      <AnimatedGridBackground />

      {/* Sin menú en el perfil de un miembro */}
      {!isProfileView && (
        <Header
          activePage={activePage}
          onNavigate={(page) => navigate(mapRoutes[page])}
        />
      )}

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col justify-center">
          <Outlet />
        </main>
        {!isProfileView && (
          <div className="px-4 pt-10 pb-20">
            <Footer copyrightName="PinkBunnyStudios" />
          </div>
        )}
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

const MainLayout = () => {
  const profile = useMatch(mapRoutes.teamProfile)?.params.slug
  const maker = useMatch(mapRoutes.teamMaker)?.params.slug
  const match = profile ?? maker
  // Slug antiguo: AppRoutes lo redirige.
  const slug = match === 'hector-balam' ? 'hector-balan' : match
  const isProfileView = slug !== undefined

  // Un perfil inexistente muestra el 404 completo, sin layout.
  if (isProfileView && !getTeamMemberBySlug(slug)) return <NotFoundModule />

  return <MainLayoutContent isProfileView={isProfileView} />
}

export default MainLayout
