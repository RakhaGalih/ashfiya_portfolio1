import React, { useState, type ReactNode } from "react";
import clsx from "clsx";

import styles from "./MenuItem.module.css";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Text } from "../../atoms/display/Text/Text";
import type { ICON_DATA } from "../../../data/iconData";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { FlexibleLayoutItem } from "../../atoms/layouts/FlexibleLayoutItem/FlexibleLayoutItem";

type MenuItemProps = {
  label: string;
  icon?: keyof typeof ICON_DATA;
  active?: boolean;
  onClick?: () => void;
  variant?: "default" | "danger";
  children?: ReactNode;
};

export const MenuItem: React.FC<MenuItemProps> = ({
  label,
  icon,
  active = false,
  onClick,
  variant = "default",
  children,
}) => {
  const [isHover, setIsHover] = useState(false);
  const isDanger = variant === "danger";

  const textColor = isDanger
    ? isHover
      ? "danger"
      : "neutral_600"
    : active
      ? "white"
      : "dark";

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={clsx(
        styles.menuItem,
        active && styles.active,
        isDanger && styles.danger,
      )}
    >
      <HorizontalLayout align="center" gap={12}>
        {icon ? (
          <Icon icon={icon} size={22} color={textColor} />
        ) : (
          <Spacer width={22} />
        )}

        <Text size="body" weight="semibold" color={textColor}>
          {label}
        </Text>
        {children && <FlexibleLayoutItem />}
        {children}
      </HorizontalLayout>
    </div>
  );
};
