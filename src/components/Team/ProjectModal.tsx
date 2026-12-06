import { useEffect, useRef } from "react";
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="project-modal__backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="project-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal__header">
          <div>
            <span className="project-modal__eyebrow">Case Study</span>
            <h3 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            ✕
          </button>
        </div>

        <p className="project-modal__description">{project.description}</p>

        <div className="project-modal__section">
          <h4 className="project-modal__section-title">Tech Stack</h4>
          <ul className="project-modal__tags" aria-label="Technologies used">
            {project.techStack.map((tech) => (
              <li key={tech} className="project-modal__tag">
                {tech}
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

        {(project.repoUrl || project.liveUrl) && (
          <div className="project-modal__actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal__link project-modal__link--primary"
              >
                Live Demo →
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal__link project-modal__link--secondary"
              >
                View Repository →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectModal;
