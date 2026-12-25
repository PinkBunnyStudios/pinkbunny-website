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

    const apiUrl = import.meta.env.VITE_API_URL || '/api/';

    useEffect(() => {
        let active = true;
        // Nginx maps /api to pinkbunny-api locally; on static Workers without /api,
        // SPA fallback returns text/html which must not be rendered into the footer.
        fetch(apiUrl)
            .then(async (res) => {
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                const contentType = res.headers.get('content-type') || '';
                const text = (await res.text()).trim();
                if (!active) return;
                if (
                    contentType.includes('text/html') ||
                    /^<!doctype|^<html/i.test(text)
                ) {
                    setApiMessage(null);
                    setHasError(false);
                    return;
                }
                setApiMessage(text || null);
                setHasError(false);
            })
            .catch((err) => {
                if (!active) return;
                console.error('Error fetching API message:', err);
                setHasError(true);
            });
        return () => {
            active = false;
        };
    }, [apiUrl]);

    return (
        <footer className="text-center text-xs text-[var(--color-text-muted)]">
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
            {(apiMessage || hasError) && (
                <div className="api-message mt-1.5 break-words text-[11px] font-mono text-[var(--color-primary)]">
                    {apiMessage ?? t.errorApi}
                </div>
            )}
        </footer>
    );
}
