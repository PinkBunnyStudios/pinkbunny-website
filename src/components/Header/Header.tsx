import React from 'react';
import { Banner } from '@pinkbunny/design-system';
import './Header.css';

interface HeaderProps {
    logoText?: string;
    menuItems: string[];
    activePage: 'home' | 'portfolio' | 'team' | 'contact';
    onNavigate: (item: string) => void;
}

export default function Header({ menuItems, activePage, onNavigate }: HeaderProps) {
    return (
        <header className="header">
            <Banner
                src="/images/BANNERPink_Bunny.svg"
                alt="Pink Bunny Studios"
                variant="compact"
                overlay={false}
                className="logo border-0 bg-transparent min-h-0 p-1"
            />
            <nav className="navbar">
                <ul>
                    {menuItems.map((item, index) => {
                        const normalized = item.toLowerCase();
                        const pageKey =
                          normalized === 'the team'
                            ? 'team'
                            : normalized === 'contact us'
                              ? 'contact'
                              : normalized;
                        const isActive = pageKey === activePage;
                        return (
                            <li key={index}>
                                <a
                                    href={`#${normalized.replace(/\s+/g, '-')}`}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        onNavigate(item);
                                    }}
                                    className={isActive ? 'active pb-btn-surface' : 'pb-btn-ghost'}
                                >
                                    {item.toUpperCase()}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}