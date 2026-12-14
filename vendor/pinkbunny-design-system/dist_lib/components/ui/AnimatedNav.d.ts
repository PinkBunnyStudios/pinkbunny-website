import { type ComponentType } from "react";
export interface AnimatedNavSubItem {
    id: string;
    label: string;
}
export interface AnimatedNavItem<T extends string = string> {
    id: T;
    label: string;
    Icon: ComponentType<{
        className?: string;
    }>;
    children?: AnimatedNavSubItem[];
}
export interface AnimatedNavProps<T extends string = string> {
    items: AnimatedNavItem<T>[];
    activeId: T;
    onSelect: (id: T, subId?: string) => void;
    collapsed?: boolean;
    ariaLabel?: string;
}
export declare function AnimatedNav<T extends string = string>({ items, activeId, onSelect, collapsed, ariaLabel, }: AnimatedNavProps<T>): import("react").JSX.Element;
