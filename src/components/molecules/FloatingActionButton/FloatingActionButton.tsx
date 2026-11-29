import React from "react";
import styles from "./FloatingActionButton.module.css";
import { Icon } from "../../atoms/display/Icon/Icon";
import { COLORS } from "../../../styles/colors";
import type { ICON_DATA } from "../../../data/iconData";

type FloatingActionButtonProps = {
  onClick?: () => void;
  icon?: keyof typeof ICON_DATA;
  bottom?: number;
  right?: number;
};

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onClick,
  icon = "plus",
  bottom = 32,
  right = 24,
}) => {
  return (
    <button
      className={styles.fab}
      onClick={onClick}
      style={{
        bottom,
        right,
        backgroundColor: COLORS.success,
      }}
    >
      <Icon icon={icon} size={26} color="white" />
    </button>
  );
};