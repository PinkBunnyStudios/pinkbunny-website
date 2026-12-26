import type { CarouselItem } from '@pinkbunny/design-system'
import { useCallback, useMemo, useState } from 'react'
import useTranslations from '~/shared/hooks/useTranslations'
import { PROJECT_META } from '../data/projects.data'

export interface IUsePortfolio {
  items: CarouselItem[]
  selectedItem: CarouselItem | null
  onSelect: (item: CarouselItem) => void
  onClose: () => void
}

const usePortfolio = (): IUsePortfolio => {
  const { projects } = useTranslations().portfolio
  const [selectedItem, setSelectedItem] = useState<CarouselItem | null>(null)

  const items = useMemo<CarouselItem[]>(
    () =>
      projects.map((project) => ({
        id: project.id,
        title: project.title,
        subtitle: project.subtitle,
        summary: project.summary,
        imageUrl: PROJECT_META[project.id]?.imageUrl,
        tags: PROJECT_META[project.id]?.tags ?? [],
      })),
    [projects],
  )

  const onSelect = useCallback((item: CarouselItem) => {
    setSelectedItem(item)
  }, [])
  const onClose = useCallback(() => setSelectedItem(null), [])

  return useMemo(
    () => ({ items, selectedItem, onSelect, onClose }),
    [items, selectedItem, onSelect, onClose],
  )
}

export default usePortfolio
