import { COLORS } from "../../../../styles/colors";
import styles from "./Button.module.css";
import type { ButtonProps } from "./Button.types";
import { Text } from "../../display/Text/Text";

export function Button({
  children,
  color = "primary",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  loading = false,
  width,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const getStyle = () => {
    if (disabled) {
      return {
        backgroundColor: COLORS["neutral_600"],
        color: COLORS["white"],
        border: "none",
        width: width,
      };
    }

    if (variant === "primary") {
      return {
        backgroundColor: COLORS[color],
        color: COLORS["white"],
        border: "none",
        width: width,
      };
    }

    return {
      backgroundColor: COLORS["white"],
      color: COLORS[color],
      border: `2px solid ${COLORS[color]}`,
      width: width,
    };
  };

  const style = getStyle();

  return (
    <button
      className={[
        styles.button,
        fullWidth && styles.fullWidth,
        loading && styles.loading,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      disabled={isDisabled}
      style={style}
      {...props}
    >
      {loading ? (
        <div className={styles.loadingContent}>
          <span className={styles.spinner}></span>

          <Text
            size="button"
            weight="semibold"
            color={variant === "primary" ? "white" : disabled ? "grey" : color}
          >
            Memuat...
          </Text>
        </div>
      ) : (
        <Text
          size="button"
          weight="semibold"
          color={variant === "primary" ? "white" : color}
        >
          {children}
        </Text>
      )}
    </button>
  );
}
