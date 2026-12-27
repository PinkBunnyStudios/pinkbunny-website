import { Image } from '@pinkbunny/design-system'
import { Home as HomeIcon, LayoutGrid, Mail, Users } from 'lucide-react'
import useTranslations from '~/shared/hooks/useTranslations'
import type { NavPageKey } from '~/shared/routes/routesMap'

interface HeaderProps {
  activePage: NavPageKey
  onNavigate: (page: NavPageKey) => void
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const t = useTranslations()

  const navItems = [
    { id: 'home', label: t.nav.home, Icon: HomeIcon },
    { id: 'portfolio', label: t.nav.portfolio, Icon: LayoutGrid },
    { id: 'team', label: t.nav.team, Icon: Users },
    { id: 'contact', label: t.nav.contact, Icon: Mail },
  ] as const

  return (
    <header className="z-30 w-full md:sticky md:top-0 border-0 border-b border-solid border-border bg-bg-alt/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-2 max-md:flex-col max-md:gap-1 max-md:px-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 font-title text-base font-extrabold text-text-primary"
        >
          <Image
            src="/images/LOGOPink_Bunny.svg"
            alt=""
            fit="contain"
            rounded="none"
            bordered={false}
            className="h-9 w-9 !bg-transparent"
          />
          PinkBunnyStudios
        </button>

        <nav
          aria-label={t.nav.ariaLabel}
          className="flex gap-1 max-md:grid max-md:w-full max-md:grid-cols-4"
        >
          {navItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={id === activePage ? 'page' : undefined}
              onClick={() => onNavigate(id)}
              className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 border-0 border-b-2 border-solid bg-transparent px-3 text-sm font-semibold max-md:flex-col max-md:gap-1 max-md:px-1 max-md:text-[11px] max-md:leading-tight ${
                id === activePage
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-primary hover:text-primary'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="cursor-pointer rounded-lg border-0 bg-[#c2185b] px-4 py-2 text-xs font-bold text-white max-lg:hidden"
        >
          {t.home.primaryCta}
        </button>
      </div>
    </header>
  )
}
