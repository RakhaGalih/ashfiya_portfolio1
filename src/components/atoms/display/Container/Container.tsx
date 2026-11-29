import React from "react";
import clsx from "clsx";
import { COLORS } from "../../../../styles/colors";
import { SPACING } from "../../../../styles/spacing";

export type ContainerProps = {
  children?: React.ReactNode;

  /** Styling */
  backgroundColor?: keyof typeof COLORS;
  borderColor?: keyof typeof COLORS;
  borderWidth?: number;
  borderRadius?: string | number;
  padding?: keyof typeof SPACING;
  boxShadow?: string;

  /** Layout */
  width?: string | number;
  height?: string | number;
  flexDirection?: "row" | "column";
  justifyContent?: React.CSSProperties["justifyContent"];
  alignItems?: React.CSSProperties["alignItems"];
  center?: boolean; // shortcut

  /** State */
  hoverShadow?: string;

  /** Extra */
  className?: string;
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
};

export const Container: React.FC<ContainerProps> = ({
  children,
  backgroundColor = "white",
  borderColor = "neutral_300",
  borderWidth = 1,
  borderRadius = 10,
  padding = "none",
  boxShadow = "0 2px 8px rgba(0,0,0,0.08)",
  hoverShadow,
  width,
  height,
  flexDirection = "row",
  justifyContent,
  alignItems,
  center = false,
  className,
  style,
  onClick,
}) => {
  return (
    <div
      className={clsx("atom-container", className)}
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection,
        justifyContent: center ? "center" : justifyContent,
        alignItems: center ? "center" : alignItems,
        backgroundColor: COLORS[backgroundColor],
        border: `${borderWidth}px solid ${COLORS[borderColor]}`,
        borderRadius,
        padding: SPACING[padding],
        boxShadow,
        width,
        height,
        transition: "all 0.2s ease",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (hoverShadow) {
          e.currentTarget.style.boxShadow = hoverShadow;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = boxShadow;
      }}
    >
      {children}
    </div>
  );
};

export default Container;