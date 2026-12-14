import type { ReactNode } from "react";
export interface EmptyStateProps {
    title?: string;
    message?: string;
    actionLabel?: string;
    onAction?: () => void;
    icon?: ReactNode;
    className?: string;
}
export declare function EmptyState({ title, message, actionLabel, onAction, icon, className, }: EmptyStateProps): import("react").JSX.Element;
