export type SearchBarProps = {
  placeholder?: string;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  fullWidth?: boolean;
  defaultValue?: string;
  inputSize?: "sm" | "md" | "lg";
};