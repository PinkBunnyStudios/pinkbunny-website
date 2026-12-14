import { type InputHTMLAttributes } from "react";
export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role"> {
    label?: string;
    helperText?: string;
}
export declare function Switch({ label, helperText, id, checked, defaultChecked, onChange, className, disabled, ...props }: SwitchProps): import("react").JSX.Element;
