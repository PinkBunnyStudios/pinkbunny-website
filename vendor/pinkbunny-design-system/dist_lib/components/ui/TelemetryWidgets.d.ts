export interface HeatmapDay {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
}
export declare function ContributionHeatmap({ days, title, totalLabel }: {
    days: HeatmapDay[];
    title?: string;
    totalLabel?: string;
}): import("react").JSX.Element;
export interface ChartSlice {
    name: string;
    percent: number;
    color: string;
}
export declare function DonutChart({ title, slices }: {
    title?: string;
    slices: ChartSlice[];
}): import("react").JSX.Element;
