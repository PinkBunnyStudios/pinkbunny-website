import { useState } from 'react';
import {
  Image,
  Navbar,
  useI18n,
  type NavbarItem,
} from '@pinkbunny/design-system';
import {
  Home as HomeIcon,
  LayoutGrid,
  Mail,
  Users,
} from 'lucide-react';
import { SITE_TRANSLATIONS } from '../../i18n/siteTranslations';
import Footer from '../Footer/Footer';
import './Header.css';

export type NavPageKey = 'home' | 'portfolio' | 'team' | 'contact';

interface HeaderProps {
  activePage: NavPageKey;
  onNavigate: (page: NavPageKey) => void;
}

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const { locale } = useI18n();
  const t = SITE_TRANSLATIONS[locale];
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems: NavbarItem<NavPageKey>[] = [
    { id: 'home', label: t.nav.home, Icon: HomeIcon },
    { id: 'portfolio', label: t.nav.portfolio, Icon: LayoutGrid },
    { id: 'team', label: t.nav.team, Icon: Users },
    { id: 'contact', label: t.nav.contact, Icon: Mail },
  ];

  return (
    <aside
      aria-label={t.nav.ariaLabel}
      className={`header-sidebar flex w-full shrink-0 flex-col border-b border-border bg-bg-alt transition-[width,border-color] duration-200 hover:border-primary/60 md:sticky md:top-0 md:h-svh md:border-r md:border-b-0 ${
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
        header={
          <div className="flex items-center gap-2">
            <Image
              src="/images/LOGOPink_Bunny.svg"
              alt="Pink Bunny Studios"
              fit="contain"
              rounded="none"
              bordered={false}
              className="h-9 w-9 !bg-transparent"
            />
          </div>
        }
        footer={!isCollapsed ? <Footer copyrightName="PinkBunnyStudios" /> : undefined}
      />
    </aside>
  );
}
