import "./ErrorPage404.css";
export interface ErrorPage404Props {
    code?: string;
    title?: string;
    message?: string;
    actionLabel?: string;
    homeHref?: string;
    onAction?: () => void;
    compact?: boolean;
    className?: string;
}
export declare function ErrorPage404({ code, title, message, actionLabel, homeHref, onAction, compact, className, }: ErrorPage404Props): import("react").JSX.Element;
