import { type ReactNode } from "react";
export interface TabItem {
    id: string;
    label: string;
    content?: ReactNode;
    disabled?: boolean;
}
export interface TabsProps {
    items: TabItem[];
    activeId: string;
    onChange: (id: string) => void;
    ariaLabel?: string;
    className?: string;
}
export declare function Tabs({ items, activeId, onChange, ariaLabel, className, }: TabsProps): import("react").JSX.Element;
