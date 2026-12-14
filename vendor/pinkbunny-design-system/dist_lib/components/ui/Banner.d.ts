import type { ReactNode } from "react";
export type BannerVariant = "hero" | "inline" | "compact";
export type BannerAlign = "left" | "center";
export interface BannerProps {
    src: string;
    alt: string;
    title?: string;
    subtitle?: string;
    variant?: BannerVariant;
    align?: BannerAlign;
    overlay?: boolean;
    actions?: ReactNode;
    className?: string;
}
export declare function Banner({ src, alt, title, subtitle, variant, align, overlay, actions, className, }: BannerProps): import("react").JSX.Element;
