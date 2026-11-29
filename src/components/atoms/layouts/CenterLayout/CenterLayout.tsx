import React from "react";

interface CenterLayoutProps {
  children: React.ReactNode;

  gap?: number | string;

  fullWidth?: boolean;

  className?: string;
  style?: React.CSSProperties;
}

export const CenterLayout: React.FC<CenterLayoutProps> = ({
  children,
  gap = 0,
  fullWidth = false,
  className = "",
  style,
}) => {
  return (
    <div
      className={className}
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap,
        ...(fullWidth && { width: "100%" }),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default CenterLayout;
