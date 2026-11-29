import type { CSSProperties } from "react";
import type { FONT_SIZES, FONT_WEIGHTS } from "../../../../styles/typography";
import type { COLORS } from "../../../../styles/colors";

export interface TextProps {
  children: React.ReactNode;

  size?: keyof typeof FONT_SIZES;
  weight?: keyof typeof FONT_WEIGHTS;
  fontFamily?: "sans" | "serif" | "script";
  italic?: boolean;
  letterSpacing?: string;
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4" | "blockquote";

  lineHeight?: string;

  color?: keyof typeof COLORS;
  align?: "left" | "center" | "right";

  className?: string;

  style?: CSSProperties;
}
