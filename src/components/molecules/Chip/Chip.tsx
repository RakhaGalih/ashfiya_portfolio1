import styles from "./Chip.module.css";

interface ChipProps {
  label: string;
  onClick?: () => void;
  onRemove?: () => void;
  variant?: "default" | "primary";
}

export const Chip = ({
  label,
  onClick,
  onRemove,
  variant = "default",
}: ChipProps) => {
  return (
    <div
      className={`${styles.chip} ${
        variant === "primary"
          ? styles.chipPrimary
          : styles.chipDefault
      }`}
      onClick={onClick}
    >
      <span>{label}</span>

      {onRemove && (
        <button
          type="button"
          className={styles.chipRemove}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};