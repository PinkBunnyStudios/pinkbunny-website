import { useEffect, useState } from 'react';
import { Image, useOptionalI18n } from '@pinkbunny/design-system';
import { SITE_TRANSLATIONS } from '../../i18n/siteTranslations';
import './Footer.css';

interface FooterProps {
    copyrightName: string;
}

export default function Footer({ copyrightName }: FooterProps) {
    const i18n = useOptionalI18n();
    const locale = i18n?.locale ?? 'en';
    const t = SITE_TRANSLATIONS[locale].footer;
    const [apiMessage, setApiMessage] = useState<string | null>(null);
    const [hasError, setHasError] = useState(false);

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
                setHasError(false);
            })
            .catch((err) => {
                console.error('Error fetching API message:', err);
                setHasError(true);
            });
    }, []);

    return (
        <footer className="border-t border-[var(--color-border)] pt-3 text-center text-xs text-[var(--color-text-muted)]">
            <Image
                src="/images/LOGOPink_Bunny.svg"
                alt="Pink Bunny Studios"
                fit="contain"
                rounded="none"
                bordered={false}
                className="mx-auto mb-2 h-8 w-auto !bg-transparent"
            />
            <p className="m-0 text-[11px] leading-snug text-[var(--color-text-secondary)]">
                © {new Date().getFullYear()} {copyrightName}. {t.rights}
            </p>
            <p className="mt-1 mb-0 text-[11px] leading-snug text-[var(--color-text-muted)]">
                {t.tagline}
            </p>
            <div className="api-message mt-1.5 text-[11px] font-mono text-[var(--color-primary)]">
                {apiMessage ?? (hasError ? t.errorApi : t.loadingApi)}
            </div>
        </footer>
    );
}
