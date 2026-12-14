import { type InputHTMLAttributes } from "react";
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
    label?: string;
    helperText?: string;
}
export declare function Radio({ label, helperText, id, className, disabled, ...props }: RadioProps): import("react").JSX.Element;
