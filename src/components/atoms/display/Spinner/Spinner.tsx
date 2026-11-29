import { COLORS } from "../../../../styles/colors";
import styles from "./Spinner.module.css";

interface SpinnerProps {
  size?: number;
  color?: keyof typeof COLORS;
  className?: string;
}

export const Spinner = ({
  size = 24,
  color = "primary",
  className = "",
}: SpinnerProps) => {
  return (
    <span
      className={[styles.spinner, className].filter(Boolean).join(" ")}
      style={{
        width: size,
        height: size,
        borderTopColor: COLORS[color],
      }}
      aria-label="Loading"
      role="status"
    />
  );
};
