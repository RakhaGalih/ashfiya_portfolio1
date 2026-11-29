import { COLORS } from "../../../styles/colors";
import { Text } from "../../atoms/display/Text/Text";
import type { CSSProperties } from "react";

// Mapping: variant → { soft background, dark text color }
const STATUS_THEME: Record<string, { bg: keyof typeof COLORS; fg: keyof typeof COLORS }> = {
  success:    { bg: "gold_soft",     fg: "primary" },
  danger:     { bg: "danger_200",    fg: "danger_500" },
  warning:    { bg: "gold_soft",     fg: "primary" },
  neutral_400:{ bg: "gold_soft",     fg: "primary" },
  neutral_500:{ bg: "gold_soft",     fg: "primary" },
  available:  { bg: "success_200",   fg: "success_500" },
  sold:       { bg: "danger_200",    fg: "danger_500" },
  rented:     { bg: "neutral_200",   fg: "neutral_800" },
};

const STATUS_LABEL: Record<string, string> = {
  available: "Tersedia",
  sold: "Terjual",
  rented: "Disewa",
  success: "Berhasil",
  danger: "Gagal",
  warning: "Proses",
};

const badgeStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "6px 14px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
  textTransform: "capitalize",
  whiteSpace: "nowrap",
};

export const StatusBadge = ({
  status,
  variant,
  children,
  style,
}: {
  status?: string;
  variant?: "success" | "danger" | "warning" | "neutral_400" | "neutral_500";
  children?: React.ReactNode;
  style?: CSSProperties;
}) => {
  const resolvedKey = variant ?? (status ?? "neutral_600");
  const { bg, fg } = STATUS_THEME[resolvedKey] ?? STATUS_THEME.neutral_500;
  const label = children ?? (status ? (STATUS_LABEL[status] ?? status) : "");

  return (
    <div
      style={{
        ...badgeStyle,
        ...style,
        background: COLORS[bg],
        color: COLORS[fg],
        border: "1px solid #d9b25f",
        width: "auto",
        alignSelf: "flex-start",
      }}
    >
      <Text size="caption" weight="semibold" color={fg}>
        {label}
      </Text>
    </div>
  );
};
