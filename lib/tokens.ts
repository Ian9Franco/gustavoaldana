export const colors = {
  surface: {
    canvas: "#F4F3EE",
    subtle: "#E9E7DF",
    elevated: "#FFFFFF",
    inverse: "#12233F",
    inverseDeep: "#0C192E",
    smoked: "rgba(12, 25, 46, 0.82)",
    frosted: "linear-gradient(180deg, rgba(255,255,255,0.16), rgba(255,255,255,0.24))",
  },
  ink: {
    primary: "#12233F",
    secondary: "#46536A",
    muted: "#768296",
    inverse: "#FFFFFF",
    inverseMuted: "rgba(255, 255, 255, 0.72)",
  },
  border: {
    hairline: "rgba(18, 35, 63, 0.14)",
    strong: "rgba(18, 35, 63, 0.34)",
    inverse: "rgba(255, 255, 255, 0.22)",
  },
  accent: {
    gold: "#E1B857",
    goldLight: "#F2D27C",
    goldDeep: "#B88C2A",
    whatsapp: "#25D366",
    danger: "#B5382E",
  },
} as const;

export const brandInfo = {
  name: "Gustavo Aldana Propiedades",
  license: "COL. 2817 MORÓN",
  address: "Olavarría 488, Ituzaingó",
  phoneDisplay: "11 4041 5217",
  whatsappNumber: "5491140415217",
} as const;

export const typography = {
  sans: "var(--font-jakarta), system-ui, sans-serif",
  mono: "var(--font-ibm-mono), ui-monospace, monospace",
  scale: {
    displayXl: { label: "Display XL", size: "clamp(2.5rem, 6vw, 5.25rem)", weight: 300, tracking: "-0.03em" },
    displayLg: { label: "Display LG", size: "clamp(2rem, 4.2vw, 3.75rem)", weight: 300, tracking: "-0.025em" },
    displayMd: { label: "Display MD", size: "clamp(1.5rem, 2.6vw, 2.25rem)", weight: 400, tracking: "-0.02em" },
    bodyLg: { label: "Body LG", size: "1.125rem", weight: 400, tracking: "-0.01em" },
    body: { label: "Body", size: "0.9375rem", weight: 400, tracking: "0em" },
    monoLabel: { label: "Mono Label (+ / ↳)", size: "0.6875rem", weight: 400, tracking: "0.09em" },
  },
} as const;

export const radii = {
  none: "0px",
  pill: "9999px",
} as const;

export const spacing = {
  containerMax: "1440px",
  sectionY: "clamp(4.5rem, 8vw, 8.5rem)",
  hairlineWidth: "1px",
  glassBlur: "32px",
} as const;

export const tokens = {
  colors,
  brandInfo,
  typography,
  radii,
  spacing,
} as const;
