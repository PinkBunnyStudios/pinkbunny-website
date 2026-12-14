import { type ReactNode } from "react";
export type ModalSize = "sm" | "md" | "lg";
export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    size?: ModalSize;
}
export declare function Modal({ isOpen, onClose, title, description, children, footer, size, }: ModalProps): import("react").JSX.Element | null;
