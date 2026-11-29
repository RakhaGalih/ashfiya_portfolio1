import React from "react";

interface HorizontalLayoutProps {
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

  wrap?: boolean;

  /* Default MIN sekarang */
  mainAxisSize?: "max" | "min";

  fullWidth?: boolean;

  direction?: "row" | "column";

  className?: string;
  style?: React.CSSProperties;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
}

export const HorizontalLayout: React.FC<HorizontalLayoutProps> = ({
  children,
  gap = 0,
  justify = "flex-start",
  align = "flex-start",
  wrap = false,
  mainAxisSize = "min",
  fullWidth = false,
  direction = "row",
  className = "",
  style,
  onClick,
}) => {
  /* Main axis sizing */
  const mainAxisStyles: React.CSSProperties =
    mainAxisSize === "max"
      ? {
          flex: 1,
          width: "100%",
        }
      : {
          flex: "unset",
          width: "auto",
        };

  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: direction,

        justifyContent: justify,
        alignItems: align,
        flexWrap: wrap ? "wrap" : "nowrap",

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
