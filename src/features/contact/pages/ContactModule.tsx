import { Button } from '@pinkbunny/design-system'
import { CONTACT_EMAIL } from '~/shared/data/studio'
import useTranslations from '~/shared/hooks/useTranslations'
import useContact from '../hooks/useContact'

const LABEL = 'mb-2 block text-sm font-bold text-text-primary'

const ContactModule = () => {
  const t = useTranslations()
  const { need, message, copied, onNeed, onMessage, onSubmit, onCopy } =
    useContact()

  return (
    <section
      className="flex min-h-[60svh] w-full items-center justify-center px-6 py-12"
      aria-label={t.nav.contact}
    >
      <div className="w-full max-w-xl rounded-2xl border border-border bg-surface p-6 md:p-8">
        <h1 className="m-0 mb-2 text-left font-title text-2xl font-extrabold normal-case text-text-primary">
          {t.contact.title}
        </h1>
        <p className="m-0 mb-6 text-sm text-text-secondary">
          {t.contact.message}
        </p>

        <form onSubmit={onSubmit} className="flex flex-col gap-5">
          <fieldset className="m-0 border-0 p-0">
            <legend className={LABEL}>{t.contact.needLabel}</legend>
            <div className="flex flex-wrap gap-2">
              {t.contact.needs.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={need === index}
                  onClick={() => onNeed(index)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition ${need === index ? 'border-primary bg-[#c2185b] text-white' : 'border-border bg-transparent text-text-secondary hover:border-primary'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className={LABEL}>{t.contact.messageLabel}</span>
            <textarea
              rows={5}
              value={message}
              onChange={onMessage}
              placeholder={t.contact.messagePlaceholder}
              className="box-border w-full resize-y rounded-lg border border-border bg-transparent p-3 text-sm text-text-primary focus:border-primary"
            />
          </label>

          <Button type="submit" variant="primary" size="md">
            {t.contact.actionLabel}
          </Button>
        </form>

        <div className="mt-6 border-0 border-t border-solid border-border pt-4 text-center">
          <p className="m-0 mb-1 text-xs text-text-muted">
            {t.contact.directLabel}
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block py-2 font-bold break-all text-primary"
          >
            {CONTACT_EMAIL}
          </a>
          <div className="mt-2">
            <Button variant="ghost" size="sm" onClick={onCopy}>
              {copied ? t.contact.copiedLabel : t.contact.copyLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactModule
