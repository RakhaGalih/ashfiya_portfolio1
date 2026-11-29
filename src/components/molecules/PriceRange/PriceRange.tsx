import { Input } from "../../atoms/controls/Input/Input";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Text } from "../../atoms/display/Text/Text";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import React from "react";

interface PriceRangeProps {
  min?: string;
  max?: string;
  onMinChange?: (v: string) => void;
  onMaxChange?: (v: string) => void;
  minLabel?: string;
  maxLabel?: string;
}

export const PriceRange = ({
  min,
  max,
  onMinChange,
  onMaxChange,
  minLabel,
  maxLabel,
}: PriceRangeProps) => {
  const [internalMin, setInternalMin] = React.useState(min ?? "");
  const [internalMax, setInternalMax] = React.useState(max ?? "");

  React.useEffect(() => {
    setInternalMin(min ?? "");
  }, [min]);

  React.useEffect(() => {
    setInternalMax(max ?? "");
  }, [max]);

  const handleMinChange = (v: string) => {
    setInternalMin(v);
    onMinChange?.(v);
  };

  const handleMaxChange = (v: string) => {
    setInternalMax(v);
    onMaxChange?.(v);
  };

  const hasLabels = !!(minLabel || maxLabel);

  return (
    <HorizontalLayout align="center">
      <VerticalLayout style={{ flex: 1 }} gap={4}>
        {minLabel && (
          <Text size="caption" color="grey" weight="medium">
            {minLabel}
          </Text>
        )}
        <Input
          placeholder="Rp 0"
          value={internalMin}
          onChange={(e) => handleMinChange(e.target.value)}
          style={{ width: "100%" }}
          type="price"
          inputSize="sm"
        />
      </VerticalLayout>

      <div
        style={{
          paddingLeft: 8,
          paddingRight: 8,
          alignSelf: hasLabels ? "flex-end" : "center",
          marginBottom: hasLabels ? 8 : 0,
        }}
      >
        <Text size="h4">-</Text>
      </div>

      <VerticalLayout style={{ flex: 1 }} gap={4}>
        {maxLabel && (
          <Text size="caption" color="grey" weight="medium">
            {maxLabel}
          </Text>
        )}
        <Input
          placeholder="Rp 10.000.000.000"
          value={internalMax}
          onChange={(e) => handleMaxChange(e.target.value)}
          style={{ width: "100%" }}
          type="price"
          inputSize="sm"
        />
      </VerticalLayout>
    </HorizontalLayout>
  );
};
