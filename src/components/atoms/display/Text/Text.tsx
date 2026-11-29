import React from "react";

import styles from "./Text.module.css";
import { COLORS } from "../../../../styles/colors";
import {
  FONT_SIZES,
  FONT_WEIGHTS,
  TYPOGRAPHY_WEIGHTS,
  TYPOGRAPHY_LINE_HEIGHTS,
} from "../../../../styles/typography";
import { useBreakpoint } from "../../../../hooks/useBreakpoint";
import type { TextProps } from "./Text.types";

const FONT_FAMILY_MAP = {
  sans: "var(--font-sans)",
  serif: "var(--font-serif)",
  script: "var(--font-script)",
} as const;

export const Text: React.FC<TextProps> = ({
  children,
  size = "body",
  weight,
  fontFamily = "sans",
  italic = false,
  letterSpacing,
  as: Component = "p",
  lineHeight,
  color = "dark",
  align = "left",
  className,
  style,
}) => {
  const { isMobile } = useBreakpoint();

  const fontSize = isMobile
    ? FONT_SIZES[size].mobile
    : FONT_SIZES[size].desktop;

  const computedWeight = weight
    ? FONT_WEIGHTS[weight]
    : TYPOGRAPHY_WEIGHTS[size];

  const computedLineHeight = lineHeight || TYPOGRAPHY_LINE_HEIGHTS[size];

  return (
    <Component
      className={`${styles.text} ${className || ""}`}
      style={{
        fontSize,
        fontWeight: computedWeight,
        fontFamily: FONT_FAMILY_MAP[fontFamily],
        fontStyle: italic ? "italic" : undefined,
        letterSpacing,
        lineHeight: computedLineHeight,
        color: COLORS[color],
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </Component>
  );
};
