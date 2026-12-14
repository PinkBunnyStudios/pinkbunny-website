import { type InputHTMLAttributes } from "react";
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
    label?: string;
    helperText?: string;
}
export declare function Checkbox({ label, helperText, id, className, disabled, ...props }: CheckboxProps): import("react").JSX.Element;
