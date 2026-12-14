import type { ProjectItem } from "../../data/team";
import "./ProjectCard.css";

export interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Renders a portfolio project card with a 16:9 dark preview and modal trigger.
 */
export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const previewTags = project.techStack.slice(0, 3);

  return (
    <article className="project-card">
      <div className="project-card__preview" aria-hidden="true">
        <div className="project-card__preview-bar">
          <span className="project-card__preview-dot" />
          <span className="project-card__preview-dot" />
          <span className="project-card__preview-dot" />
        </div>
        <div className="project-card__preview-body">
          <span className="project-card__preview-title">{project.title}</span>
          <div className="project-card__preview-tags">
            {previewTags.map((tag) => (
              <span key={tag} className="project-card__preview-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="project-card__content">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <button
          type="button"
          className="project-card__action pb-btn-ghost rounded-md px-3 py-1.5"
          onClick={() => onSelect(project)}
          aria-label={`View project details for ${project.title}`}
        >
          <span>View Project</span>
          <span className="project-card__arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </article>
  );
}

export default ProjectCard;
