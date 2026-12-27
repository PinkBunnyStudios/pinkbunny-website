import { Badge, Button, Modal } from '@pinkbunny/design-system'
import type { ProjectItem } from '../interfaces/team.interface'
import { projectCover } from '~/shared/utils/project-cover.utils'
import useTranslations from '~/shared/hooks/useTranslations'

export interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

/**
 * Accessible case-study modal displaying project architecture and links.
 */
function ProjectModal({ project, onClose }: ProjectModalProps) {
  const t = useTranslations().team

  const footer = project ? (
    <div className="flex flex-wrap items-center justify-end gap-3">
      {project.liveUrl && (
        <Button
          variant="primary"
          size="md"
          onClick={() =>
            window.open(project.liveUrl, '_blank', 'noopener,noreferrer')
          }
        >
          {t.modalLiveDemo}
        </Button>
      )}
      {project.repoUrl && (
        <Button
          variant="secondary"
          size="md"
          onClick={() =>
            window.open(project.repoUrl, '_blank', 'noopener,noreferrer')
          }
        >
          {t.modalViewRepo}
        </Button>
      )}
      <Button variant="ghost" size="md" onClick={onClose}>
        {t.modalClose}
      </Button>
    </div>
  ) : undefined

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ''}
      description={t.modalCaseStudy}
      size="lg"
      footer={footer}
    >
      {project && (
        <div className="font-mono text-text-secondary">
          <img
            src={projectCover(project.id)}
            alt=""
            className="mb-5 aspect-video max-h-60 w-full rounded-lg object-cover"
          />
          <p className="m-0 mb-5 text-[0.95rem] leading-[1.6] text-text-secondary">
            {project.description}
          </p>

          <div className="mb-5 last:mb-0">
            <h4 className="m-0 mb-2.5 text-left font-mono text-[0.8125rem] font-bold tracking-[0.06em] text-text-muted uppercase">
              {t.modalTechStack}
            </h4>
            <ul
              className="m-0 flex list-none flex-wrap gap-2 p-0"
              aria-label="Technologies used"
            >
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <Badge variant="pink" size="sm">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-5 last:mb-0">
            <h4 className="m-0 mb-2.5 text-left font-mono text-[0.8125rem] font-bold tracking-[0.06em] text-text-muted uppercase">
              {t.modalHighlights}
            </h4>
            <ul className="m-0 flex flex-col gap-2 pl-5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="text-[0.9rem] leading-[1.55] text-text-secondary marker:text-primary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default ProjectModal
