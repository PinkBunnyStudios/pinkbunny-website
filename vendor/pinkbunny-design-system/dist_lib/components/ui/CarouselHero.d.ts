import type { CarouselItem } from "./Carousel";
export interface CarouselHeroProps {
    elements: CarouselItem[];
    actionLabel: string;
    ariaLabel: string;
    className?: string;
    onSelectElement?: (item: CarouselItem) => void;
}
export declare function CarouselHero({ elements, actionLabel, ariaLabel, className, onSelectElement }: CarouselHeroProps): import("react").JSX.Element;
