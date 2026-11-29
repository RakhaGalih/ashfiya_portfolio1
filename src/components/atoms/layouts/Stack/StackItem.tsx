import React from "react";

interface StackItemProps {
  children: React.ReactNode;
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  center?: boolean;
  zIndex?: number; // 👈 tambah ini
  className?: string;
  style?: React.CSSProperties;
}

export const StackItem: React.FC<StackItemProps> = ({
  children,
  top,
  bottom,
  left,
  right,
  center = false,
  zIndex, // 👈 ambil dari props
  className = "",
  style,
}) => {
  return (
    <div
      className={className}
      style={{
        position: "absolute",
        top,
        bottom,
        left,
        right,
        zIndex, // 👈 apply di style

        ...(center && {
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }),

        ...style,
      }}
    >
      {children}
    </div>
  );
};