import { useRef } from "react";
import type { InteractionWrapperProps } from "./InteractionWrapper.types";

export const InteractionWrapper = ({
  children,
  onClick,
  onDoubleClick,
  onLongPress,
  onPressIn,
  onPressOut,
  onHover,
  disabled = false,
  className,
  style,
  longPressDelay = 500,
}: InteractionWrapperProps) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePressStart = () => {
    if (disabled) return;

    onPressIn?.();

    if (onLongPress) {
      timerRef.current = setTimeout(() => {
        onLongPress();
      }, longPressDelay);
    }
  };

  const handlePressEnd = () => {
    if (disabled) return;

    onPressOut?.();

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  const isClickable = onClick || onDoubleClick || onLongPress;

  return (
    <div
      className={className}
      style={{
        cursor: isClickable ? "pointer" : "default",
        userSelect: "none",
        ...style,
      }}
      onClick={!disabled ? onClick : undefined}
      onDoubleClick={!disabled ? onDoubleClick : undefined}
      onMouseDown={handlePressStart}
      onMouseUp={handlePressEnd}
      onMouseLeave={handlePressEnd}
      onTouchStart={handlePressStart}
      onTouchEnd={handlePressEnd}
      onMouseEnter={onHover}
    >
      {children}
    </div>
  );
};
