import { useMemo, useState } from "react";
import type { ContributionCell } from "../../data/team";
import "./ContributionHeatmap.css";

export interface ContributionHeatmapProps {
  contributions: ContributionCell[];
}

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "#1E1E1E",
  1: "#4A1533",
  2: "#8F2461",
  3: "#D63384",
  4: "#FF69B4",
};

interface MonthLabel {
  label: string;
  weekIndex: number;
}

/**
 * Renders a 52x7 monochrome-pink contribution heatmap with hover tooltips.
 */
export function ContributionHeatmap({
  contributions,
}: ContributionHeatmapProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalContributions = useMemo(
    () => contributions.reduce((sum, cell) => sum + cell.count, 0),
    [contributions],
  );

  const monthLabels = useMemo<MonthLabel[]>(() => {
    const labels: MonthLabel[] = [];
    const totalWeeks = Math.ceil(contributions.length / 7);
    let lastMonth = -1;

    for (let week = 0; week < totalWeeks; week += 1) {
      const cell = contributions[week * 7];
      if (!cell) {
        continue;
      }
      const parsed = new Date(`${cell.date}T00:00:00Z`);
      const month = parsed.getUTCMonth();
      if (month !== lastMonth) {
        labels.push({
          label: MONTH_NAMES[month],
          weekIndex: week,
        });
        lastMonth = month;
      }
    }
    return labels;
  }, [contributions]);

  const activeCell = activeIndex !== null ? contributions[activeIndex] : null;
  const activeWeek = activeIndex !== null ? Math.floor(activeIndex / 7) : 0;

  return (
    <section
      className="heatmap-card"
      aria-label="Year of Contributions"
    >
      <div className="heatmap-card__header">
        <h3 className="heatmap-card__title">Year of Contributions</h3>
        <span className="heatmap-card__total">
          {totalContributions.toLocaleString()} contributions
        </span>
      </div>

      <div
        className="heatmap-card__scroll"
        tabIndex={0}
        role="region"
        aria-label="52-week contribution heatmap"
      >
        <div className="heatmap-card__canvas">
          <div className="heatmap-card__months" aria-hidden="true">
            {monthLabels.map((item) => (
              <span
                key={`${item.label}-${item.weekIndex}`}
                className="heatmap-card__month"
                style={{ gridColumnStart: item.weekIndex + 1 }}
              >
                {item.label}
              </span>
            ))}
          </div>

          <div className="heatmap-card__grid-wrap">
            {activeCell && (
              <div
                className="heatmap-card__tooltip"
                role="status"
                aria-live="polite"
                style={{
                  left: `${Math.min(Math.max((activeWeek / 52) * 100, 12), 88)}%`,
                }}
              >
                <strong>
                  {activeCell.count}{" "}
                  {activeCell.count === 1 ? "contribution" : "contributions"}
                </strong>{" "}
                <span>on {activeCell.date}</span>
              </div>
            )}

            <div className="heatmap-card__grid" role="grid">
              {contributions.map((cell, index) => {
                const label = `${cell.count} ${
                  cell.count === 1 ? "contribution" : "contributions"
                } on ${cell.date}`;

                return (
                  <button
                    key={cell.date}
                    type="button"
                    className={`heatmap-card__cell${
                      activeIndex === index ? " is-active" : ""
                    }`}
                    style={{ backgroundColor: LEVEL_COLORS[cell.level] }}
                    aria-label={label}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                    onFocus={() => setActiveIndex(index)}
                    onBlur={() => setActiveIndex(null)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="heatmap-card__footer">
        <span className="heatmap-card__hint">
          {activeCell
            ? `${activeCell.count} contributions on ${activeCell.date}`
            : "Hover or focus a cell for daily commit telemetry"}
        </span>
        <div className="heatmap-card__legend" aria-label="Contribution scale">
          <span className="heatmap-card__legend-label">Low</span>
          {([0, 1, 2, 3, 4] as const).map((level) => (
            <span
              key={level}
              className="heatmap-card__legend-swatch"
              style={{ backgroundColor: LEVEL_COLORS[level] }}
              aria-hidden="true"
            />
          ))}
          <span className="heatmap-card__legend-label">High</span>
        </div>
      </div>
    </section>
  );
}

export default ContributionHeatmap;
