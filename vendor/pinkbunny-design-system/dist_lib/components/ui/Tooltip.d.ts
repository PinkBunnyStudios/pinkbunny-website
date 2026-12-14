import { type ReactNode } from "react";
export type TooltipPlacement = "top" | "bottom";
export interface TooltipProps {
    content: string;
    children: ReactNode;
    placement?: TooltipPlacement;
    className?: string;
}
export declare function Tooltip({ content, children, placement, className, }: TooltipProps): import("react").JSX.Element;
