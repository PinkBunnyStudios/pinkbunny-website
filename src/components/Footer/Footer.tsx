import { useEffect, useState } from 'react';
import { Image } from '@pinkbunny/design-system';
import './Footer.css';

interface FooterProps {
    copyrightName: string;
}

export default function Footer({ copyrightName }: FooterProps) {
    const [apiMessage, setApiMessage] = useState<string>('Loading API message...');

    useEffect(() => {
        // Nginx configuration maps /api to pinkbunny-api service
        fetch('/api/')
            .then((res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.text();
            })
            .then((data) => {
                setApiMessage(data);
            })
            .catch((err) => {
                console.error('Error fetching API message:', err);
                setApiMessage('Error loading message from server.');
            });
    }, []);

    return (
        <footer className="footer">
            <div className="container">
                <Image
                    src="/images/LOGOPink_Bunny.svg"
                    alt="Pink Bunny Studios"
                    fit="contain"
                    rounded="none"
                    bordered={false}
                    className="mx-auto mb-4 h-12 w-auto"
                />
                <p>
                    Copyright © {new Date().getFullYear()} {copyrightName}. All rights reserved.
                </p>
                <p style={{ fontSize: '0.8em', color: '#e2e4ec' }}>
                    Aesthetics and engineering coexisting harmoniously.
                </p>
                <div className="api-message" style={{ marginTop: '0.75rem', opacity: 0.9, fontSize: '0.85em', color: '#e4007c' }}>
                    {apiMessage}
                </div>
            </div>
        </footer>
    );
}
