import React from "react";
import styles from "./Input.module.css";
import type { InputProps } from "./Input.types";
import { COLORS } from "../../../../styles/colors";

/* =========================
   Helpers
=========================*/

// Format rupiah
const formatRupiah = (value: string) => {
  if (!value) return "";

  const number = Number(value);

  if (isNaN(number)) return "";

  return new Intl.NumberFormat("id-ID").format(number);
};

// Ambil digit doang
const parseNumber = (value: string) => {
  return value.replace(/\D/g, "");
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      error = false,
      inputSize = "md",
      variant = "default",
      type = "text",
      backgroundColor = "transparent",
      className,
      style,
      value,
      onChange,
      ...props
    },
    ref,
  ) => {
    const isPrice = type === "price";
    const isNumber = type === "number";

    /* =========================
       HANDLE CHANGE
    ==========================*/
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!onChange) return;

      if (isPrice || isNumber) {
        const raw = parseNumber(e.target.value);

        onChange({
          ...e,
          target: {
            ...e.target,
            value: raw,
          },
        } as React.ChangeEvent<HTMLInputElement>);
      } else {
        onChange(e);
      }
    };

    /* =========================
       DISPLAY VALUE
    ==========================*/
    const safeValue =
      value === undefined || value === null ? "" : String(value);

    const displayValue = isPrice ? formatRupiah(safeValue) : safeValue;

    return (
      <div className={styles.wrapper} style={style}>
        {/* PREFIX */}
        {isPrice && <span className={styles.prefix}>Rp</span>}
        <input
          ref={ref}
          type={isPrice || isNumber ? "text" : type}
          inputMode={isPrice || isNumber ? "numeric" : undefined}
          pattern={isNumber ? "[0-9]*" : undefined}
          value={displayValue}
          onChange={handleChange}
          style={{
            backgroundColor:
              COLORS[backgroundColor as keyof typeof COLORS] ?? backgroundColor,
            paddingLeft: isPrice
              ? inputSize === "sm"
                ? 32
                : inputSize === "lg"
                  ? 44
                  : 38
              : undefined,
          }}
          className={[
            styles.input,
            styles[inputSize],
            styles[variant],
            error && styles.error,
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
      </div>
    );
  },
);

Input.displayName = "Input";
