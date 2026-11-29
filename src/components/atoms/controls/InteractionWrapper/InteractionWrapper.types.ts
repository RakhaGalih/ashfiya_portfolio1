// GestureDetector.types.ts
export interface InteractionWrapperProps {
  children: React.ReactNode;

  onClick?: () => void;
  onDoubleClick?: () => void;
  onLongPress?: () => void;

  onPressIn?: () => void;
  onPressOut?: () => void;

  onHover?: () => void;

  disabled?: boolean;

  className?: string;
  style?: React.CSSProperties;

  longPressDelay?: number; // ms
}
