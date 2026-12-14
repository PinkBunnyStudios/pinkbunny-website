import { type ImgHTMLAttributes } from "react";
export type ImageAspect = "auto" | "16/9" | "4/3" | "1/1";
export type ImageFit = "cover" | "contain";
export type ImageRadius = "none" | "md" | "lg" | "full";
export interface ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "className"> {
    src: string;
    alt: string;
    caption?: string;
    aspectRatio?: ImageAspect;
    fit?: ImageFit;
    rounded?: ImageRadius;
    bordered?: boolean;
    fallbackText?: string;
    className?: string;
}
export declare function Image({ src, alt, caption, aspectRatio, fit, rounded, bordered, fallbackText, className, onError, ...props }: ImageProps): import("react").JSX.Element;
