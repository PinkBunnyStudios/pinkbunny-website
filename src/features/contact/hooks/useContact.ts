import { useCallback, useMemo } from 'react'

const CONTACT_EMAIL = 'contact@pinkbunnystudios.com'

export interface IUseContact {
  onEmail: () => void
}

const useContact = (): IUseContact => {
  const onEmail = useCallback(() => {
    window.location.href = `mailto:${CONTACT_EMAIL}`
  }, [])

  return useMemo(() => ({ onEmail }), [onEmail])
}

export default useContact
