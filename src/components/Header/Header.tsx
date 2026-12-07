import React from 'react';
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
            <img
                src="/images/BANNERPink_Bunny.svg"
                alt="Pink Bunny Studios"
                className="logo"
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
                                    className={isActive ? 'active' : ''}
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