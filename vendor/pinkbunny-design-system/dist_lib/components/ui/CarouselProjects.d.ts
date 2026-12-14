import type { CarouselItem } from "./Carousel";
export interface CarouselProjectsProps {
    elements: CarouselItem[];
    actionLabel: string;
    ariaLabel: string;
    className?: string;
    onSelectElement?: (item: CarouselItem) => void;
}
export declare function CarouselProjects({ elements, actionLabel, ariaLabel, className, onSelectElement, }: CarouselProjectsProps): import("react").JSX.Element;
