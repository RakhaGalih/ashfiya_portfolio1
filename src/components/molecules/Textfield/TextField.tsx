import styles from "./TextField.module.css";
import type { TextFieldProps } from "./TextField.types";
import { Text } from "../../atoms/display/Text/Text";
import { Input } from "../../atoms/controls/Input/Input";
import { IconButton } from "../IconButton/IconButton";
import { useState } from "react";
import { TextArea } from "../../atoms/controls/TextArea/TextArea";

export const TextField = ({
  label,
  error,
  fullWidth,
  type = "text",
  backgroundColor = "transparent",
  placeholder,
  rows,
  value,
  rightIcon,
  readOnly,
  onRightIconClick,
  onChange,
  onKeyDown,
  onBlur,
}: TextFieldProps) => {
  const [show, setShow] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (show ? "text" : "password") : type;

  const handleRightIconClick = () => {
    if (isPassword) {
      setShow(!show);
    } else {
      onRightIconClick?.();
    }
  };

  const iconName = isPassword ? (show ? "eyeOff" : "eye") : rightIcon;

  return (
    <div className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ""}`}>
      {label && (
        <Text color="dark" weight="semibold" size="label">
          {label}
        </Text>
      )}

      <div className={styles.inputWrapper}>
        {rows ? (
          <TextArea
            error={!!error}
            className={styles.input}
            backgroundColor={backgroundColor}
            placeholder={placeholder}
            rows={rows}
            value={value}
            readOnly={readOnly}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
          />
        ) : (
          <Input
            type={inputType}
            inputSize="md"
            error={!!error}
            className={styles.input}
            backgroundColor={backgroundColor}
            placeholder={placeholder}
            value={value}
            readOnly={readOnly}
            onChange={onChange}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
          />
        )}

        {(isPassword || rightIcon) && (
          <IconButton
            icon={iconName}
            onClick={handleRightIconClick}
            color="dark"
            className={styles.iconButton}
            padding="sm"
          />
        )}
      </div>

      {error && <Text color="danger">{error}</Text>}
    </div>
  );
};
