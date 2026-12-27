import { Image } from '@pinkbunny/design-system'
import useApiMessage from '~/shared/hooks/useApiMessage'
import useTranslations from '~/shared/hooks/useTranslations'

interface FooterProps {
  copyrightName: string
}

export default function Footer({ copyrightName }: FooterProps) {
  const t = useTranslations().footer
  const { apiMessage, hasError } = useApiMessage()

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
        <div className="mt-1.5 break-words text-[11px] font-mono text-[var(--color-primary)]">
          {apiMessage ?? t.errorApi}
        </div>
      )}
    </footer>
  )
}
