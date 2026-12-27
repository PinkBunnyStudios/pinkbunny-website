import '@testing-library/jest-dom/vitest'

if (typeof window !== 'undefined' && !window.localStorage) {
  const store = new Map<string, string>()
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, String(value))
      },
      removeItem: (key: string) => {
        store.delete(key)
      },
      clear: () => {
        store.clear()
      },
    },
  })
}

// Los tests no salen a la red: toda petición queda pendiente.
vi.mock('~/shared/http/axios', () => ({
  baseURL: '/api',
  SERVICE: { get: vi.fn(() => new Promise(() => {})) },
}))
