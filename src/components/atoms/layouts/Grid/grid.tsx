import React from "react";

interface GridProps {
  children: React.ReactNode;
  columns?: number;
  gap?: number | string;
  padding?: number | string;
  minItemWidth?: number;
  scrollDirection?: "none" | "vertical" | "horizontal" | "both";
  className?: string;
  style?: React.CSSProperties;
}

export const Grid: React.FC<GridProps> = ({
  children,
  columns = 2,
  gap = 0,
  padding = 0,
  minItemWidth,
  scrollDirection = "none",
  className = "",
  style,
}) => {
  const gridTemplateColumns = minItemWidth
    ? `repeat(auto-fit, minmax(${minItemWidth}px, auto))`
    : `repeat(${columns}, 1fr)`;

  const overflowMap = {
    none: {
      overflow: "visible",
    },
    vertical: {
      overflowY: "scroll",
      overflowX: "hidden",
    },
    horizontal: {
      overflowX: "auto",
      overflowY: "hidden",
    },
    both: {
      overflow: "auto",
    },
  } as const;

  const overflowStyles: React.CSSProperties =
    overflowMap[scrollDirection];

  return (
    <div
      className={className}
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        ...overflowStyles,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns,
          gap,
          padding,
          width: "100%",
          boxSizing: "border-box",
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};
