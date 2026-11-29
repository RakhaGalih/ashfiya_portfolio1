import { useRef, useState } from "react";
import { Input } from "../../atoms/controls/Input/Input";
import styles from "./OtpInputGroup.module.css";

interface OtpInputGroupProps {
  length?: number;
  onComplete?: (otp: string) => void;
}

export const OtpInputGroup = ({
  length = 6,
  onComplete,
}: OtpInputGroupProps) => {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));

  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  // Handle input change
  const handleChange = (index: number, value: string) => {
    if (!/^[a-zA-Z0-9]?$/.test(value)) return; // hanya angka atau huruf 1 digit

    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    // auto pindah ke next input
    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    // kalau semua penuh → kirim OTP
    if (newValues.join("").length === length) {
      onComplete?.(newValues.join(""));
    }
  };

  // Handle backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  // Handle Paste OTP
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();

    const pasted = e.clipboardData.getData("text").slice(0, length);

    if (!/^[a-zA-Z0-9]+$/.test(pasted)) return;

    const newValues = pasted.split("");
    setValues(newValues);

    onComplete?.(newValues.join(""));

    // focus last
    inputsRef.current[length - 1]?.focus();
  };

  return (
    <div className={styles.otpRow}>
      {values.map((digit, index) => (
        <Input
          key={index}
          variant="otp"
          value={digit}
          maxLength={1}
          autoComplete="one-time-code"
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          onPaste={handlePaste}
          ref={(el: HTMLInputElement | null) => {
            inputsRef.current[index] = el;
          }}
        />
      ))}
    </div>
  );
};
