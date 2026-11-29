import { useState } from "react";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Text } from "../../atoms/display/Text/Text";
import { Icon } from "../../atoms/display/Icon/Icon";
import { InteractionWrapper } from "../../atoms/controls/InteractionWrapper/InteractionWrapper";

type CollapseContainerProps = {
  title: string;
  description: React.ReactNode;
};

export const CollapseText = ({
  title,
  description: decription,
}: CollapseContainerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <VerticalLayout
      gap={12}
      fullWidth
      style={{
        borderBottom: "1px solid var(--neutral-300)",
        paddingBottom: "16px",
      }}
    >
      {/* HEADER */}
      <InteractionWrapper onClick={() => setIsOpen(!isOpen)}>
        <HorizontalLayout
          justify="space-between"
          align="center"
          mainAxisSize="max"
          style={{ cursor: "pointer" }}
        >
          {/* LEFT */}
          <HorizontalLayout gap={16} align="center">
            <Text size="body" weight="semibold" color="dark">
              {title}
            </Text>
          </HorizontalLayout>

          {/* RIGHT */}
          <Icon
            icon="chevronDown"
            size={20}
            color="neutral_500"
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "0.2s",
            }}
          />
        </HorizontalLayout>
      </InteractionWrapper>

      {/* CONTENT */}
      {isOpen && (
        <VerticalLayout fullWidth style={{ animation: "fadeIn 0.2s ease-out" }}>
          {typeof decription === "string" ? (
            <Text size="body" color="neutral_700" style={{ lineHeight: "1.6" }}>
              {decription}
            </Text>
          ) : (
            decription
          )}
        </VerticalLayout>
      )}
    </VerticalLayout>
  );
};
