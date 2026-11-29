import React from "react";
import styles from "./DropDown.module.css";
import type { DropdownProps } from "./DropDown.types";
import { COLORS } from "../../../styles/colors";
import { Text } from "../../atoms/display/Text/Text";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";

export const Dropdown = React.forwardRef<HTMLSelectElement, DropdownProps>(
  (
    {
      value,
      options,
      placeholder,
      error = false,
      inputSize = "md",
      backgroundColor = "transparent",
      fullWidth = true,
      label,
      onChange,
    },
    ref,
  ) => {
    return (
      <VerticalLayout gap={4} fullWidth={fullWidth}>
        {label && (
          <Text color="dark" weight="semibold" size="label">
            {label}
          </Text>
        )}
        <div className={styles.wrapper}>
          <select
            ref={ref}
            value={value ?? ""}
            onChange={(e) => onChange?.(e.target.value)}
            style={{
              backgroundColor:
                COLORS[backgroundColor as keyof typeof COLORS] ?? backgroundColor,
            }}
            className={[styles.select, styles[inputSize], error && styles.error]
              .filter(Boolean)
              .join(" ")}
          >
            {placeholder && (
              <option value="" disabled hidden>
                {placeholder}
              </option>
            )}

            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <span className={styles.arrow}>▼</span>
        </div>
      </VerticalLayout>
    );
  },
);

Dropdown.displayName = "Dropdown";
