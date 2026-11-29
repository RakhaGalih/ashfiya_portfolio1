import React, { useEffect, useRef } from "react";
import styles from "./CollapseDropDown.module.css";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Text } from "../../atoms/display/Text/Text";
import Container from "../../atoms/display/Container/Container";
import { SPACING } from "../../../styles/spacing";

interface CollapseDropDownProps {
  label: string;
  valueText: string;
  hasValue?: boolean;
  children: React.ReactNode;
  isDesktop?: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  padding?: keyof typeof SPACING;
  width?: string | number;
}

export const CollapseDropDown = ({
  label,
  valueText,
  hasValue = false,
  children,
  isDesktop = true,
  isOpen,
  onToggle,
  onClose,
  padding = "xxl",
  width,
}: CollapseDropDownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <VerticalLayout fullWidth>
      <Text color="dark" weight="semibold" size="label">
        {label}
      </Text>
      <div ref={dropdownRef} style={{ position: "relative", width: "100%" }}>
        <div
          onClick={onToggle}
          className={`${styles.priceRangeSelector} ${
            hasValue ? styles.hasValue : styles.noValue
          }`}
        >
          <span
            style={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {valueText}
          </span>
          <span style={{ fontSize: 12, color: "#666" }}>▼</span>
        </div>

        {isOpen && (
          <Container
            width={width ?? (isDesktop ? 336 : "auto")}
            padding={padding}
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              maxWidth: "100%",
              zIndex: 1000,
              overflow: "hidden",
            }}
          >
            {children}
          </Container>
        )}
      </div>
    </VerticalLayout>
  );
};
