import React from "react";

interface FlexibleLayoutItemProps {
  children?: React.ReactNode;
  flex?: number; // rasio grow
  className?: string;
  style?: React.CSSProperties;
}

export const FlexibleLayoutItem: React.FC<FlexibleLayoutItemProps> = ({
  children,
  flex = 1,
  className = "",
  style,
}) => {
  return (
    <div
      className={className}
      style={{
        flexGrow: flex,
        flexBasis: 0,
        flexShrink: 1,
        minHeight: 0,
        minWidth: 0,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
