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
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2a2a38] bg-[#16161f] text-sm font-bold text-[#e2e4ec] transition hover:border-[#e4007c] hover:text-[#e4007c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4007c]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next project"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2a2a38] bg-[#16161f] text-sm font-bold text-[#e2e4ec] transition hover:border-[#e4007c] hover:text-[#e4007c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4007c]"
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

      <div className="flex items-center justify-center gap-2 pt-1" role="tablist" aria-label="Project slides">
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
              className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4007c] ${
                isCurrent ? "w-6 bg-[#e4007c]" : "w-2.5 bg-[#2a2a38] hover:bg-[#555555]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ProjectsCarousel;
