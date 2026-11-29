import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { COLORS } from "../../../../styles/colors";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline";
  color?: keyof typeof COLORS;
  fullWidth?: boolean;
  loading?: boolean;
  width?:number | string;

}