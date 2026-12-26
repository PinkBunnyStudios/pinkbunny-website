/** Iguala la altura de las tarjetas de una misma fila en escritorio (xl). */
export const ALIGNED_CARD = [
  'min-w-0',
  'xl:*:flex xl:*:h-full xl:*:flex-col',
  'xl:[&>*>.pb-card-glow]:flex! xl:[&>*>.pb-card-glow]:h-full xl:[&>*>.pb-card-glow]:flex-col',
  'xl:[&_.pb-card-glow]:px-4! xl:[&_.pb-card-glow]:py-3!',
  'xl:[&_.pb-card-glow>h3]:mb-2! xl:[&_.pb-card-glow>h3]:pb-1.5!',
  'xl:[&_.pb-card-glow>div]:flex xl:[&_.pb-card-glow>div]:flex-1 xl:[&_.pb-card-glow>div]:flex-col xl:[&_.pb-card-glow>div]:justify-center',
].join(' ')

/** El contenido de cada tarjeta de telemetría llena la fila. */
export const TELEMETRY_PANEL =
  'flex h-full min-h-0 flex-1 flex-col xl:*:flex! xl:*:h-full xl:*:flex-1 xl:*:flex-col xl:*:justify-between'
