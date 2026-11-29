import type { COLORS } from "../../../../styles/colors";

export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;

  checkColor?: keyof typeof COLORS;
  boxColor?: keyof typeof COLORS;
}