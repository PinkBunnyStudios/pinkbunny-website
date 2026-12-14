export type CarouselVariant = "hero" | "projects";
export interface CarouselItem {
    id: string;
    title: string;
    summary: string;
    subtitle?: string;
    imageUrl?: string;
    tags: string[];
}
export interface CarouselProps {
    elements: CarouselItem[];
    variant?: CarouselVariant;
    actionLabel?: string;
    ariaLabel?: string;
    className?: string;
    onSelectElement?: (item: CarouselItem) => void;
}
export declare function Carousel({ elements, variant, actionLabel, ariaLabel, className, onSelectElement, }: CarouselProps): import("react").JSX.Element;
