import React, { useId } from 'react'
import './AnimatedGridBackground.css'

export interface AnimatedGridBackgroundProps {
  /** Optional additional CSS class name. */
  className?: string
}

/**
 * Full-viewport animated grid background inspired by the reference neon
 * purple/magenta grid. Major and minor grid boxes drift slowly upward in a
 * seamless infinite loop while new boxes emerge from the glowing bottom edge.
 */
const AnimatedGridBackground: React.FC<AnimatedGridBackgroundProps> = ({
  className = '',
}) => {
  const patternId = useId().replace(/:/g, '')

  return (
    <div
      className={`animated-grid-bg ${className}`.trim()}
      aria-hidden="true"
      data-testid="animated-grid-bg"
    >
      {/* Ambient bottom glow matching the reference violet-magenta horizon */}
      <div className="animated-grid-bg__glow" />

      {/* Seamless upward-scrolling SVG grid layer */}
      <div className="animated-grid-bg__track">
        <svg
          className="animated-grid-bg__svg"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id={patternId}
              width="160"
              height="160"
              patternUnits="userSpaceOnUse"
            >
              {/* Minor 4x4 sub-grid lines (40px cells) */}
              <path
                d="M 40 0 V 160 M 80 0 V 160 M 120 0 V 160 M 0 40 H 160 M 0 80 H 160 M 0 120 H 160"
                fill="none"
                stroke="rgba(186, 104, 255, 0.14)"
                strokeWidth="1"
              />

              {/* Subtle dots at minor intersections */}
              <circle cx="40" cy="40" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="80" cy="40" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="120" cy="40" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="40" cy="80" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="80" cy="80" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="120" cy="80" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="40" cy="120" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle cx="80" cy="120" r="1" fill="rgba(216, 150, 255, 0.25)" />
              <circle
                cx="120"
                cy="120"
                r="1"
                fill="rgba(216, 150, 255, 0.25)"
              />

              {/* Major box border lines (160px cells) */}
              <path
                d="M 160 0 H 0 V 160"
                fill="none"
                stroke="rgba(204, 102, 255, 0.38)"
                strokeWidth="1.25"
              />

              {/* Major intersection corner marker */}
              <rect
                x="-3"
                y="-3"
                width="6"
                height="6"
                fill="none"
                stroke="rgba(232, 160, 255, 0.55)"
                strokeWidth="1"
              />
              <rect
                x="157"
                y="-3"
                width="6"
                height="6"
                fill="none"
                stroke="rgba(232, 160, 255, 0.55)"
                strokeWidth="1"
              />
              <rect
                x="-3"
                y="157"
                width="6"
                height="6"
                fill="none"
                stroke="rgba(232, 160, 255, 0.55)"
                strokeWidth="1"
              />
              <rect
                x="157"
                y="157"
                width="6"
                height="6"
                fill="none"
                stroke="rgba(232, 160, 255, 0.55)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>

      {/* Top darkness fade so upper content stays crisp and readable */}
      <div className="animated-grid-bg__vignette" />
    </div>
  )
}

export default AnimatedGridBackground
