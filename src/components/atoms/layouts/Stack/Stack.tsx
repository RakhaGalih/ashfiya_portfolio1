import React from "react";

interface StackProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const Stack: React.FC<StackProps> = ({
  children,
  className = "",
  style,
}) => {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
