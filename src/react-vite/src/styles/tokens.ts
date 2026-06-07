export const tokens = {
  color: {
    bg: "var(--color-bg)",
    fg: "var(--color-fg)",
    fgMuted: "var(--color-fg-muted)",
    primary: "var(--color-primary)",
    primaryFg: "var(--color-primary-fg)",
    danger: "var(--color-danger)",
    dangerFg: "var(--color-danger-fg)",
    border: "var(--color-border)",
  },
  space: {
    1: "var(--space-1)",
    2: "var(--space-2)",
    3: "var(--space-3)",
    4: "var(--space-4)",
    5: "var(--space-5)",
    6: "var(--space-6)",
    8: "var(--space-8)",
    10: "var(--space-10)",
    12: "var(--space-12)",
  },
  font: {
    sans: "var(--font-sans)",
    mono: "var(--font-mono)",
    size: {
      0: "var(--font-size-0)",
      1: "var(--font-size-1)",
      2: "var(--font-size-2)",
      3: "var(--font-size-3)",
      4: "var(--font-size-4)",
    },
    weight: {
      regular: "var(--font-weight-regular)",
      medium: "var(--font-weight-medium)",
      semibold: "var(--font-weight-semibold)",
      bold: "var(--font-weight-bold)",
    },
  },
  lineHeight: {
    tight: "var(--line-height-tight)",
    normal: "var(--line-height-normal)",
    relaxed: "var(--line-height-relaxed)",
  },
  radius: {
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    pill: "var(--radius-pill)",
  },
  shadow: {
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
  },
  duration: {
    fast: "var(--duration-fast)",
    base: "var(--duration-base)",
    slow: "var(--duration-slow)",
  },
  easing: {
    standard: "var(--easing-standard)",
    emphasized: "var(--easing-emphasized)",
  },
} as const;

export type Tokens = typeof tokens;
