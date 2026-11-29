import { COLORS } from "../../../styles/colors";
import { InteractionWrapper } from "../../atoms/controls/InteractionWrapper/InteractionWrapper";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Text } from "../../atoms/display/Text/Text";

type PaymentOptionProps = {
  label: string;
  image?: string;
  selected?: boolean;
  onClick?: () => void;
};
export const PaymentOption = ({
  label,
  image,
  selected = false,
  onClick,
}: PaymentOptionProps) => {
  return (
    <InteractionWrapper onClick={onClick}>
      <HorizontalLayout
        align="center"
        gap={12}
        mainAxisSize="min"
        style={{
          padding: "12px 16px",
          borderRadius: 10,
          border: `1px solid ${selected ? COLORS.primary : COLORS.neutral_300}`,
          backgroundColor: selected ? COLORS.primary : COLORS.white,
          transition: "0.2s",
          minWidth: 280,
        }}
      >
        {image && (
          /* LOGO WRAPPER (biar konsisten semua) */
          <div
            style={{
              width: 60,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={image}
              style={{
                maxHeight: 20,
                maxWidth: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        )}
        {/* TEXT */}
        <Text weight="medium" color={selected ? "white" : "dark"}>
          {label}
        </Text>
      </HorizontalLayout>
    </InteractionWrapper>
  );
};
