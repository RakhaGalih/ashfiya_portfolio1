import type { ReactNode } from "react";
import { SPACING } from "../../../../styles/spacing";

interface PaddingProps {
  children: ReactNode;
  p?: keyof typeof SPACING;
  px?: keyof typeof SPACING;
  py?: keyof typeof SPACING;
  pt?: keyof typeof SPACING;
  pr?: keyof typeof SPACING;
  pb?: keyof typeof SPACING;
  pl?: keyof typeof SPACING;
  fullWidth?: boolean;
}

export function Padding({
  children,
  p,
  px,
  py,
  pt,
  pr,
  pb,
  pl,
  fullWidth
}: PaddingProps) {
  const style = {
    padding: p && SPACING[p],
    paddingLeft: px && SPACING[px],
    paddingRight: px && SPACING[px],
    paddingTop: py && SPACING[py],
    paddingBottom: py && SPACING[py],
    ...(pt && { paddingTop: SPACING[pt] }),
    ...(pr && { paddingRight: SPACING[pr] }),
    ...(pb && { paddingBottom: SPACING[pb] }),
    ...(pl && { paddingLeft: SPACING[pl] }),
    ...(fullWidth && { width: "100%" }),
  };

  return <div style={style}>{children}</div>;
}
