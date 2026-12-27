import {
  useCallback,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import { CONTACT_EMAIL } from '~/shared/data/studio'
import useTranslations from '~/shared/hooks/useTranslations'

export interface IUseContact {
  need: number
  message: string
  copied: boolean
  onNeed: (need: number) => void
  onMessage: (event: ChangeEvent<HTMLTextAreaElement>) => void
  onSubmit: (event: FormEvent) => void
  onCopy: () => void
}

const useContact = (): IUseContact => {
  const t = useTranslations().contact
  const [need, onNeed] = useState(0)
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const onMessage = useCallback((event: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value)
  }, [])

  // Sin backend: se abre el correo del visitante con el mensaje armado.
  const onSubmit = useCallback(
    (event: FormEvent) => {
      event.preventDefault()
      const subject = encodeURIComponent(`${t.subject}: ${t.needs[need]}`)
      const body = encodeURIComponent(message)
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
    },
    [message, need, t],
  )

  const onCopy = useCallback(() => {
    void navigator.clipboard?.writeText(CONTACT_EMAIL).then(() => {
      setCopied(true)
    })
  }, [])

  return useMemo(
    () => ({ need, message, copied, onNeed, onMessage, onSubmit, onCopy }),
    [need, message, copied, onMessage, onSubmit, onCopy],
  )
}

export default useContact
