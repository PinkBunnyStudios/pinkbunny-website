import type { ReactNode } from "react";
export type AlertVariant = "info" | "success" | "warning" | "danger";
export interface AlertProps {
    variant?: AlertVariant;
    title?: string;
    children: ReactNode;
    onDismiss?: () => void;
    className?: string;
}
export declare function Alert({ variant, title, children, onDismiss, className, }: AlertProps): import("react").JSX.Element;
