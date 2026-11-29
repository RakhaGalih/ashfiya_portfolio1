import React from "react";

interface VerticalLayoutProps {
  children: React.ReactNode;

  gap?: number | string;

  justify?:
    | "flex-start"
    | "center"
    | "flex-end"
    | "space-between"
    | "space-around"
    | "space-evenly";

  align?: "stretch" | "center" | "flex-start" | "flex-end" | "baseline";

  /* NEW — parity sama Row */
  mainAxisSize?: "max" | "min";

  /* NEW — direction kalau mau di-reverse */
  flexDirection?: "column" | "column-reverse";

  fullWidth?: boolean;

  className?: string;
  style?: React.CSSProperties;
}

export const VerticalLayout: React.FC<VerticalLayoutProps> = ({
  children,
  gap = 0,
  justify = "flex-start",
  align = "stretch",

  mainAxisSize = "min",
  flexDirection = "column",

  fullWidth = false,
  className = "",
  style,
}) => {
  /* Main axis sizing (vertical) */
  const mainAxisStyles: React.CSSProperties =
    mainAxisSize === "max"
      ? {
          flex: 1,
          height: "100%",
        }
      : {
          flex: "unset",
          height: "auto",
        };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection,

        justifyContent: justify,
        alignItems: align,

        gap,

        minHeight: 0, // scroll safety

        ...(fullWidth && { width: "100%" }),
        ...mainAxisStyles,

        ...style,
      }}
    >
      {children}
    </div>
  );
};
