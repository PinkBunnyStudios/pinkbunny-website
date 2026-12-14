export type LoaderSize = "sm" | "md" | "lg";
export interface LoaderProps {
    size?: LoaderSize;
    label?: string;
    className?: string;
}
export declare function Loader({ size, label, className }: LoaderProps): import("react").JSX.Element;
