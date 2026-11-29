import React from "react";
import styles from "./TextArea.module.css";
import type { TextAreaProps } from "./TextArea.types";
import { COLORS } from "../../../../styles/colors";

export const TextArea = React.forwardRef<
  HTMLTextAreaElement,
  TextAreaProps
>(
  (
    {
      error = false,
      size = "md",
      fullWidth,
      backgroundColor = "transparent",
      className,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <textarea
        ref={ref}
        className={[
          styles.textarea,
          styles[size],
          error && styles.error,
          fullWidth && styles.fullWidth,
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          backgroundColor:
            COLORS[backgroundColor as keyof typeof COLORS] ?? backgroundColor,
          ...style,
        }}
        {...props}
      />
    );
  }
);

TextArea.displayName = "TextArea";