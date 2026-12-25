import { Badge, Button, Modal, useOptionalI18n } from "@pinkbunny/design-system";
import type { ProjectItem } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";
import "./ProjectModal.css";

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible case-study modal displaying project architecture and links.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  const footer = project ? (
    <div className="flex flex-wrap items-center justify-end gap-3">
      {project.liveUrl && (
        <Button
          variant="primary"
          size="md"
          onClick={() =>
            window.open(project.liveUrl, "_blank", "noopener,noreferrer")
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
            window.open(project.repoUrl, "_blank", "noopener,noreferrer")
          }
        >
          {t.modalViewRepo}
        </Button>
      )}
      <Button variant="ghost" size="md" onClick={onClose}>
        {t.modalClose}
      </Button>
    </div>
  ) : undefined;

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ""}
      description={t.modalCaseStudy}
      size="lg"
      footer={footer}
    >
      {project && (
        <div className="project-modal__body">
          <p className="project-modal__description">{project.description}</p>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">{t.modalTechStack}</h4>
            <ul className="project-modal__tags" aria-label="Technologies used">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <Badge variant="pink" size="sm">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">
              {t.modalHighlights}
            </h4>
            <ul className="project-modal__highlights">
              {project.highlights.map((item) => (
                <li key={item} className="project-modal__highlight-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ProjectModal;
