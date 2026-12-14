import type { HTMLAttributes, ReactNode } from "react";
export type BadgeVariant = "pink" | "cyan" | "success" | "warning" | "danger" | "neutral";
export type BadgeSize = "sm" | "md";
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    size?: BadgeSize;
    children: ReactNode;
}
export declare function Badge({ variant, size, className, children, ...props }: BadgeProps): import("react").JSX.Element;
