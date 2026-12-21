import { Banner, Navbar, type NavbarItem } from '@pinkbunny/design-system';
import { Home as HomeIcon, LayoutGrid, Mail, Users } from 'lucide-react';
import './Header.css';

interface HeaderProps {
    logoText?: string;
    menuItems: string[];
    activePage: 'home' | 'portfolio' | 'team' | 'contact';
    onNavigate: (item: string) => void;
}

const NAV_ICONS: Record<string, NavbarItem['Icon']> = {
    home: HomeIcon,
    portfolio: LayoutGrid,
    team: Users,
    contact: Mail,
};

function toPageKey(item: string): string {
    const normalized = item.toLowerCase();
    if (normalized === 'the team') return 'team';
    if (normalized === 'contact us') return 'contact';
    return normalized;
}

export default function Header({ menuItems, activePage, onNavigate }: HeaderProps) {
    const navItems: NavbarItem[] = menuItems.map((item) => {
        const pageKey = toPageKey(item);
        return {
            id: pageKey,
            label: item,
            Icon: NAV_ICONS[pageKey] ?? HomeIcon,
        };
    });

    const handleSelect = (id: string) => {
        const matched = menuItems.find((item) => toPageKey(item) === id);
        onNavigate(matched ?? id);
    };

    return (
        <header className="header px-6 pb-3">
            <Banner
                src="/images/BANNERPink_Bunny.svg"
                alt="Pink Bunny Studios"
                variant="compact"
                overlay={false}
                className="logo border-0 bg-transparent min-h-0 p-1"
            />
            <Navbar
                items={navItems}
                activeId={activePage}
                onSelect={handleSelect}
                orientation="horizontal"
                ariaLabel="Primary navigation"
            />
        </header>
    );
}
