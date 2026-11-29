import { useState } from "react";
import styles from "./Checkbox.module.css";
import type { CheckboxProps } from "./Checkbox.types";
import { Icon } from "../../display/Icon/Icon";
import { COLORS } from "../../../../styles/colors";

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  className = "",
  checkColor = "white",
  boxColor = "primary",
}) => {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isControlled = checked !== undefined;

  const value = isControlled ? checked : internalChecked;

  const handleChange = () => {
    if (disabled) return;

    const newValue = !value;

    if (!isControlled) {
      setInternalChecked(newValue);
    }

    onChange?.(newValue);
  };

  return (
    <label
      className={`${styles.wrapper} ${className} ${
        disabled ? styles.disabled : ""
      }`}
    >
      {/* Hidden native checkbox */}
      <input
        type="checkbox"
        checked={value}
        onChange={handleChange}
        disabled={disabled}
        className={styles.input}
      />

      {/* Custom box */}
      <span
        className={styles.box}
        style={{
          backgroundColor: value ? COLORS[boxColor] : "transparent",
          borderColor: value ? COLORS[boxColor] : "#ccc",
        }}
      >
        {value && <Icon icon="check" size={14} color={checkColor} />}
      </span>

      {/* Label */}
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
};
