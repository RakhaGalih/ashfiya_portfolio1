import type { COLORS } from "../../../styles/colors";

export type DropdownOption = {
  label: string;
  value: string;
};

export interface DropdownProps {
  value?: string;
  options: DropdownOption[];
  placeholder?: string;
  error?: boolean;
  inputSize?: "sm" | "md" | "lg";
  backgroundColor?: keyof typeof COLORS;
  fullWidth?: boolean;
  label?: string;
  onChange?: (value: string) => void;
}