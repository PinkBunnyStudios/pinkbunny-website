import { useOptionalI18n } from '@pinkbunny/design-system'
import { SITE_TRANSLATIONS } from '~/shared/i18n/siteTranslations'

/** Textos del sitio en el idioma activo (inglés si no hay I18nProvider). */
const useTranslations = () => {
  const locale = useOptionalI18n()?.locale ?? 'en'
  return SITE_TRANSLATIONS[locale]
}

export default useTranslations
