import { type CarouselItem } from "./Carousel";
export type CarouselProject = CarouselItem;
export interface ProjectsCarouselProps {
    projects: CarouselProject[];
    actionLabel?: string;
    onSelectProject?: (project: CarouselProject) => void;
}
export declare function ProjectsCarousel({ projects, actionLabel, onSelectProject, }: ProjectsCarouselProps): import("react").JSX.Element;
