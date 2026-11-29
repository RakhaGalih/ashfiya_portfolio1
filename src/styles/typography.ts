export const FONT_SIZES = {
  display: { desktop: "64px", mobile: "40px" },
  h1: { desktop: "44px", mobile: "30px" },
  h2: { desktop: "34px", mobile: "26px" },
  h3: { desktop: "24px", mobile: "20px" },
  h4: { desktop: "19px", mobile: "17px" },
  subtitle: { desktop: "18px", mobile: "16px" },
  body: { desktop: "16px", mobile: "15px" },
  small: { desktop: "14px", mobile: "13px" },
  label: { desktop: "14px", mobile: "13px" },
  caption: { desktop: "12px", mobile: "11px" },
  overline: { desktop: "11px", mobile: "10px" },
  button: { desktop: "14px", mobile: "13px" },
} as const;

export const FONT_WEIGHTS = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

export const TYPOGRAPHY_WEIGHTS: Record<keyof typeof FONT_SIZES, number> = {
  display: 700,
  h1: 700,
  h2: 600,
  h3: 600,
  h4: 600,
  subtitle: 500,
  body: 400,
  small: 400,
  label: 500,
  caption: 500,
  overline: 600,
  button: 600,
};

export const TYPOGRAPHY_LINE_HEIGHTS: Record<keyof typeof FONT_SIZES, string> = {
  display: "1.05",
  h1: "1.12",
  h2: "1.18",
  h3: "1.25",
  h4: "1.32",
  subtitle: "1.45",
  body: "1.65",
  small: "1.45",
  label: "1.4",
  caption: "1.35",
  overline: "1.2",
  button: "1",
};
