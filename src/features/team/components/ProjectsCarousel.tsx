import { useMemo } from 'react'
import {
  ProjectsCarousel as DsProjectsCarousel,
  type CarouselItem,
} from '@pinkbunny/design-system'
import type { ProjectItem } from '../interfaces/team.interface'
import useTranslations from '~/shared/hooks/useTranslations'

export interface ProjectsCarouselProps {
  projects: ProjectItem[]
  onSelectProject: (project: ProjectItem) => void
}

/**
 * Interactive carousel displaying featured projects via @pinkbunny/design-system.
 */
function ProjectsCarousel({
  projects,
  onSelectProject,
}: ProjectsCarouselProps) {
  const t = useTranslations().team

  const carouselProjects = useMemo<CarouselItem[]>(
    () =>
      projects.map((proj) => ({
        id: proj.id,
        title: proj.title,
        summary: proj.description,
        tags: proj.techStack.slice(0, 3),
      })),
    [projects],
  )

  if (projects.length === 0) {
    return null
  }

  return (
    <DsProjectsCarousel
      projects={carouselProjects}
      actionLabel={t.viewProject}
      onSelectProject={(item) => {
        const matched = projects.find((proj) => proj.id === item.id)
        if (matched) {
          onSelectProject(matched)
        }
      }}
    />
  )
}

export default ProjectsCarousel
