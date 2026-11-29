import { Container } from "../../atoms/display/Container/Container";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Text } from "../../atoms/display/Text/Text";
import type { ICON_DATA } from "../../../data/iconData";

type PropertySpecItemProps = {
  icon: keyof typeof ICON_DATA;
  value: string | number;
  label: string;
};

export const PropertySpecItem = ({
  icon,
  value,
  label,
}: PropertySpecItemProps) => {
  return (
    <Container width={120} height={120} backgroundColor="neutral_400">
      <VerticalLayout align="center" justify="center" mainAxisSize="max">
        <Icon icon={icon} color="neutral_700" size={30} />
        <Text size="small" color="neutral_700">
          {value}
        </Text>
        <Text size="small" color="neutral_700">
          {label}
        </Text>
      </VerticalLayout>
    </Container>
  );
};
