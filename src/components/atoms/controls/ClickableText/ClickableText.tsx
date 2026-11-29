import React from "react";
import styles from "./ClickableText.module.css";

import { COLORS } from "../../../../styles/colors";
import { FONT_SIZES, FONT_WEIGHTS, TYPOGRAPHY_WEIGHTS } from "../../../../styles/typography";
import { useBreakpoint } from "../../../../hooks/useBreakpoint";
import type { ClickableTextProps } from "./ClickableText.types";

export const ClickableText: React.FC<ClickableTextProps> = ({
  children,
  onClick,
  href,
  size = "body",
  weight,
  fontFamily = "sans",
  color = "dark",
  align = "left",
  disabled = false,
  className,
  target,
  style,
}) => {
  const { isMobile } = useBreakpoint();

  const fontSize = isMobile
    ? FONT_SIZES[size].mobile
    : FONT_SIZES[size].desktop;

  const computedWeight =
    weight ? FONT_WEIGHTS[weight] : TYPOGRAPHY_WEIGHTS[size];

  const fontMap = {
    sans: "var(--font-sans)",
    serif: "var(--font-serif)",
    script: "var(--font-script)",
  } as const;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    onClick?.(e);
  };

  return (
    <a
      className={`
        ${styles.text}
        ${disabled ? styles.disabled : ""}
        ${className || ""}
      `}
      style={{
        fontSize,
        fontWeight: computedWeight,
        fontFamily: fontMap[fontFamily],
        color: COLORS[color],
        pointerEvents: disabled ? "none" : "auto",
        opacity: disabled ? 0.5 : 1,
        textAlign: align,
        ...style,
      }}
      onClick={handleClick}
      href={disabled ? undefined : href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
};