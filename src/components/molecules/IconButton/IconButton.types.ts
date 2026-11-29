import type { ButtonHTMLAttributes } from "react";
import type { COLORS } from "../../../styles/colors";
import type { SpacingKey } from "../../../styles/spacing";
import type { ICON_DATA } from "../../../data/iconData";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  padding?: SpacingKey;
  icon?: keyof typeof ICON_DATA;
  variant?: "square" | "rounded";
  size?: number;
  color?: keyof typeof COLORS;
}
