import type { CSSProperties } from "react";
import { FONT_SIZES, FONT_WEIGHTS } from "../../../../styles/typography";
import { COLORS } from "../../../../styles/colors";

export interface ClickableTextProps {
  children: React.ReactNode;
  onClick?: (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => void;
  href?: string;
  target?: "_self" | "_blank";

  size?: keyof typeof FONT_SIZES;
  weight?: keyof typeof FONT_WEIGHTS;
  fontFamily?: "sans" | "serif" | "script";
  color?: keyof typeof COLORS;
  align?: "left" | "center" | "right" | "justify";

  disabled?: boolean;
  className?: string;

  /** Escape hatch for one-off inline style overrides */
  style?: CSSProperties;
}