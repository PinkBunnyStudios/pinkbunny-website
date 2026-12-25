import { useMemo } from "react";
import {
  ProjectsCarousel as DsProjectsCarousel,
  useOptionalI18n,
  type CarouselItem,
} from "@pinkbunny/design-system";
import type { ProjectItem } from "../../data/team";
import { SITE_TRANSLATIONS } from "../../i18n/siteTranslations";

export interface ProjectsCarouselProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Interactive carousel displaying featured projects via @pinkbunny/design-system.
 */
export function ProjectsCarousel({
  projects,
  onSelectProject,
}: ProjectsCarouselProps) {
  const i18n = useOptionalI18n();
  const t = SITE_TRANSLATIONS[i18n?.locale ?? "en"].team;

  const carouselProjects = useMemo<CarouselItem[]>(
    () =>
      projects.map((proj) => ({
        id: proj.id,
        title: proj.title,
        summary: proj.description,
        tags: proj.techStack.slice(0, 3),
      })),
    [projects],
  );

  if (projects.length === 0) {
    return null;
  }

  return (
    <DsProjectsCarousel
      projects={carouselProjects}
      actionLabel={t.viewProject}
      onSelectProject={(item) => {
        const matched = projects.find((proj) => proj.id === item.id);
        if (matched) {
          onSelectProject(matched);
        }
      }}
    />
  );
}

export default ProjectsCarousel;
