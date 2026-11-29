import type { SVGProps } from "react";
import type { ICON_DATA } from "../../../../data/iconData";
import type { COLORS } from "../../../../styles/colors";

export type IconProps = {
  icon: keyof typeof ICON_DATA;
  size?: number;
  color?: keyof typeof COLORS;
} & SVGProps<SVGSVGElement>;