import React from "react";

import Container from "../../atoms/display/Container/Container";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Text } from "../../atoms/display/Text/Text";
import { Padding } from "../../atoms/layouts/Padding/padding";
import { Spinner } from "../../atoms/display/Spinner/Spinner";
import type { SPACING } from "../../../styles/spacing";

type LoadingIndicatorCardProps = {
  text?: string;
  paddingBottom?: keyof typeof SPACING;
  size?: number;
  isLoading: boolean;
  error?: string;
};

export const LoadingIndicatorCard: React.FC<LoadingIndicatorCardProps> = ({
  text = "Memuat...",
  paddingBottom = "xl",
  size = 24,
  isLoading = false,
  error,
}) => {
  if (isLoading)
    return (
      <Padding pb={paddingBottom}>
        <Container padding="lg" backgroundColor="white" boxShadow="none">
          <HorizontalLayout align="center" gap={12}>
            <Spinner size={size} />
            <Text size="body">{text}</Text>
          </HorizontalLayout>
        </Container>
      </Padding>
    );

  if (error)
    return (
      <Container padding="lg" backgroundColor="white" boxShadow="none">
        <Text size="body" color="danger">
          {error}
        </Text>
      </Container>
    );
};
