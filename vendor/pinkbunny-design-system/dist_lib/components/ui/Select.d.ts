import { type SelectHTMLAttributes } from "react";
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    options: SelectOption[];
    placeholder?: string;
    helperText?: string;
    error?: string;
}
export declare function Select({ label, options, placeholder, helperText, error, id, className, disabled, ...props }: SelectProps): import("react").JSX.Element;
