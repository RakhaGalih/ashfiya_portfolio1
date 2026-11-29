import React, { useState } from "react";
import { TextField } from "../Textfield/TextField";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Chip } from "../Chip/Chip";

type ChipTextFieldProps = {
  label?: string;
  placeholder?: string;
  max?: number;
  value: string[];
  onChange: (values: string[]) => void;
  backgroundColor?: string;
  fullWidth?: boolean;
};

export const ChipTextField: React.FC<ChipTextFieldProps> = ({
  label,
  placeholder,
  max,
  value,
  onChange,
  backgroundColor = "neutral_200",
  fullWidth = true,
}) => {
  const [input, setInput] = useState("");

  /* ================= ADD CHIP ================= */
  const addChips = (rawInput: string) => {
    // Split by comma
    const splitted = rawInput
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (splitted.length === 0) return;

    const updated = [...value];

    for (const item of splitted) {
      if (updated.includes(item)) continue;
      if (max && updated.length >= max) break;

      updated.push(item);
    }

    onChange(updated);
  };

  /* ================= REMOVE CHIP ================= */
  const handleRemove = (index: number) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <>
      <TextField
        label={label}
        placeholder={placeholder}
        backgroundColor={backgroundColor as any}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        fullWidth={fullWidth}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault();
            addChips(input);
            setInput("");
          }
        }}
        onBlur={() => {
          if (input.trim()) {
            addChips(input);
            setInput("");
          }
        }}
      />

      {value.length > 0 && (
        <HorizontalLayout gap={12} wrap>
          {value.map((item, index) => (
            <Chip
              key={index}
              label={item}
              onRemove={() => handleRemove(index)}
            />
          ))}
        </HorizontalLayout>
      )}
    </>
  );
};
