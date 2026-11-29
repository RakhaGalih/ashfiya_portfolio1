import type { COLORS } from "../../../../styles/colors";

export type InputSize = "sm" | "md" | "lg";
export type InputVariant = "default" | "otp";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  inputSize?: InputSize;
  fullWidth?: boolean;
  variant?: InputVariant;
  backgroundColor?:  keyof typeof COLORS;
  type?: React.InputHTMLAttributes<HTMLInputElement>["type"] | "price";
}