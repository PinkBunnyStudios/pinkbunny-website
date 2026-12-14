import { Badge, Button, Modal } from "@pinkbunny/design-system";
import type { ProjectItem } from "../../data/team";
import "./ProjectModal.css";

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible case-study modal displaying project architecture and links.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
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
          Live Demo →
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
          View Repository →
        </Button>
      )}
      <Button variant="ghost" size="md" onClick={onClose}>
        Close
      </Button>
    </div>
  ) : undefined;

  return (
    <Modal
      isOpen={Boolean(project)}
      onClose={onClose}
      title={project?.title ?? ""}
      description="Case Study"
      size="lg"
      footer={footer}
    >
      {project && (
        <div className="project-modal__body">
          <p className="project-modal__description">{project.description}</p>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">Tech Stack</h4>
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
              Architecture &amp; Highlights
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
