import React from "react";
import Container from "../Container/Container";
import type { COLORS } from "../../../../styles/colors";

export type DividerProps = {
  color?: keyof typeof COLORS;
  thickness?: number;
  width?: string | number;
};

export const Divider: React.FC<DividerProps> = ({
  color = "neutral_300",
  thickness = 1,
  width = "100%",
}) => {
  return (
    <Container
      borderWidth={0}
      borderRadius={0}
      boxShadow="none"
      backgroundColor={color}
      height={thickness}
      width={width}
    />
  );
};

export default Divider;
