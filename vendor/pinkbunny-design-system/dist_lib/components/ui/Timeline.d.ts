export interface TimelineEntry {
    year: string;
    title: string;
    subtitle: string;
}
export interface TimelineProps {
    items: TimelineEntry[];
}
export declare function Timeline({ items }: TimelineProps): import("react").JSX.Element;
