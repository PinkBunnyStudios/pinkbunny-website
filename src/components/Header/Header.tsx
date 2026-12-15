import React from 'react';
import { Banner } from '@pinkbunny/design-system';
import HorizontalNav, { type HorizontalNavItem } from './HorizontalNav';
import './Header.css';

interface HeaderProps {
    logoText?: string;
    menuItems: string[];
    activePage: 'home' | 'portfolio' | 'team' | 'contact';
    onNavigate: (item: string) => void;
}

const NAV_ICONS: Record<string, React.ReactNode> = {
    home: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
            <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
    ),
    portfolio: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M3 9h18" />
            <path d="M9 21V9" />
        </svg>
    ),
    team: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    contact: (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
    ),
};

export default function Header({ menuItems, activePage, onNavigate }: HeaderProps) {
    const navItems: HorizontalNavItem[] = menuItems.map((item) => {
        const normalized = item.toLowerCase();
        const pageKey =
            normalized === 'the team'
                ? 'team'
                : normalized === 'contact us'
                  ? 'contact'
                  : normalized;
        return {
            id: pageKey,
            label: item,
            href: pageKey === 'home' ? '/' : `/${pageKey}`,
            icon: NAV_ICONS[pageKey],
        };
    });

    const handleSelect = (id: string) => {
        const matched = menuItems.find((item) => {
            const normalized = item.toLowerCase();
            const pageKey =
                normalized === 'the team'
                    ? 'team'
                    : normalized === 'contact us'
                      ? 'contact'
                      : normalized;
            return pageKey === id;
        });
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
            <HorizontalNav
                items={navItems}
                activeId={activePage}
                onSelect={handleSelect}
            />
        </header>
    );
}