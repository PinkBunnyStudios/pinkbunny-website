import React from 'react';
import './Header.css';

interface HeaderProps {
    logoText?: string;
    menuItems: string[];
    activePage: 'home' | 'portfolio';
    onNavigate: (item: string) => void;
}

export default function Header({ menuItems, activePage, onNavigate }: HeaderProps) {
    return (
        <header className="header">
            <img
                src="/images/BANNERPink_Bunny.jpg"
                alt="Pink Bunny Studios"
                className="logo"
            />
            <nav className="navbar">
                <ul>
                    {menuItems.map((item, index) => {
                        const isActive = item.toLowerCase() === activePage;
                        return (
                            <li key={index}>
                                <a
                                    href={`#${item.toLowerCase()}`}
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