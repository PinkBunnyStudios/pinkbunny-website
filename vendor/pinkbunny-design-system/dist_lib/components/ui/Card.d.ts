import { type HTMLAttributes, type ReactNode } from "react";
export type CardVariant = "default" | "elevated" | "interactive" | "flip" | "gradient-border";
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: CardVariant;
    header?: ReactNode;
    footer?: ReactNode;
    backContent?: ReactNode;
    children: ReactNode;
}
export declare function Card({ variant, header, footer, backContent, className, onClick, onKeyDown, children, ...props }: CardProps): import("react").JSX.Element;
