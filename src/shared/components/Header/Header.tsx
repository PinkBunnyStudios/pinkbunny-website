import { useState } from 'react'
import { Image, Navbar, type NavbarItem } from '@pinkbunny/design-system'
import { Home as HomeIcon, LayoutGrid, Mail, Users } from 'lucide-react'
import useIsMobile from '~/shared/hooks/useIsMobile'
import useTranslations from '~/shared/hooks/useTranslations'
import type { NavPageKey } from '~/shared/routes/routesMap'
import Footer from '../Footer/Footer'

interface HeaderProps {
  activePage: NavPageKey
  onNavigate: (page: NavPageKey) => void
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const t = useTranslations()
  const isMobile = useIsMobile()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const navItems: NavbarItem<NavPageKey>[] = [
    { id: 'home', label: t.nav.home, Icon: HomeIcon },
    { id: 'portfolio', label: t.nav.portfolio, Icon: LayoutGrid },
    { id: 'team', label: t.nav.team, Icon: Users },
    { id: 'contact', label: t.nav.contact, Icon: Mail },
  ]

  const logo = (
    <Image
      src="/images/LOGOPink_Bunny.svg"
      alt="Pink Bunny Studios"
      fit="contain"
      rounded="none"
      bordered={false}
      className="h-9 w-9 !bg-transparent"
    />
  )

  // En móvil: barra superior compacta. El pie lo pinta MainLayout al final.
  if (isMobile) {
    return (
      <header className="flex w-full flex-col items-center gap-2 border-b border-border bg-bg-alt px-2 py-2">
        {logo}
        {/* Menú propio: el horizontal del design system recorta las etiquetas. */}
        <nav aria-label={t.nav.ariaLabel} className="grid w-full grid-cols-4">
          {navItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={id === activePage ? 'page' : undefined}
              onClick={() => onNavigate(id)}
              className={`flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 border-b-2 px-1 py-1 text-[11px] leading-tight font-semibold ${
                id === activePage
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-primary'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </nav>
      </header>
    )
  }

  return (
    <aside
      aria-label={t.nav.ariaLabel}
      className={`flex w-full shrink-0 flex-col border-b border-border bg-bg-alt transition-[width,border-color] duration-200 hover:border-primary/60 md:sticky md:top-0 md:h-svh md:border-r md:border-b-0 ${
        isCollapsed ? 'md:w-20' : 'md:w-64'
      }`}
    >
      <Navbar<NavPageKey>
        items={navItems}
        activeId={activePage}
        onSelect={(id) => onNavigate(id)}
        collapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        orientation="vertical"
        ariaLabel={t.nav.ariaLabel}
        header={<div className="flex items-center gap-2">{logo}</div>}
        footer={
          !isCollapsed ? <Footer copyrightName="PinkBunnyStudios" /> : undefined
        }
      />
    </aside>
  )
}
