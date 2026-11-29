import type { COLORS } from "../../../../styles/colors";

export interface ImageProps {
  src: string;
  alt?: string;

  width?: number | string;
  height?: number | string;

  borderRadius?: number | string;

  // BORDER (new)
  borderWidth?: number | string;
  borderColor?: keyof typeof COLORS;
  borderStyle?: string; // solid | dashed | etc

  // Legacy shorthand (optional)
  border?: string;

  fit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  objectPosition?: string;

  className?: string;
  style?: React.CSSProperties;

  loading?: "lazy" | "eager";
  skeleton?: boolean;

  loadingIndicator?: "skeleton" | "percent" | false;

  placeholderSrc?: string;
}
