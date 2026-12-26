import { EmptyState } from '@pinkbunny/design-system'
import useTranslations from '~/shared/hooks/useTranslations'
import useContact from '../hooks/useContact'

const ContactModule = () => {
  const t = useTranslations()
  const { onEmail } = useContact()

  return (
    <section
      className="flex h-full min-h-[60svh] w-full items-center justify-center px-6 py-12"
      aria-label={t.nav.contact}
    >
      <div className="w-full max-w-xl">
        <EmptyState
          title={t.contact.title}
          message={t.contact.message}
          actionLabel={t.contact.actionLabel}
          onAction={onEmail}
        />
      </div>
    </section>
  )
}

export default ContactModule
