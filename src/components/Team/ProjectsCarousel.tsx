import { useState, type KeyboardEvent } from "react";
import type { ProjectItem } from "../../data/team";
import { ProjectCard } from "./ProjectCard";

export interface ProjectsCarouselProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Interactive carousel displaying featured projects with keyboard and dot controls.
 */
export function ProjectsCarousel({
  projects,
  onSelectProject,
}: ProjectsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = projects.length;

  if (total === 0) {
    return null;
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const primaryProject = projects[activeIndex];
  const secondaryProject = total > 1 ? projects[(activeIndex + 1) % total] : null;

  return (
    <div
      className="flex flex-col gap-3"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured Projects Carousel"
      onKeyDown={handleKeyDown}
    >
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous project"
          className="pb-btn-surface inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-secondary)]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next project"
          className="pb-btn-surface inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-secondary)]"
        >
          →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ProjectCard project={primaryProject} onSelect={onSelectProject} />
        {secondaryProject && (
          <div className="hidden md:block">
            <ProjectCard project={secondaryProject} onSelect={onSelectProject} />
          </div>
        )}
      </div>

      <div className="pb-carousel-dots pt-1" role="tablist" aria-label="Project slides">
        {projects.map((proj, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={proj.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Show project ${idx + 1}: ${proj.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`pb-carousel-dot ${isCurrent ? "pb-carousel-dot--active" : ""}`}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProjectsCarousel;
