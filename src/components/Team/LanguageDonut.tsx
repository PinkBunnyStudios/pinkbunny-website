import { useMemo, useState } from "react";
import type { LanguageSlice } from "../../data/team";
import "./LanguageDonut.css";

export interface LanguageDonutProps {
  languages: LanguageSlice[];
}

const SVG_SIZE = 140;
const CENTER = SVG_SIZE / 2;
const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Renders an interactive SVG donut chart of language distribution.
 */
export function LanguageDonut({ languages }: LanguageDonutProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const segments = useMemo(() => {
    const total = languages.reduce((sum, item) => sum + item.percentage, 0);
    let accumulated = 0;

    return languages.map((slice) => {
      const ratio = total > 0 ? slice.percentage / total : 0;
      const length = ratio * CIRCUMFERENCE;
      const offset = -accumulated * CIRCUMFERENCE;
      accumulated += ratio;

      return {
        ...slice,
        dashArray: `${length} ${CIRCUMFERENCE}`,
        dashOffset: offset,
      };
    });
  }, [languages]);

  const activeSlice =
    hoveredIndex !== null ? segments[hoveredIndex] : segments[0];

  return (
    <section className="donut-card" aria-label="Language Split">
      <div className="donut-card__header">
        <h3 className="donut-card__title">Language Split</h3>
      </div>

      <div className="donut-card__chart-wrap">
        <svg
          className="donut-card__svg"
          viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
          role="img"
          aria-label="Language distribution donut chart"
        >
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="#1E1E1E"
            strokeWidth={16}
          />
          {segments.map((segment, index) => {
            const isHovered = hoveredIndex === index;
            const isDimmed = hoveredIndex !== null && !isHovered;

            return (
              <circle
                key={segment.name}
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="none"
                stroke={segment.color}
                strokeWidth={isHovered ? 20 : 16}
                strokeDasharray={segment.dashArray}
                strokeDashoffset={segment.dashOffset}
                transform={`rotate(-90 ${CENTER} ${CENTER})`}
                className="donut-card__segment"
                style={{
                  opacity: isDimmed ? 0.45 : 1,
                }}
                tabIndex={0}
                role="button"
                aria-label={`${segment.name}: ${segment.percentage}%`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>

        {activeSlice && (
          <div className="donut-card__center" aria-live="polite">
            <span className="donut-card__center-pct">
              {activeSlice.percentage}%
            </span>
            <span className="donut-card__center-name">{activeSlice.name}</span>
          </div>
        )}
      </div>

      <ul className="donut-card__legend">
        {segments.map((segment, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <li key={segment.name} className="donut-card__legend-item">
              <button
                type="button"
                className={`donut-card__legend-btn${
                  isHovered ? " is-active" : ""
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
              >
                <span className="donut-card__legend-left">
                  <span
                    className="donut-card__dot"
                    style={{ backgroundColor: segment.color }}
                    aria-hidden="true"
                  />
                  <span className="donut-card__name">{segment.name}</span>
                </span>
                <span className="donut-card__pct">{segment.percentage}%</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default LanguageDonut;
