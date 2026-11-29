import React from "react";

type SpacerProps = {
  width?: number | string; // bisa px atau %, misal "100%" atau 16
  height?: number | string;
  children?: React.ReactNode; // optional kalau mau wrap element
};

export const Spacer: React.FC<SpacerProps> = ({
  width,
  height,
  children,
}) => {
  const style: React.CSSProperties = {
    width,
    height,
    display: children ? "block" : "inline-block",
  };

  return <div style={style}>{children}</div>;
};
