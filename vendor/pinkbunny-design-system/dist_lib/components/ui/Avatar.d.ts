export type AvatarShape = "circle" | "rounded" | "square";
export interface AvatarProps {
    src?: string;
    alt: string;
    initials: string;
    size?: "sm" | "md" | "lg";
    shape?: AvatarShape;
}
export declare function Avatar({ src, alt, initials, size, shape, }: AvatarProps): import("react").JSX.Element;
