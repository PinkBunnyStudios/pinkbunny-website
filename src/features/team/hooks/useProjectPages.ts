import { useCallback, useMemo, useState } from 'react'
import type { ProjectItem } from '../interfaces/team.interface'

export interface IUseProjectPages {
  page: number
  pageCount: number
  visible: ProjectItem[]
  onPage: (page: number) => void
  onPrevious: () => void
  onNext: () => void
}

const PAGE_SIZE = 2

const useProjectPages = (projects: ProjectItem[]): IUseProjectPages => {
  const [current, onPage] = useState(0)
  const pageCount = Math.max(1, Math.ceil(projects.length / PAGE_SIZE))
  const page = current % pageCount

  const onPrevious = useCallback(() => {
    onPage((page - 1 + pageCount) % pageCount)
  }, [page, pageCount])
  const onNext = useCallback(() => {
    onPage((page + 1) % pageCount)
  }, [page, pageCount])

  return useMemo(
    () => ({
      page,
      pageCount,
      visible: projects.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
      onPage,
      onPrevious,
      onNext,
    }),
    [page, pageCount, projects, onPrevious, onNext],
  )
}

export default useProjectPages
