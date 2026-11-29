import { SPACING } from "../../../styles/spacing";
import { Icon } from "../../atoms/display/Icon/Icon";
import type { IconButtonProps } from "./IconButton.types";
import styles from "./IconButton.module.css";

export const IconButton = ({
  padding = "md",
  icon = "home",
  color,
  variant = "rounded",
  size = 16,
  className,
  ...props
}: IconButtonProps) => {
  const paddingValue = parseInt(SPACING[padding] ?? "0", 10); // ambil angka dari "12px"
  const buttonSize = size + paddingValue * 2;
  return (
    <button
      className={[
        styles.button,
        variant == "rounded" ? styles.rounded : styles.square,
        className,
      ].join(" ")}
      {...props}
      style={
        {
          width: buttonSize,
          height: buttonSize,
        } as React.CSSProperties
      }
    >
      <Icon icon={icon} color={color} size={size}></Icon>
    </button>
  );
};
