import { jsxs as o, jsx as e, Fragment as $ } from "react/jsx-runtime";
import { AlertCircle as P, AlertTriangle as F, CheckCircle2 as T, Info as D, X as _, ChevronDown as A, Loader2 as H, ArrowLeft as S, ArrowRight as B, Check as O, Copy as U, Inbox as z, ImageOff as Z } from "lucide-react";
import { useState as h, useRef as V, useId as g, useEffect as M } from "react";
const Y = {
  info: {
    container: "pb-alert-neon pb-alert-neon-info bg-primary/10 border-primary/50 text-text-primary",
    iconColor: "text-primary",
    Icon: D
  },
  success: {
    container: "pb-alert-neon pb-alert-neon-success bg-status-success/10 border-status-success/50 text-text-primary",
    iconColor: "text-status-success",
    Icon: T
  },
  warning: {
    container: "pb-alert-neon pb-alert-neon-warning bg-status-warning/10 border-status-warning/50 text-text-primary",
    iconColor: "text-status-warning",
    Icon: F
  },
  danger: {
    container: "pb-alert-neon pb-alert-neon-danger bg-status-error/10 border-status-error/50 text-text-primary",
    iconColor: "text-status-error",
    Icon: P
  }
};
function G({
  variant: t = "info",
  title: r,
  children: s,
  onDismiss: l,
  className: n = ""
}) {
  const { container: i, iconColor: d, Icon: a } = Y[t];
  return /* @__PURE__ */ o(
    "div",
    {
      role: "alert",
      className: [
        "flex items-start gap-3 rounded-lg border p-4 text-sm",
        i,
        n
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e(
          a,
          {
            className: `h-5 w-5 shrink-0 mt-0.5 ${d}`,
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ o("div", { className: "flex-1 min-w-0", children: [
          r && /* @__PURE__ */ e("p", { className: "font-semibold text-text-primary", children: r }),
          /* @__PURE__ */ e("div", { className: r ? "mt-1 text-text-secondary" : "", children: s })
        ] }),
        l && /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: l,
            "aria-label": "Dismiss alert",
            className: "rounded-md p-1 text-text-secondary hover:bg-elevated hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer",
            children: /* @__PURE__ */ e(_, { className: "h-4 w-4", "aria-hidden": "true" })
          }
        )
      ]
    }
  );
}
function he({
  items: t,
  activeId: r,
  onSelect: s,
  collapsed: l = !1,
  ariaLabel: n = "Primary navigation"
}) {
  const [i, d] = h(r), [a, c] = h({ top: 0, height: 40, visible: !1 }), u = V(null), m = (b) => {
    const p = u.current;
    if (!p) return;
    const x = p.getBoundingClientRect(), f = b.getBoundingClientRect();
    c({ top: f.top - x.top + p.scrollTop, height: f.height, visible: !0 });
  };
  return /* @__PURE__ */ o(
    "nav",
    {
      ref: u,
      "aria-label": n,
      onMouseLeave: () => c((b) => ({ ...b, visible: !1 })),
      className: "relative flex-1 overflow-y-auto p-2.5 space-y-1",
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            "aria-hidden": "true",
            style: {
              transform: `translateY(${a.top}px)`,
              height: `${a.height}px`,
              opacity: a.visible ? 1 : 0,
              background: "linear-gradient(90deg, color-mix(in srgb, var(--color-elevated) 65%, transparent) 0%, color-mix(in srgb, var(--color-primary) 20%, transparent) 45%, color-mix(in srgb, var(--color-primary) 45%, transparent) 100%)",
              transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), height 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease"
            },
            className: "pointer-events-none absolute left-2.5 right-2.5 top-0 z-0 rounded-xl"
          }
        ),
        t.map(({ id: b, label: p, Icon: x, children: f }) => {
          const y = r === b, w = !!(f != null && f.length) && !l, k = w && i === b;
          return /* @__PURE__ */ o("div", { className: "relative z-10 space-y-1", children: [
            /* @__PURE__ */ o(
              "button",
              {
                type: "button",
                title: l ? p : void 0,
                onMouseEnter: (v) => m(v.currentTarget),
                onFocus: (v) => m(v.currentTarget),
                onClick: () => {
                  s(b), f != null && f.length && d((v) => v === b ? null : b);
                },
                "aria-current": y ? "page" : void 0,
                className: [
                  "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium",
                  "transition-colors duration-150 cursor-pointer text-left",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary",
                  l ? "justify-center px-2" : "",
                  y ? "text-text-primary" : "text-text-secondary hover:text-text-primary"
                ].join(" "),
                children: [
                  /* @__PURE__ */ e(x, { className: `h-4 w-4 shrink-0 ${y ? "text-primary" : ""}`, "aria-hidden": "true" }),
                  !l && /* @__PURE__ */ e("span", { className: "flex-1 truncate", children: p }),
                  w && /* @__PURE__ */ e(
                    A,
                    {
                      className: `h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${k ? "rotate-180" : ""}`,
                      "aria-hidden": "true"
                    }
                  ),
                  y && /* @__PURE__ */ e(
                    "span",
                    {
                      "aria-hidden": "true",
                      className: "absolute right-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-l-full bg-primary shadow-glow-pink"
                    }
                  )
                ]
              }
            ),
            w && /* @__PURE__ */ e(
              "div",
              {
                className: `grid transition-all duration-200 ease-out ${k ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`,
                children: /* @__PURE__ */ e("div", { className: "overflow-hidden pl-7 pr-1 space-y-0.5", children: f.map((v) => /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onMouseEnter: (R) => m(R.currentTarget),
                    onClick: () => s(b, v.id),
                    className: "w-full text-left rounded-lg px-2.5 py-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer",
                    children: v.label
                  },
                  v.id
                )) })
              }
            )
          ] }, b);
        })
      ]
    }
  );
}
const W = {
  sm: "h-12 w-12 text-base",
  md: "h-20 w-20 text-2xl",
  lg: "h-28 w-28 text-3xl"
}, q = {
  circle: "rounded-full",
  rounded: "rounded-xl",
  square: "rounded-sm"
};
function ge({
  src: t,
  alt: r,
  initials: s,
  size: l = "lg",
  shape: n = "circle"
}) {
  const [i, d] = h(!1);
  return /* @__PURE__ */ e(
    "div",
    {
      className: `aspect-square flex shrink-0 items-center justify-center overflow-hidden border-2 border-primary bg-surface shadow-glow-pink ${q[n]} ${W[l]}`,
      children: t && !i ? /* @__PURE__ */ e(
        "img",
        {
          src: t,
          alt: r,
          className: "h-full w-full object-cover grayscale contrast-110",
          onError: () => d(!0)
        }
      ) : /* @__PURE__ */ e("span", { className: "font-sans font-extrabold text-primary", "aria-hidden": "true", children: s })
    }
  );
}
const J = {
  pink: "bg-primary/15 text-primary border-primary/30",
  cyan: "bg-secondary/15 text-secondary border-secondary/30",
  success: "bg-status-success/15 text-status-success border-status-success/30",
  warning: "bg-status-warning/15 text-status-warning border-status-warning/30",
  danger: "bg-status-error/15 text-status-error border-status-error/30",
  neutral: "bg-elevated text-text-secondary border-border"
}, X = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-xs"
};
function ve({
  variant: t = "neutral",
  size: r = "md",
  className: s = "",
  children: l,
  ...n
}) {
  return /* @__PURE__ */ e(
    "span",
    {
      className: [
        "inline-flex items-center gap-1 rounded-full border",
        "font-medium leading-none whitespace-nowrap",
        J[t],
        X[r],
        s
      ].filter(Boolean).join(" "),
      ...n,
      children: l
    }
  );
}
const K = {
  hero: "min-h-[220px] p-6 md:p-8",
  inline: "min-h-[140px] p-5",
  compact: "min-h-[92px] p-4"
};
function ye({
  src: t,
  alt: r,
  title: s,
  subtitle: l,
  variant: n = "inline",
  align: i = "center",
  overlay: d = !0,
  actions: a,
  className: c = ""
}) {
  const u = i === "center";
  return /* @__PURE__ */ o(
    "section",
    {
      "aria-label": s ?? r,
      className: [
        "relative flex w-full flex-col justify-center overflow-hidden rounded-xl border border-border bg-bg",
        K[n],
        u ? "items-center text-center" : "items-start text-left",
        c
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e(
          "img",
          {
            src: t,
            alt: r,
            className: "pointer-events-none mx-auto max-h-24 w-auto max-w-full object-contain"
          }
        ),
        d && /* @__PURE__ */ e(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent"
          }
        ),
        (s || l || a) && /* @__PURE__ */ o(
          "div",
          {
            className: [
              "relative z-10 mt-3 flex flex-col gap-1.5",
              u ? "items-center" : "items-start"
            ].join(" "),
            children: [
              s && /* @__PURE__ */ e("h3", { className: "m-0 text-base font-bold text-text-primary", children: s }),
              l && /* @__PURE__ */ e("p", { className: "m-0 max-w-xl text-xs text-text-secondary", children: l }),
              a && /* @__PURE__ */ e("div", { className: "mt-2 flex flex-wrap gap-2", children: a })
            ]
          }
        )
      ]
    }
  );
}
const Q = {
  primary: "pb-btn-surface shadow-sm",
  secondary: "pb-btn-surface",
  ghost: "pb-btn-ghost",
  danger: "pb-btn-surface shadow-sm"
}, ee = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-md",
  md: "h-10 px-4 text-sm gap-2 rounded-md",
  lg: "h-12 px-6 text-base gap-2.5 rounded-lg"
};
function E({
  variant: t = "primary",
  size: r = "md",
  isLoading: s = !1,
  disabled: l = !1,
  leftIcon: n,
  rightIcon: i,
  className: d = "",
  type: a = "button",
  children: c,
  ...u
}) {
  return /* @__PURE__ */ o(
    "button",
    {
      type: a,
      disabled: l || s,
      "aria-busy": s || void 0,
      className: [
        "inline-flex items-center justify-center font-semibold",
        "transition-colors duration-150 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-secondary focus-visible:ring-offset-2",
        "focus-visible:ring-offset-bg",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        Q[t],
        ee[r],
        d
      ].filter(Boolean).join(" "),
      ...u,
      children: [
        s ? /* @__PURE__ */ e(H, { className: "h-4 w-4 animate-spin shrink-0", "aria-hidden": "true" }) : n && /* @__PURE__ */ e("span", { className: "shrink-0", children: n }),
        /* @__PURE__ */ e("span", { children: c }),
        !s && i && /* @__PURE__ */ e("span", { className: "shrink-0", children: i })
      ]
    }
  );
}
const re = {
  default: "pb-card-glow bg-surface border border-border",
  elevated: "pb-card-glow bg-elevated border border-border shadow-md",
  interactive: "pb-card-glow bg-surface border border-border transition-all duration-150 hover:border-primary/60 hover:shadow-glow-pink focus-within:border-secondary cursor-pointer"
};
function Ne({
  variant: t = "default",
  header: r,
  footer: s,
  backContent: l,
  className: n = "",
  onClick: i,
  onKeyDown: d,
  children: a,
  ...c
}) {
  const [u, m] = h(!1);
  return t === "flip" ? /* @__PURE__ */ e(
    "div",
    {
      role: "button",
      tabIndex: 0,
      "aria-pressed": u,
      "data-flipped": u,
      onClick: (x) => {
        m((f) => !f), i == null || i(x);
      },
      onKeyDown: (x) => {
        (x.key === "Enter" || x.key === " ") && (x.preventDefault(), m((f) => !f)), d == null || d(x);
      },
      className: `pb-card-flip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl ${n}`.trim(),
      ...c,
      children: /* @__PURE__ */ o("div", { className: "pb-card-flip-inner", children: [
        /* @__PURE__ */ o("div", { className: "pb-card-flip-face pb-card-flip-front flex flex-col justify-between p-5 text-on-primary", children: [
          r && /* @__PURE__ */ e("div", { className: "font-bold text-sm", children: r }),
          /* @__PURE__ */ e("div", { className: "flex-1 flex flex-col justify-center", children: a })
        ] }),
        /* @__PURE__ */ e("div", { className: "pb-card-flip-face pb-card-flip-back flex flex-col justify-center p-5 text-on-primary", children: l ?? a })
      ] })
    }
  ) : t === "gradient-border" ? /* @__PURE__ */ e("div", { className: `pb-card-gradient-border ${n}`.trim(), ...c, children: /* @__PURE__ */ o("div", { className: "rounded-[calc(var(--radius-xl)-2px)] bg-surface overflow-hidden flex flex-col h-full", children: [
    r && /* @__PURE__ */ e("div", { className: "px-5 py-4 border-b border-border", children: r }),
    /* @__PURE__ */ e("div", { className: "p-5 flex-1", children: a }),
    s && /* @__PURE__ */ e("div", { className: "px-5 py-3 border-t border-border bg-bg-alt/50", children: s })
  ] }) }) : /* @__PURE__ */ o(
    "div",
    {
      onClick: i,
      onKeyDown: d,
      className: ["rounded-xl overflow-hidden flex flex-col", re[t], n].filter(Boolean).join(" "),
      ...c,
      children: [
        r && /* @__PURE__ */ e("div", { className: "px-5 py-4 border-b border-border", children: r }),
        /* @__PURE__ */ e("div", { className: "p-5 flex-1", children: a }),
        s && /* @__PURE__ */ e("div", { className: "px-5 py-3 border-t border-border bg-bg-alt/50", children: s })
      ]
    }
  );
}
const C = [
  "radial-gradient(circle at 75% 30%, color-mix(in srgb, var(--color-primary) 42%, transparent), transparent 60%), linear-gradient(135deg, var(--color-bg) 0%, var(--color-elevated) 100%)",
  "radial-gradient(circle at 75% 30%, color-mix(in srgb, var(--color-violet) 42%, transparent), transparent 60%), linear-gradient(135deg, var(--color-bg) 0%, var(--color-elevated) 100%)",
  "radial-gradient(circle at 75% 30%, color-mix(in srgb, var(--color-cobalt) 42%, transparent), transparent 60%), linear-gradient(135deg, var(--color-bg) 0%, var(--color-elevated) 100%)",
  "radial-gradient(circle at 75% 30%, color-mix(in srgb, var(--color-secondary) 38%, transparent), transparent 60%), linear-gradient(135deg, var(--color-bg) 0%, var(--color-elevated) 100%)"
];
function te({ elements: t, actionLabel: r, ariaLabel: s, className: l = "", onSelectElement: n }) {
  const [i, d] = h(0);
  if (t.length === 0)
    return /* @__PURE__ */ e("div", { role: "region", "aria-roledescription": "carousel", "aria-label": s, className: `pb-carousel-hero flex items-center justify-center p-8 text-sm text-text-secondary ${l}`.trim(), children: "No carousel items available." });
  const a = i % t.length, c = t[a], u = t.slice(0, 4), m = (a + 1) / t.length * 100, b = (p) => String(p + 1).padStart(2, "0");
  return /* @__PURE__ */ o(
    "div",
    {
      role: "region",
      "aria-roledescription": "carousel",
      "aria-label": s,
      className: `pb-carousel-hero flex flex-col justify-between p-6 md:p-8 ${l}`.trim(),
      children: [
        /* @__PURE__ */ e("div", { className: "pb-carousel-backdrop", style: c.imageUrl ? void 0 : { background: C[a % C.length] }, "aria-hidden": "true", children: c.imageUrl && /* @__PURE__ */ e("img", { src: c.imageUrl, alt: "", className: "pb-carousel-backdrop-img" }) }, `bg-${c.id}`),
        /* @__PURE__ */ e("div", { className: "pb-carousel-fade", "aria-hidden": "true" }),
        /* @__PURE__ */ o("div", { className: "relative z-10 grid gap-6 lg:grid-cols-12 lg:items-end", children: [
          /* @__PURE__ */ o("div", { className: "pb-carousel-details space-y-3 lg:col-span-6", children: [
            /* @__PURE__ */ e("div", { className: "pb-carousel-accent", "aria-hidden": "true" }),
            c.subtitle && /* @__PURE__ */ e("p", { className: "font-mono text-xs uppercase tracking-wider text-text-secondary", children: c.subtitle }),
            /* @__PURE__ */ e("h3", { className: "font-title text-2xl font-bold text-text-primary md:text-3xl", children: c.title }),
            /* @__PURE__ */ e("p", { className: "max-w-md text-sm text-text-secondary", children: c.summary }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: c.tags.map((p) => /* @__PURE__ */ e("span", { className: "rounded bg-primary/15 border border-primary/35 px-2 py-0.5 font-mono text-[11px] text-primary-hover", children: p }, p)) }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: () => n == null ? void 0 : n(c),
                className: "mt-2 inline-flex items-center rounded-lg border border-primary bg-primary px-4 py-2 font-sans text-xs font-semibold text-on-primary transition hover:bg-primary-hover cursor-pointer",
                children: r
              }
            )
          ] }, c.id),
          /* @__PURE__ */ o("div", { className: "space-y-4 lg:col-span-6", children: [
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", role: "tablist", "aria-label": "Slide tiles", children: u.map((p, x) => {
              const f = x === a;
              return /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": f,
                  "aria-label": `Select ${p.title}`,
                  "data-active": f,
                  onClick: () => d(x),
                  className: "pb-carousel-tile flex aspect-[3/4] flex-col justify-end p-2.5 text-left cursor-pointer",
                  style: p.imageUrl ? void 0 : { background: C[x % C.length] },
                  children: [
                    p.imageUrl && /* @__PURE__ */ e("img", { src: p.imageUrl, alt: "", className: "absolute inset-0 h-full w-full object-cover", "aria-hidden": "true" }),
                    /* @__PURE__ */ e("div", { className: "pb-carousel-tile-fade", "aria-hidden": "true" }),
                    /* @__PURE__ */ e("span", { className: "relative z-10 font-mono text-[10px] text-text-secondary", children: p.subtitle ?? `Item ${b(x)}` }),
                    /* @__PURE__ */ e("span", { className: "relative z-10 truncate text-xs font-bold text-text-primary", children: p.title })
                  ]
                },
                p.id
              );
            }) }),
            /* @__PURE__ */ o("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": "Previous slide",
                  onClick: () => d((p) => (p - 1 + t.length) % t.length),
                  className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface/80 text-text-secondary transition hover:border-primary hover:text-primary cursor-pointer",
                  children: /* @__PURE__ */ e(S, { className: "h-4 w-4", "aria-hidden": "true" })
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  "aria-label": "Next slide",
                  onClick: () => d((p) => (p + 1) % t.length),
                  className: "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface/80 text-text-secondary transition hover:border-primary hover:text-primary cursor-pointer",
                  children: /* @__PURE__ */ e(B, { className: "h-4 w-4", "aria-hidden": "true" })
                }
              ),
              /* @__PURE__ */ e("div", { className: "h-1 flex-1 overflow-hidden rounded-full bg-border", children: /* @__PURE__ */ e("div", { className: "pb-carousel-progress-fill h-full rounded-full bg-primary", style: { width: `${m}%` } }) }),
              /* @__PURE__ */ o("span", { className: "font-mono text-xs text-text-primary", children: [
                b(a),
                " / ",
                b(t.length - 1)
              ] })
            ] })
          ] })
        ] })
      ]
    }
  );
}
function ae({
  elements: t,
  actionLabel: r,
  ariaLabel: s,
  className: l = "",
  onSelectElement: n
}) {
  const [i, d] = h(0), a = Math.max(1, Math.ceil(t.length / 2)), c = i % a, u = t.slice(c * 2, c * 2 + 2);
  return t.length === 0 ? /* @__PURE__ */ e(
    "div",
    {
      role: "region",
      "aria-roledescription": "carousel",
      "aria-label": s,
      className: `pb-carousel-projects rounded-xl border border-border bg-surface p-6 text-center text-sm text-text-secondary ${l}`.trim(),
      children: "No carousel items available."
    }
  ) : /* @__PURE__ */ o(
    "div",
    {
      role: "region",
      "aria-roledescription": "carousel",
      "aria-label": s,
      className: `pb-carousel-projects space-y-3 ${l}`.trim(),
      children: [
        /* @__PURE__ */ o("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ o("span", { className: "font-mono text-xs text-text-secondary", children: [
            "Slide ",
            c + 1,
            " / ",
            a
          ] }),
          /* @__PURE__ */ o("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "Previous projects",
                onClick: () => d((m) => (m - 1 + a) % a),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition hover:border-primary hover:text-primary cursor-pointer",
                children: /* @__PURE__ */ e(S, { className: "h-4 w-4", "aria-hidden": "true" })
              }
            ),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                "aria-label": "Next projects",
                onClick: () => d((m) => (m + 1) % a),
                className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition hover:border-primary hover:text-primary cursor-pointer",
                children: /* @__PURE__ */ e(B, { className: "h-4 w-4", "aria-hidden": "true" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2", children: u.map((m) => /* @__PURE__ */ o(
          "article",
          {
            className: "group flex flex-col justify-between rounded-xl border border-border bg-surface p-4 transition hover:-translate-y-0.5 hover:border-primary hover:shadow-glow-pink",
            children: [
              /* @__PURE__ */ o("div", { className: "mb-3 flex aspect-video flex-col justify-between rounded-lg border border-border bg-elevated p-3", children: [
                /* @__PURE__ */ o("div", { className: "flex gap-1.5", "aria-hidden": "true", children: [
                  /* @__PURE__ */ e("span", { className: "h-2 w-2 rounded-full bg-primary/80" }),
                  /* @__PURE__ */ e("span", { className: "h-2 w-2 rounded-full bg-border" }),
                  /* @__PURE__ */ e("span", { className: "h-2 w-2 rounded-full bg-border" })
                ] }),
                /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-1.5", children: m.tags.map((b) => /* @__PURE__ */ e("span", { className: "rounded bg-primary/15 border border-primary/35 px-1.5 py-0.5 font-mono text-[11px] text-primary-hover", children: b }, b)) })
              ] }),
              /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-text-primary", children: m.title }),
              /* @__PURE__ */ e("p", { className: "mt-1 text-xs text-text-secondary", children: m.summary }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => n == null ? void 0 : n(m),
                  className: "mt-3 self-start font-sans text-xs font-semibold text-primary hover:text-primary-hover cursor-pointer",
                  children: r
                }
              )
            ]
          },
          m.id
        )) }),
        /* @__PURE__ */ e("div", { role: "tablist", "aria-label": "Carousel pages", className: "flex justify-center gap-2 pt-1", children: Array.from({ length: a }, (m, b) => /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": c === b,
            "aria-label": `Slide ${b + 1}`,
            onClick: () => d(b),
            className: c === b ? "h-2 w-6 rounded-full bg-primary transition-all cursor-pointer" : "h-2 w-2 rounded-full bg-border hover:bg-text-secondary transition-all cursor-pointer"
          },
          b
        )) })
      ]
    }
  );
}
function se({
  elements: t,
  variant: r = "hero",
  actionLabel: s = "View Details →",
  ariaLabel: l = "Featured elements",
  className: n = "",
  onSelectElement: i
}) {
  return r === "projects" ? /* @__PURE__ */ e(
    ae,
    {
      elements: t,
      actionLabel: s,
      ariaLabel: l,
      className: n,
      onSelectElement: i
    }
  ) : /* @__PURE__ */ e(
    te,
    {
      elements: t,
      actionLabel: s,
      ariaLabel: l,
      className: n,
      onSelectElement: i
    }
  );
}
function we({
  label: t,
  helperText: r,
  id: s,
  className: l = "",
  disabled: n = !1,
  ...i
}) {
  const d = g(), a = s ?? d, c = `${a}-helper`;
  return /* @__PURE__ */ o("div", { className: `flex flex-col gap-1 ${l}`.trim(), children: [
    /* @__PURE__ */ o(
      "label",
      {
        htmlFor: a,
        className: [
          "inline-flex items-center gap-2.5 select-none",
          n ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        ].join(" "),
        children: [
          /* @__PURE__ */ e(
            "input",
            {
              id: a,
              type: "checkbox",
              disabled: n,
              "aria-describedby": r ? c : void 0,
              className: "peer sr-only",
              ...i
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: [
                "pb-checkbox-box rounded-sm",
                "peer-focus-visible:outline-none peer-focus-visible:ring-2",
                "peer-focus-visible:ring-secondary peer-focus-visible:ring-offset-2",
                "peer-focus-visible:ring-offset-bg"
              ].join(" "),
              children: /* @__PURE__ */ o(
                "svg",
                {
                  width: "18",
                  height: "18",
                  viewBox: "0 0 18 18",
                  "aria-hidden": "true",
                  className: "pb-checkbox-svg",
                  children: [
                    /* @__PURE__ */ e("path", { d: "M1,9 L1,3.5 C1,2 2,1 3.5,1 L14.5,1 C16,1 17,2 17,3.5 L17,14.5 C17,16 16,17 14.5,17 L3.5,17 C2,17 1,16 1,14.5 L1,9 Z" }),
                    /* @__PURE__ */ e("polyline", { points: "1 9 7 14 15 4" })
                  ]
                }
              )
            }
          ),
          t && /* @__PURE__ */ e("span", { className: "text-sm font-medium text-text-primary peer-checked:text-primary transition-colors duration-150", children: t })
        ]
      }
    ),
    r && /* @__PURE__ */ e("p", { id: c, className: "pl-7 text-xs text-text-secondary", children: r })
  ] });
}
function ke({
  code: t,
  language: r = "tsx",
  title: s,
  className: l = ""
}) {
  const [n, i] = h(!1);
  M(() => {
    if (!n) return;
    const a = window.setTimeout(() => i(!1), 2e3);
    return () => window.clearTimeout(a);
  }, [n]);
  const d = async () => {
    try {
      await navigator.clipboard.writeText(t), i(!0);
    } catch {
      i(!1);
    }
  };
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        "rounded-lg border border-border bg-bg-alt overflow-hidden",
        l
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ o("div", { className: "flex items-center justify-between px-4 py-2 border-b border-border bg-surface", children: [
          /* @__PURE__ */ e("span", { className: "text-xs font-mono text-text-secondary", children: s ?? r }),
          /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              onClick: d,
              "aria-label": n ? "Copied to clipboard" : "Copy code",
              className: "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-text-secondary hover:bg-elevated hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer",
              children: n ? /* @__PURE__ */ o($, { children: [
                /* @__PURE__ */ e(O, { className: "h-3.5 w-3.5 text-status-success", "aria-hidden": "true" }),
                /* @__PURE__ */ e("span", { className: "text-status-success", children: "Copied" })
              ] }) : /* @__PURE__ */ o($, { children: [
                /* @__PURE__ */ e(U, { className: "h-3.5 w-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ e("span", { children: "Copy" })
              ] })
            }
          )
        ] }),
        /* @__PURE__ */ e("pre", { className: "p-4 overflow-x-auto text-xs font-mono leading-relaxed text-text-primary", children: /* @__PURE__ */ e("code", { children: t }) })
      ]
    }
  );
}
function L({
  title: t = "No items found",
  message: r = "Try adjusting your search or filter criteria.",
  actionLabel: s = "Reset Filters",
  onAction: l,
  icon: n,
  className: i = ""
}) {
  return /* @__PURE__ */ o(
    "div",
    {
      className: [
        "flex flex-col items-center justify-center text-center",
        "rounded-xl border border-dashed border-border bg-surface/50 p-8",
        i
      ].filter(Boolean).join(" "),
      children: [
        /* @__PURE__ */ e("div", { className: "rounded-full bg-elevated p-3 text-text-secondary mb-3", children: n ?? /* @__PURE__ */ e(z, { className: "h-6 w-6", "aria-hidden": "true" }) }),
        /* @__PURE__ */ e("h3", { className: "text-base font-semibold text-text-primary", children: t }),
        /* @__PURE__ */ e("p", { className: "mt-1 max-w-sm text-sm text-text-secondary", children: r }),
        l && /* @__PURE__ */ e(E, { variant: "secondary", onClick: l, className: "mt-4", children: s })
      ]
    }
  );
}
const ne = "M169.79,88.3c.84-5.89-1.12-9.67-1.12-9.67,5.61-5.19,6.87-16.54,6.59-24.95-.28-8.41-5.19-25.65-19.9-40.79C140.63-2.25,118.48,.14,118.48,.14c-1.06,12.43-6.56,20.44-14.44,26.07,4.7-8,7.94-16.12,9.53-24.39l-13.46,7.15,3.78-3.78c-15.12,4.12-29.88,16.03-44.15,37.85,1.73-5.12-1.02-8.81-10.51-10.37l-3.78,.28c-.08-1.42,.34-2.97,1.12-4.63C39.96,17.99,30.01,9.71,13.07,5.74,6.21,5.46,.88,3.08,.88,3.08-5.29,22,22.4,24.6,39.43,37.7c-7.8,12.59-12.79,26.11,-12.19,41.49,3.13,6.59,9.86,9.55,17.24,11.84h17.66c13.1-3.95,20.72-9.8,25.95-16.47-1.73,7.8-7.62,13.69-16.14,18.36,11.97,5.53,16.33,10.31,15.56,14.58l.58,.56c9.95-1.4,19.89-2.8,29.84-4.21,0,0,-.84,5.33,6.59,5.61,7.43,.28,11.91-6.17,11.91-6.17v-7.43c1.09-.48,2.44-1.22,3.82-2.36,2.5-2.06,3.84-4.41,4.52-5.88,.43-.15,1.04-.39,1.75-.74,3.27-1.62,6.57,1.18,6.59,1.53,0,0,0,0,0,0,0,0-3.81,6.49-9.81,10.37-2.38,1.54-7.57,12.64,12.62,12.19,20.75-3.08,12.34-12.05,12.34-12.05l-.42-4.63s1.12-.14,1.96-6.03ZM91.66,54.57c-1.23-3.6-1.79-6.86-7.66-8.13-9.26-1.13-11.95-13.36,1.13-21.35-2.77,3.66-5.14,6.87-5.97,9.85-.95,3.39,1.2,6.81,4.63,7.6,4.88,1.13,9.18-1.33,13.07-6.35-3.46,6.43-4.03,9.91-5.2,18.38Z", ie = "M54.99,98.9c.75-.15,1.23,2.59,2.94,2.94,1.36,.28,2.19-1.22,4.35-2.66,3.15-2.11,6.71-2.44,8.97-2.24,1.54,.13,5.32,.45,6.59,3.08,1.06,2.2-.25,4.72-.56,5.33-2.19,4.22-7.46,5.06-8.27,5.19-6.3,1-13.54-2.59-14.72-7.29-.49-1.96,.04-4.22,.7-4.35Z";
function oe(t) {
  const r = t.split(" ");
  if (r.length <= 5) return [t, ""];
  const s = Math.ceil(r.length / 2);
  return [r.slice(0, s).join(" "), r.slice(s).join(" ")];
}
function Ce({
  code: t = "404",
  title: r = "Page Not Found",
  message: s = "The page you are looking for moved, vanished, or never existed...",
  actionLabel: l = "Return Home",
  homeHref: n = "/",
  onAction: i,
  compact: d = !1,
  className: a = ""
}) {
  const c = g().replace(/:/g, ""), u = `pb-404-grad-${c}`, m = `pb-404-mask-${c}`, [b, p] = oe(s), x = ["pb-404", d ? "pb-404--compact" : "", a].filter(Boolean).join(" ");
  return /* @__PURE__ */ o("section", { className: x, "aria-labelledby": "pb-404-title", children: [
    /* @__PURE__ */ o("h1", { id: "pb-404-title", className: "pb-404__sr", children: [
      t,
      " - ",
      r
    ] }),
    /* @__PURE__ */ e("p", { className: "pb-404__sr", children: s }),
    /* @__PURE__ */ o("div", { className: "pb-404__stage", children: [
      /* @__PURE__ */ o(
        "svg",
        {
          className: "pb-404__scene",
          viewBox: "0 0 1000 720",
          preserveAspectRatio: "xMidYMid meet",
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ o("defs", { children: [
              /* @__PURE__ */ o("linearGradient", { id: u, x1: "0", y1: "0", x2: "0", y2: "1", children: [
                /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#00e4c8", stopOpacity: "0.38" }),
                /* @__PURE__ */ e("stop", { offset: "68%", stopColor: "#e4007c", stopOpacity: "0.18" }),
                /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#e4007c", stopOpacity: "0.05" })
              ] }),
              /* @__PURE__ */ o("mask", { id: m, children: [
                /* @__PURE__ */ e("rect", { width: "1000", height: "720", fill: "#1a1a1a" }),
                /* @__PURE__ */ e("g", { className: "pb-404__beam", children: /* @__PURE__ */ e("polygon", { points: "476,26 524,26 920,720 80,720", fill: "#ffffff" }) })
              ] })
            ] }),
            /* @__PURE__ */ o("g", { mask: `url(#${m})`, children: [
              /* @__PURE__ */ e("text", { x: "500", y: "310", textAnchor: "middle", className: "pb-404__svg-code", children: t }),
              /* @__PURE__ */ e("text", { x: "500", y: "366", textAnchor: "middle", className: "pb-404__svg-title", children: r.toUpperCase() }),
              /* @__PURE__ */ e("text", { x: "500", y: "406", textAnchor: "middle", className: "pb-404__svg-msg", children: b }),
              p && /* @__PURE__ */ e("text", { x: "500", y: "430", textAnchor: "middle", className: "pb-404__svg-msg", children: p }),
              /* @__PURE__ */ o("g", { transform: "translate(445, 575) scale(0.62)", fill: "#E4007C", children: [
                /* @__PURE__ */ e("path", { d: ie }),
                /* @__PURE__ */ e("path", { d: ne })
              ] })
            ] }),
            /* @__PURE__ */ o("g", { className: "pb-404__beam", children: [
              /* @__PURE__ */ e("line", { x1: "500", y1: "0", x2: "500", y2: "16", stroke: "#e4007c", strokeWidth: "2" }),
              /* @__PURE__ */ e("rect", { x: "468", y: "14", width: "64", height: "14", rx: "7", fill: "#00e4c8" }),
              /* @__PURE__ */ e("polygon", { points: "476,26 524,26 920,720 80,720", fill: `url(#${u})` })
            ] })
          ]
        }
      ),
      i ? /* @__PURE__ */ e("button", { type: "button", className: "pb-404__cta pb-btn-surface", onClick: i, children: l }) : /* @__PURE__ */ e("a", { href: n, className: "pb-404__cta pb-btn-surface", children: l })
    ] })
  ] });
}
const le = {
  auto: "",
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square"
}, ce = {
  none: "rounded-none",
  md: "rounded-lg",
  lg: "rounded-xl",
  full: "rounded-full"
};
function $e({
  src: t,
  alt: r,
  caption: s,
  aspectRatio: l = "auto",
  fit: n = "contain",
  rounded: i = "lg",
  bordered: d = !0,
  fallbackText: a,
  className: c = "",
  onError: u,
  ...m
}) {
  const [b, p] = h(!1), x = [
    "relative overflow-hidden bg-surface",
    le[l],
    ce[i],
    d ? "border border-border" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ o("figure", { className: "m-0 flex flex-col gap-2", children: [
    /* @__PURE__ */ e("div", { className: x, children: b ? /* @__PURE__ */ o(
      "div",
      {
        role: "img",
        "aria-label": r,
        className: "flex h-full min-h-[120px] w-full flex-col items-center justify-center gap-2 p-4 text-center text-text-secondary",
        children: [
          /* @__PURE__ */ e(Z, { className: "h-6 w-6 text-primary", "aria-hidden": "true" }),
          /* @__PURE__ */ e("span", { className: "text-xs font-medium", children: a ?? r })
        ]
      }
    ) : /* @__PURE__ */ e(
      "img",
      {
        src: t,
        alt: r,
        onError: (f) => {
          p(!0), u == null || u(f);
        },
        className: [
          "block h-full w-full",
          n === "cover" ? "object-cover" : "object-contain"
        ].join(" "),
        ...m
      }
    ) }),
    s && /* @__PURE__ */ e("figcaption", { className: "text-xs text-text-secondary", children: s })
  ] });
}
function je({
  label: t,
  helperText: r,
  error: s,
  leftIcon: l,
  id: n,
  className: i = "",
  disabled: d = !1,
  ...a
}) {
  const c = g(), u = n ?? c, m = `${u}-helper`, b = `${u}-error`, p = [
    s ? b : null,
    r && !s ? m : null
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ o("div", { className: "flex flex-col gap-1.5 w-full", children: [
    t && /* @__PURE__ */ e(
      "label",
      {
        htmlFor: u,
        className: "text-sm font-medium text-text-primary",
        children: t
      }
    ),
    /* @__PURE__ */ o("div", { className: "relative flex items-center", children: [
      l && /* @__PURE__ */ e(
        "span",
        {
          className: "absolute left-3 text-text-secondary pointer-events-none",
          "aria-hidden": "true",
          children: l
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          id: u,
          disabled: d,
          "aria-invalid": !!s || void 0,
          "aria-describedby": p || void 0,
          className: [
            "w-full h-10 rounded-md border bg-surface text-sm",
            "text-text-primary placeholder:text-text-secondary",
            "transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            l ? "pl-9 pr-3" : "px-3",
            s ? "border-status-error focus-visible:ring-status-error" : "border-border focus-visible:border-primary focus-visible:ring-primary",
            i
          ].filter(Boolean).join(" "),
          ...a
        }
      )
    ] }),
    s ? /* @__PURE__ */ e("p", { id: b, role: "alert", className: "text-xs text-status-error", children: s }) : r && /* @__PURE__ */ e("p", { id: m, className: "text-xs text-text-secondary", children: r })
  ] });
}
const de = {
  sm: "h-4 w-4",
  md: "h-7 w-7",
  lg: "h-10 w-10"
};
function Ie({ size: t = "md", label: r, className: s = "" }) {
  return /* @__PURE__ */ o(
    "div",
    {
      role: "status",
      "aria-label": r ?? "Loading",
      className: `inline-flex items-center gap-3 ${s}`.trim(),
      children: [
        /* @__PURE__ */ e(
          "span",
          {
            "aria-hidden": "true",
            className: `pb-loader-diamond inline-block rounded-xs ${de[t]}`
          }
        ),
        r && /* @__PURE__ */ e("span", { className: "font-mono text-xs font-medium text-text-secondary", children: r })
      ]
    }
  );
}
const pe = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl"
};
function _e({
  isOpen: t,
  onClose: r,
  title: s,
  description: l,
  children: n,
  footer: i,
  size: d = "md"
}) {
  const a = g(), c = g();
  return M(() => {
    if (!t) return;
    const u = (m) => {
      m.key === "Escape" && r();
    };
    return document.addEventListener("keydown", u), () => document.removeEventListener("keydown", u);
  }, [t, r]), t ? /* @__PURE__ */ e(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/75 backdrop-blur-sm",
      onClick: (u) => {
        u.target === u.currentTarget && r();
      },
      children: /* @__PURE__ */ o(
        "div",
        {
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": a,
          "aria-describedby": l ? c : void 0,
          className: [
            "w-full rounded-xl border border-border bg-surface shadow-md",
            "overflow-hidden flex flex-col max-h-[90vh]",
            pe[d]
          ].join(" "),
          children: [
            /* @__PURE__ */ o("div", { className: "flex items-start justify-between gap-4 px-5 py-4 border-b border-border", children: [
              /* @__PURE__ */ o("div", { children: [
                /* @__PURE__ */ e(
                  "h2",
                  {
                    id: a,
                    className: "text-lg font-semibold text-text-primary",
                    children: s
                  }
                ),
                l && /* @__PURE__ */ e(
                  "p",
                  {
                    id: c,
                    className: "mt-1 text-sm text-text-secondary",
                    children: l
                  }
                )
              ] }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: r,
                  "aria-label": "Close modal",
                  className: "rounded-md p-1.5 text-text-secondary hover:bg-elevated hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer",
                  children: /* @__PURE__ */ e(_, { className: "h-4 w-4", "aria-hidden": "true" })
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "p-5 overflow-y-auto flex-1", children: n }),
            i && /* @__PURE__ */ e("div", { className: "px-5 py-3 border-t border-border bg-bg-alt/50 flex items-center justify-end gap-3", children: i })
          ]
        }
      )
    }
  ) : null;
}
const j = {
  primary: "text-primary",
  secondary: "text-secondary",
  violet: "text-violet",
  cobalt: "text-cobalt",
  success: "text-status-success",
  warning: "text-status-warning",
  danger: "text-status-error"
}, N = (t) => Math.max(0, Math.min(100, t));
function Ae({
  variant: t = "single",
  value: r = 0,
  segments: s = [],
  total: l,
  label: n,
  showValue: i = !0,
  className: d = ""
}) {
  const a = t === "multi" && s.length > 0, c = a ? l ?? Math.max(1, s.reduce((p, x) => p + Math.max(0, x.count ?? x.value ?? 0), 0)) : 100, u = a ? s.reduce((p, x) => p + Math.max(0, x.count ?? x.value ?? 0), 0) : N(r), m = N(a ? u / Math.max(1, c) * 100 : r), b = a ? s.map((p) => {
    const x = Math.max(0, p.count ?? p.value ?? 0);
    return { ...p, count: x, width: N(x / Math.max(1, c) * 100) };
  }) : [{ id: "single", label: void 0, count: N(r), value: r, color: "primary", width: N(r) }];
  return /* @__PURE__ */ o("div", { className: `space-y-1.5 ${d}`.trim(), children: [
    (n || i) && /* @__PURE__ */ o("div", { className: "flex items-center justify-between font-mono text-xs", children: [
      /* @__PURE__ */ e("span", { className: "text-text-secondary", children: n ?? "Progress" }),
      i && /* @__PURE__ */ e("span", { className: "font-bold text-primary", children: a ? `${u} / ${c} items` : `${Math.round(m)}%` })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        role: "progressbar",
        "aria-label": n ?? "Progress",
        "aria-valuemin": 0,
        "aria-valuemax": a ? c : 100,
        "aria-valuenow": a ? u : Math.round(m),
        className: "pb-pixel-track flex h-4 w-full overflow-hidden p-0.5",
        children: b.map((p) => /* @__PURE__ */ e(
          "div",
          {
            title: p.label ? `${p.label}: ${p.count}` : void 0,
            className: `pb-pixel-fill h-full ${j[p.color ?? "primary"]}`,
            style: { width: `${p.width}%` }
          },
          p.id
        ))
      }
    ),
    a && b.some((p) => p.label) && /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-3 pt-0.5 font-mono text-[11px] text-text-secondary", children: b.map((p) => /* @__PURE__ */ o("span", { className: "inline-flex items-center gap-1.5", children: [
      /* @__PURE__ */ e("span", { className: `h-2 w-2 bg-current ${j[p.color ?? "primary"]}`, "aria-hidden": "true" }),
      /* @__PURE__ */ o("span", { children: [
        p.label,
        ": ",
        p.count
      ] })
    ] }, p.id)) })
  ] });
}
function Se({
  projects: t,
  actionLabel: r = "View Details →",
  onSelectProject: s
}) {
  return /* @__PURE__ */ e(
    se,
    {
      variant: "projects",
      elements: t,
      actionLabel: r,
      ariaLabel: "Featured projects",
      onSelectElement: s
    }
  );
}
function Be({
  label: t,
  helperText: r,
  id: s,
  className: l = "",
  disabled: n = !1,
  ...i
}) {
  const d = g(), a = s ?? d, c = `${a}-helper`;
  return /* @__PURE__ */ o("div", { className: `flex flex-col gap-1 ${l}`.trim(), children: [
    /* @__PURE__ */ o(
      "label",
      {
        htmlFor: a,
        className: [
          "inline-flex items-center gap-2.5 select-none",
          n ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        ].join(" "),
        children: [
          /* @__PURE__ */ e(
            "input",
            {
              id: a,
              type: "radio",
              disabled: n,
              "aria-describedby": r ? c : void 0,
              className: "peer sr-only",
              ...i
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: [
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                "border border-primary/70 bg-surface transition-colors duration-150",
                "peer-checked:border-primary",
                "peer-focus-visible:outline-none peer-focus-visible:ring-2",
                "peer-focus-visible:ring-secondary peer-focus-visible:ring-offset-2",
                "peer-focus-visible:ring-offset-bg",
                "[&>span]:scale-0 peer-checked:[&>span]:scale-100"
              ].join(" "),
              children: /* @__PURE__ */ e(
                "span",
                {
                  className: [
                    "h-2.5 w-2.5 rounded-full bg-primary",
                    "transition-transform duration-150"
                  ].join(" ")
                }
              )
            }
          ),
          t && /* @__PURE__ */ e("span", { className: "text-sm font-medium text-text-primary peer-checked:text-primary transition-colors duration-150", children: t })
        ]
      }
    ),
    r && /* @__PURE__ */ e("p", { id: c, className: "pl-7 text-xs text-text-secondary", children: r })
  ] });
}
function Me({
  label: t,
  options: r,
  placeholder: s,
  helperText: l,
  error: n,
  id: i,
  className: d = "",
  disabled: a = !1,
  ...c
}) {
  const u = g(), m = i ?? u, b = `${m}-helper`, p = `${m}-error`, x = [
    n ? p : null,
    l && !n ? b : null
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ o("div", { className: "flex flex-col gap-1.5 w-full", children: [
    t && /* @__PURE__ */ e(
      "label",
      {
        htmlFor: m,
        className: "text-sm font-medium text-text-primary",
        children: t
      }
    ),
    /* @__PURE__ */ o("div", { className: "relative", children: [
      /* @__PURE__ */ o(
        "select",
        {
          id: m,
          disabled: a,
          "aria-invalid": !!n || void 0,
          "aria-describedby": x || void 0,
          className: [
            "w-full h-10 appearance-none rounded-md border bg-surface px-3 pr-9 text-sm",
            "text-primary transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            n ? "border-status-error focus-visible:ring-status-error" : "border-primary/70 focus-visible:ring-primary",
            d
          ].filter(Boolean).join(" "),
          ...c,
          children: [
            s && /* @__PURE__ */ e("option", { value: "", disabled: !0, children: s }),
            r.map((f) => /* @__PURE__ */ e("option", { value: f.value, disabled: f.disabled, children: f.label }, f.value))
          ]
        }
      ),
      /* @__PURE__ */ e(
        A,
        {
          className: "pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-primary",
          "aria-hidden": "true"
        }
      )
    ] }),
    n ? /* @__PURE__ */ e("p", { id: p, role: "alert", className: "text-xs text-status-error", children: n }) : l && /* @__PURE__ */ e("p", { id: b, className: "text-xs text-text-secondary", children: l })
  ] });
}
function ue({
  lines: t = 3,
  decorative: r = !1,
  className: s = ""
}) {
  return /* @__PURE__ */ e(
    "div",
    {
      role: r ? void 0 : "status",
      "aria-busy": r ? void 0 : "true",
      "aria-label": r ? void 0 : "Loading",
      className: `space-y-2.5 animate-pulse ${s}`,
      children: Array.from({ length: t }).map((l, n) => {
        const i = n === 0 ? "w-1/2" : n === t - 1 ? "w-3/4" : "w-full";
        return /* @__PURE__ */ e(
          "div",
          {
            className: `h-3.5 rounded bg-elevated ${i}`
          },
          n
        );
      })
    }
  );
}
function Ee({
  status: t,
  title: r,
  message: s,
  actionLabel: l,
  onAction: n,
  skeletonCount: i = 3,
  className: d = ""
}) {
  return t === "loading" ? /* @__PURE__ */ e(
    "div",
    {
      role: "status",
      "aria-busy": "true",
      "aria-label": r ?? "Loading content",
      className: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${d}`,
      children: Array.from({ length: i }).map((a, c) => /* @__PURE__ */ e(
        "div",
        {
          className: "rounded-xl border border-border bg-surface p-5",
          children: /* @__PURE__ */ e(ue, { lines: 3, decorative: !0 })
        },
        c
      ))
    }
  ) : t === "error" ? /* @__PURE__ */ o("div", { className: `space-y-4 ${d}`, children: [
    /* @__PURE__ */ e(G, { variant: "danger", title: r ?? "Something went wrong", children: s ?? "Unable to load data. Please try again." }),
    n && /* @__PURE__ */ e(E, { variant: "primary", onClick: n, children: l ?? "Retry" })
  ] }) : /* @__PURE__ */ e(
    L,
    {
      title: r,
      message: s,
      actionLabel: l,
      onAction: n,
      className: d
    }
  );
}
function Le({
  label: t,
  helperText: r,
  id: s,
  checked: l,
  defaultChecked: n,
  onChange: i,
  className: d = "",
  disabled: a = !1,
  ...c
}) {
  const u = g(), m = s ?? u, b = `${m}-helper`, [p, x] = h(
    !!n
  ), f = l !== void 0, y = f ? l : p, w = (k) => {
    f || x(k.target.checked), i == null || i(k);
  };
  return /* @__PURE__ */ o("div", { className: `flex flex-col gap-1 ${d}`.trim(), children: [
    /* @__PURE__ */ o(
      "label",
      {
        htmlFor: m,
        className: [
          "inline-flex items-center gap-2.5 select-none",
          a ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        ].join(" "),
        children: [
          /* @__PURE__ */ e(
            "input",
            {
              id: m,
              type: "checkbox",
              role: "switch",
              "aria-checked": y,
              checked: l,
              defaultChecked: f ? void 0 : n,
              disabled: a,
              onChange: w,
              "aria-describedby": r ? b : void 0,
              className: "peer sr-only",
              ...c
            }
          ),
          /* @__PURE__ */ e(
            "span",
            {
              "aria-hidden": "true",
              className: [
                "relative inline-flex h-6 w-11 shrink-0 items-center",
                "rounded-full border border-primary/70 bg-surface",
                "transition-colors duration-150",
                "peer-checked:bg-primary",
                "peer-checked:border-primary",
                "peer-focus-visible:outline-none peer-focus-visible:ring-2",
                "peer-focus-visible:ring-secondary peer-focus-visible:ring-offset-2",
                "peer-focus-visible:ring-offset-bg",
                "[&>span]:translate-x-0.5 peer-checked:[&>span]:translate-x-5",
                "peer-checked:[&>span]:bg-on-primary"
              ].join(" "),
              children: /* @__PURE__ */ e(
                "span",
                {
                  className: [
                    "inline-block h-4 w-4 rounded-full bg-primary",
                    "transition-transform duration-150"
                  ].join(" ")
                }
              )
            }
          ),
          t && /* @__PURE__ */ e("span", { className: "text-sm font-medium text-text-primary", children: t })
        ]
      }
    ),
    r && /* @__PURE__ */ e("p", { id: b, className: "pl-13.5 text-xs text-text-secondary", children: r })
  ] });
}
function Re({
  columns: t,
  data: r,
  rowKey: s,
  emptyTitle: l = "No records",
  emptyMessage: n = "There are no rows to display.",
  className: i = ""
}) {
  return r.length === 0 ? /* @__PURE__ */ e(L, { title: l, message: n }) : /* @__PURE__ */ e(
    "div",
    {
      className: `overflow-x-auto rounded-xl border border-border bg-surface ${i}`,
      children: /* @__PURE__ */ o("table", { className: "w-full border-collapse text-left text-sm", children: [
        /* @__PURE__ */ e("thead", { className: "border-b border-border bg-elevated", children: /* @__PURE__ */ e("tr", { children: t.map((d) => /* @__PURE__ */ e(
          "th",
          {
            scope: "col",
            className: `px-4 py-3 text-xs font-semibold text-primary ${d.className ?? ""}`,
            children: d.header
          },
          d.key
        )) }) }),
        /* @__PURE__ */ e("tbody", { className: "divide-y divide-border", children: r.map((d, a) => /* @__PURE__ */ e("tr", { className: "hover:bg-elevated/50", children: t.map((c) => /* @__PURE__ */ e(
          "td",
          {
            className: `px-4 py-3 text-text-primary ${c.className ?? ""}`,
            children: c.render ? c.render(d) : String(d[c.key] ?? "")
          },
          c.key
        )) }, s(d, a))) })
      ] })
    }
  );
}
function Pe({
  items: t,
  activeId: r,
  onChange: s,
  ariaLabel: l = "Tabs",
  className: n = ""
}) {
  const i = g(), d = t.find((a) => a.id === r);
  return /* @__PURE__ */ o("div", { className: `space-y-4 ${n}`, children: [
    /* @__PURE__ */ e(
      "div",
      {
        role: "tablist",
        "aria-label": l,
        className: "inline-flex flex-wrap gap-1 rounded-lg border border-border bg-surface p-1",
        children: t.map((a) => {
          const c = a.id === r, u = `${i}-tab-${a.id}`, m = `${i}-panel-${a.id}`;
          return /* @__PURE__ */ e(
            "button",
            {
              id: u,
              type: "button",
              role: "tab",
              "aria-selected": c,
              "aria-controls": m,
              disabled: a.disabled,
              onClick: () => s(a.id),
              className: [
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-secondary cursor-pointer",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                c ? "bg-primary text-on-primary" : "text-text-secondary hover:bg-elevated hover:text-text-primary"
              ].join(" "),
              children: a.label
            },
            a.id
          );
        })
      }
    ),
    (d == null ? void 0 : d.content) !== void 0 && /* @__PURE__ */ e(
      "div",
      {
        id: `${i}-panel-${d.id}`,
        role: "tabpanel",
        "aria-labelledby": `${i}-tab-${d.id}`,
        children: d.content
      }
    )
  ] });
}
const I = {
  0: "#1e1e2a",
  1: "#4a1533",
  2: "#8f2461",
  3: "#b0005e",
  4: "#e4007c"
}, me = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
function Fe({ days: t, title: r = "Activity Heatmap", totalLabel: s = "1,600 events" }) {
  const [l, n] = h(null);
  return /* @__PURE__ */ o("div", { className: "rounded-xl border border-border bg-surface p-5 transition hover:border-primary hover:shadow-glow-pink", children: [
    /* @__PURE__ */ o("div", { className: "mb-3 flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ e("span", { className: "text-base font-bold text-text-primary", children: r }),
      /* @__PURE__ */ e("span", { className: "font-mono text-xs text-text-secondary", children: s })
    ] }),
    /* @__PURE__ */ o("div", { className: "overflow-x-auto pb-1", children: [
      /* @__PURE__ */ e("div", { className: "mb-1.5 grid grid-cols-12 text-[11px] font-mono text-text-secondary", children: me.map((i) => /* @__PURE__ */ e("span", { children: i }, i)) }),
      /* @__PURE__ */ e("div", { className: "grid grid-flow-col grid-rows-7 gap-[3px]", children: t.map((i) => /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          "aria-label": `${i.count} contributions on ${i.date}`,
          onMouseEnter: () => n(i),
          onFocus: () => n(i),
          className: "h-[11px] w-[11px] rounded-[2px] border border-white/5 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary",
          style: { backgroundColor: I[i.level] }
        },
        i.date
      )) })
    ] }),
    /* @__PURE__ */ o("div", { className: "mt-3 flex flex-wrap items-center justify-between gap-2 pt-1", children: [
      /* @__PURE__ */ e("span", { role: "status", className: "font-mono text-xs text-text-secondary", children: l ? `${l.count} events on ${l.date}` : "Hover or focus a cell to inspect activity" }),
      /* @__PURE__ */ o("div", { className: "flex items-center gap-1.5 font-mono text-[11px] text-text-secondary", children: [
        /* @__PURE__ */ e("span", { children: "Low" }),
        [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ e("span", { className: "h-[10px] w-[10px] rounded-[2px] border border-white/10", style: { backgroundColor: I[i] } }, i)),
        /* @__PURE__ */ e("span", { children: "High" })
      ] })
    ] })
  ] });
}
function Te({ title: t = "Distribution Breakdown", slices: r }) {
  const [s, l] = h(r[0]), n = 42, i = 2 * Math.PI * n;
  let d = 0;
  return /* @__PURE__ */ o("div", { className: "rounded-xl border border-border bg-surface p-5 transition hover:border-primary hover:shadow-glow-pink", children: [
    /* @__PURE__ */ e("div", { className: "mb-4 text-base font-bold text-text-primary", children: t }),
    /* @__PURE__ */ o("div", { className: "flex flex-col items-center gap-4", children: [
      /* @__PURE__ */ o("div", { className: "relative flex h-48 w-48 items-center justify-center", children: [
        /* @__PURE__ */ o("svg", { width: "192", height: "192", viewBox: "0 0 112 112", "aria-label": `${t} donut chart`, children: [
          /* @__PURE__ */ e("circle", { cx: "56", cy: "56", r: n, fill: "none", stroke: "#1e1e2a", strokeWidth: "14" }),
          r.map((a) => {
            const c = a.percent / 100 * i, u = d;
            return d += c, /* @__PURE__ */ e(
              "circle",
              {
                cx: "56",
                cy: "56",
                r: n,
                fill: "none",
                stroke: a.color,
                strokeWidth: s.name === a.name ? 16 : 14,
                strokeDasharray: `${c} ${i - c}`,
                strokeDashoffset: -u,
                transform: "rotate(-90 56 56)",
                role: "button",
                tabIndex: 0,
                "aria-label": `${a.name} ${a.percent}%`,
                onClick: () => l(a),
                className: "cursor-pointer transition-all"
              },
              a.name
            );
          })
        ] }),
        /* @__PURE__ */ o("div", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center", children: [
          /* @__PURE__ */ o("span", { className: "text-lg font-extrabold text-text-primary", children: [
            s.percent,
            "%"
          ] }),
          /* @__PURE__ */ e("span", { className: "max-w-[74px] truncate text-[10px] text-text-secondary", children: s.name })
        ] })
      ] }),
      /* @__PURE__ */ e("ul", { className: "m-0 grid w-full list-none grid-cols-2 gap-2 p-0", children: r.map((a) => /* @__PURE__ */ e("li", { children: /* @__PURE__ */ o(
        "button",
        {
          type: "button",
          onClick: () => l(a),
          className: `flex w-full items-center justify-between rounded-md px-2 py-1 text-xs cursor-pointer ${s.name === a.name ? "border border-primary/40 bg-elevated text-text-primary" : "text-text-secondary hover:text-text-primary"}`,
          children: [
            /* @__PURE__ */ o("span", { className: "flex items-center gap-1.5 truncate", children: [
              /* @__PURE__ */ e("span", { className: "h-2.5 w-2.5 shrink-0 rounded-full", style: { backgroundColor: a.color } }),
              /* @__PURE__ */ e("span", { className: "truncate", children: a.name })
            ] }),
            /* @__PURE__ */ o("span", { className: "font-mono", children: [
              a.percent,
              "%"
            ] })
          ]
        }
      ) }, a.name)) })
    ] })
  ] });
}
function De({ items: t }) {
  return /* @__PURE__ */ e("ol", { className: "relative m-0 flex list-none flex-col gap-4 border-l border-primary-deep pl-5", children: t.map((r) => /* @__PURE__ */ o("li", { className: "relative flex flex-col gap-0.5", children: [
    /* @__PURE__ */ e(
      "span",
      {
        "aria-hidden": "true",
        className: "absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_10px_rgba(228,0,124,0.5)]"
      }
    ),
    /* @__PURE__ */ e("span", { className: "font-mono text-xs font-semibold text-primary", children: r.year }),
    /* @__PURE__ */ e("strong", { className: "text-sm font-bold text-text-primary", children: r.title }),
    /* @__PURE__ */ e("span", { className: "text-xs text-text-secondary", children: r.subtitle })
  ] }, `${r.year}-${r.title}`)) });
}
function He({
  content: t,
  children: r,
  placement: s = "top",
  className: l = ""
}) {
  const [n, i] = h(!1), d = g(), a = s === "bottom" ? "top-full mt-2 left-1/2 -translate-x-1/2" : "bottom-full mb-2 left-1/2 -translate-x-1/2";
  return /* @__PURE__ */ o(
    "span",
    {
      className: `relative inline-flex ${l}`,
      onMouseEnter: () => i(!0),
      onMouseLeave: () => i(!1),
      onFocus: () => i(!0),
      onBlur: () => i(!1),
      children: [
        /* @__PURE__ */ e("span", { "aria-describedby": n ? d : void 0, children: r }),
        n && /* @__PURE__ */ e(
          "span",
          {
            id: d,
            role: "tooltip",
            className: [
              "pointer-events-none absolute z-40 whitespace-nowrap rounded-md",
              "border border-border bg-elevated px-2.5 py-1 text-xs",
              "font-medium text-text-primary shadow-md",
              a
            ].join(" "),
            children: t
          }
        )
      ]
    }
  );
}
export {
  G as Alert,
  he as AnimatedNav,
  ge as Avatar,
  ve as Badge,
  ye as Banner,
  E as Button,
  Ne as Card,
  se as Carousel,
  we as Checkbox,
  ke as CodeBlock,
  Fe as ContributionHeatmap,
  Te as DonutChart,
  L as EmptyState,
  Ce as ErrorPage404,
  $e as Image,
  je as Input,
  Ie as Loader,
  _e as Modal,
  Ae as ProgressBar,
  Se as ProjectsCarousel,
  Be as Radio,
  Me as Select,
  ue as Skeleton,
  Ee as StateView,
  Le as Switch,
  Re as Table,
  Pe as Tabs,
  De as Timeline,
  He as Tooltip
};
