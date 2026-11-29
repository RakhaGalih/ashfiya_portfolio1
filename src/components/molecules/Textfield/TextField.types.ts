import type { InputHTMLAttributes } from "react";
import type { COLORS } from "../../../styles/colors";
import type { ICON_DATA } from "../../../data/iconData";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  type?: React.InputHTMLAttributes<HTMLInputElement>["type"] | "price";
  backgroundColor?: keyof typeof COLORS;
  rows?:number;
  rightIcon?: keyof typeof ICON_DATA;
  onRightIconClick?: () => void;
  value?: string;
  readOnly?: boolean;
  onClick?: () => void;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onKeyDown?: (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onBlur?: (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
}
