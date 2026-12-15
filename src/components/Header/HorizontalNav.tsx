import React, { useRef, useState } from 'react'
import './HorizontalNav.css'

export interface HorizontalNavItem {
  id: string
  label: string
  href: string
  icon?: React.ReactNode
}

export interface HorizontalNavProps {
  items: HorizontalNavItem[]
  activeId: string
  onSelect: (id: string) => void
  ariaLabel?: string
  className?: string
}

/**
 * Horizontal navigation bar variant based on the Design System's
 * AnimatedNavHorizontal component, featuring a sliding hover/focus glow pill
 * and a bottom active-page indicator.
 */
const HorizontalNav: React.FC<HorizontalNavProps> = ({
  items,
  activeId,
  onSelect,
  ariaLabel = 'Primary navigation',
  className = '',
}) => {
  const navRef = useRef<HTMLElement>(null)
  const [hoverRect, setHoverRect] = useState({
    left: 0,
    width: 96,
    visible: false,
  })

  const moveGlowTo = (el: HTMLElement | null) => {
    const navEl = navRef.current
    if (!navEl || !el) return
    const navRect = navEl.getBoundingClientRect()
    const elRect = el.getBoundingClientRect()
    setHoverRect({
      left: elRect.left - navRect.left + navEl.scrollLeft,
      width: elRect.width,
      visible: true,
    })
  }

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      onMouseLeave={() => setHoverRect((prev) => ({ ...prev, visible: false }))}
      className={`horizontal-nav relative flex w-full items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2 ${className}`.trim()}
    >
      <div
        aria-hidden="true"
        style={{
          transform: `translateX(${hoverRect.left}px)`,
          width: `${hoverRect.width}px`,
          opacity: hoverRect.visible ? 1 : 0,
          transition:
            'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
        }}
        className="pb-nav-hover-glow pointer-events-none absolute top-2 bottom-2 left-0 z-0 rounded-xl"
      />

      {items.map((item) => {
        const isActive = activeId === item.id
        return (
          <div key={item.id} className="relative z-10 min-w-0 flex-1">
            <a
              href={item.href}
              onMouseEnter={(e) => moveGlowTo(e.currentTarget)}
              onFocus={(e) => moveGlowTo(e.currentTarget)}
              onClick={(e) => {
                e.preventDefault()
                onSelect(item.id)
              }}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'relative flex w-full items-center justify-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium no-underline',
                'transition-colors duration-150 cursor-pointer',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)]',
                isActive
                  ? 'active text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
              ].join(' ')}
            >
              {item.icon && (
                <span
                  aria-hidden="true"
                  className={`shrink-0 ${isActive ? 'text-[var(--color-primary)]' : ''}`}
                >
                  {item.icon}
                </span>
              )}
              <span className="truncate">{item.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-1 w-6 -translate-x-1/2 rounded-t-full bg-[var(--color-primary)] shadow-[var(--shadow-glow-pink)]"
                />
              )}
            </a>
          </div>
        )
      })}
    </nav>
  )
}

export default HorizontalNav
