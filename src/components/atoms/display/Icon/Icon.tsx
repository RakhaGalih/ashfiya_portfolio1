import type { IconProps } from "./Icon.types";
import styles from "./Icon.module.css";
import { COLORS } from "../../../../styles/colors";
import { ICON_DATA } from "../../../../data/iconData";

export function Icon({
  icon,
  size = 24,
  color = "dark",
  style,
  className,
  ...props
}: IconProps) {
  const iconDef = ICON_DATA[icon];
  if (!iconDef) return null;

  const IconSvg = iconDef.svg;
  const resolvedColor = color ? COLORS[color] : undefined;

  return (
    <IconSvg
      width={size}
      height={size}
      className={[styles.icon, className].join(" ")}
      style={style}
      fill={iconDef.renderType === "fill" ? resolvedColor : "transparent"}
      stroke={iconDef.renderType === "stroke" ? resolvedColor : "transparent"}
      {...props}
    />
  );
}