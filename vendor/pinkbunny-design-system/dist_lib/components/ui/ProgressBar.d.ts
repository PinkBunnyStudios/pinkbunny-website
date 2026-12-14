export type ProgressBarVariant = "single" | "multi";
export type ProgressColor = "primary" | "secondary" | "violet" | "cobalt" | "success" | "warning" | "danger";
export interface ProgressSegment {
    id: string;
    label?: string;
    count?: number;
    value?: number;
    color?: ProgressColor;
}
export interface ProgressBarProps {
    variant?: ProgressBarVariant;
    value?: number;
    segments?: ProgressSegment[];
    total?: number;
    label?: string;
    showValue?: boolean;
    className?: string;
}
export declare function ProgressBar({ variant, value, segments, total, label, showValue, className, }: ProgressBarProps): import("react").JSX.Element;
