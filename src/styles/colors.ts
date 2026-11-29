export const COLORS = {
  // Brand & Editorial Maroon Identity
  primary: "#4a000d",
  primary_dark: "#2b0007",
  primary_light: "#6e0d1e",
  primary_soft: "#f4e5e7",

  // Editorial Warm Paper & Charcoal Neutrals
  cream: "#faf6f0",
  cream_alt: "#f2ebe0",
  gold: "#c99b56",
  gold_soft: "#f7e3a8",
  white: "#fcf9f5",
  dark: "#1d1012",
  grey: "#6e5659",

  neutral_100: "#faf6f0",
  neutral_200: "#f2ebe0",
  neutral_300: "#e4d9cf",
  neutral_400: "#cbb8b4",
  neutral_500: "#9d8588",
  neutral_600: "#6e5659",
  neutral_700: "#473236",
  neutral_800: "#28171a",

  // Harmonized Status Tokens
  success: "#2e6b4e",
  success_200: "#e4efe9",
  success_500: "#1f543b",

  danger: "#9e1c2e",
  danger_200: "#f7e2e5",
  danger_500: "#4a000d",

  warning: "#b97c26",
  warning_200: "#f7ecd8",
  warning_600: "#855410",
  transparent: "transparent",
} as const;

export type ColorKey = keyof typeof COLORS;
