import type { ReactNode } from "react";
export interface TableColumn<T> {
    key: string;
    header: string;
    render?: (row: T) => ReactNode;
    className?: string;
}
export interface TableProps<T> {
    columns: TableColumn<T>[];
    data: T[];
    rowKey: (row: T, index: number) => string;
    emptyTitle?: string;
    emptyMessage?: string;
    className?: string;
}
export declare function Table<T extends Record<string, unknown>>({ columns, data, rowKey, emptyTitle, emptyMessage, className, }: TableProps<T>): import("react").JSX.Element;
