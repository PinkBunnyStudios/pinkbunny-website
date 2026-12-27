import { Badge } from '@pinkbunny/design-system'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import useTranslations from '~/shared/hooks/useTranslations'
import useProjectPages from '../hooks/useProjectPages'
import type { ProjectItem } from '../interfaces/team.interface'
import { projectCover } from '~/shared/utils/project-cover.utils'

export interface ProjectsCarouselProps {
  projects: ProjectItem[]
  onSelectProject: (project: ProjectItem) => void
}

const ARROW =
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition hover:border-primary hover:text-primary'

/**
 * Proyectos destacados, de dos en dos y con portada. Es propio porque el
 * carrusel del design system no admite imágenes en las tarjetas.
 */
function ProjectsCarousel({
  projects,
  onSelectProject,
}: ProjectsCarouselProps) {
  const t = useTranslations().team
  const { page, pageCount, visible, onPage, onPrevious, onNext } =
    useProjectPages(projects)

  if (projects.length === 0) return null

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-text-secondary">
          {`${t.slide} ${page + 1} / ${pageCount}`}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.previousProjects}
            onClick={onPrevious}
            className={ARROW}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={t.nextProjects}
            onClick={onNext}
            className={ARROW}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((project) => (
          <article
            key={project.id}
            className="flex flex-col rounded-xl border border-border bg-surface p-4 text-left transition hover:-translate-y-0.5 hover:border-primary hover:shadow-glow-pink"
          >
            <img
              src={projectCover(project.id)}
              alt=""
              loading="lazy"
              className="mb-3 aspect-video w-full rounded-lg border border-border object-cover"
            />
            <ul className="m-0 mb-3 flex list-none flex-wrap gap-1.5 p-0">
              {project.techStack.slice(0, 3).map((tech) => (
                <li key={tech}>
                  <Badge variant="pink" size="sm">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
            <h3 className="m-0 mb-2 text-sm font-bold text-text-primary normal-case">
              {project.title}
            </h3>
            <p className="m-0 mb-3 flex-1 text-xs leading-relaxed text-text-secondary">
              {project.description}
            </p>
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="cursor-pointer self-start border-0 bg-transparent px-0 py-2 text-xs font-semibold text-primary hover:underline"
            >
              {t.viewProject}
            </button>
          </article>
        ))}
      </div>

      <div className="flex justify-center pt-1">
        {Array.from({ length: pageCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${t.projectsPage} ${index + 1}`}
            aria-current={index === page}
            onClick={() => onPage(index)}
            className="flex h-8 min-w-8 cursor-pointer items-center justify-center border-0 bg-transparent p-0"
          >
            <span
              className={`h-2 rounded-full transition-all ${index === page ? 'w-6 bg-primary' : 'w-2 bg-border'}`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ProjectsCarousel
