import { type InputHTMLAttributes, type ReactNode } from "react";
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    helperText?: string;
    error?: string;
    leftIcon?: ReactNode;
}
export declare function Input({ label, helperText, error, leftIcon, id, className, disabled, ...props }: InputProps): import("react").JSX.Element;
