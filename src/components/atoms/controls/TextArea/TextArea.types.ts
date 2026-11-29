import React from "react";
import type { COLORS } from "../../../../styles/colors";

export type TextAreaSize = "sm" | "md" | "lg";

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
  size?: TextAreaSize;
  fullWidth?: boolean;
  backgroundColor?: keyof typeof COLORS;
}