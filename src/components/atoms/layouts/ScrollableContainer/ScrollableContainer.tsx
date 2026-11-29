import React from "react";

interface ScrollableContainerProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  scrollDirection?: "vertical" | "horizontal";
  height?: string;
}

export const ScrollableContainer = ({
  children,
  style,
  scrollDirection = "vertical",
  height = "100vh",
}: ScrollableContainerProps) => {
  const isVertical = scrollDirection === "vertical";

  return (
    <div
      style={{
        overflowY: isVertical ? "auto" : "hidden",
        overflowX: isVertical ? "hidden" : "auto",
        height,
        width: "100%",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
