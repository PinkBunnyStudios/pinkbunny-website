export type StateViewStatus = "loading" | "error" | "empty";
export interface StateViewProps {
    status: StateViewStatus;
    title?: string;
    message?: string;
    actionLabel?: string;
    onAction?: () => void;
    skeletonCount?: number;
    className?: string;
}
export declare function StateView({ status, title, message, actionLabel, onAction, skeletonCount, className, }: StateViewProps): import("react").JSX.Element;
