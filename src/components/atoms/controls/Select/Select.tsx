import styles from "./Select.module.css";

interface Option {
  label: string;
  value: string;
}

interface SelectProps {
  label?: string;
  options: Option[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const Select = ({
  label,
  options,
  value,
  onChange,
  placeholder = "Pilih opsi",
  error,
  disabled = false,
}: SelectProps) => {
  return (
    <div className={styles.selectWrapper}>
      {label && (
        <label className={styles.selectLabel}>
          {label}
        </label>
      )}

      <select
        className={`${styles.selectInput} ${
          error ? styles.selectError : ""
        }`}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <span className={styles.selectErrorText}>
          {error}
        </span>
      )}
    </div>
  );
};