import { useSyncExternalStore } from 'react'

// Coincide con el breakpoint `md` de Tailwind.
const QUERY = '(max-width: 767px)'

const getMediaQuery = () =>
  typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null

const subscribe = (onChange: () => void) => {
  const media = getMediaQuery()
  media?.addEventListener('change', onChange)
  return () => media?.removeEventListener('change', onChange)
}

const useIsMobile = () =>
  useSyncExternalStore(subscribe, () => getMediaQuery()?.matches ?? false)

export default useIsMobile
