import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Text } from "../../atoms/display/Text/Text";

interface Props {
  label: string;
  value: string;
}

export const InfoItem = ({ label, value }: Props) => {
  return (
    <VerticalLayout gap="4px">
      <Text size="label" color="neutral_400">
        {label}
      </Text>
      <Text weight="medium">{value}</Text>
    </VerticalLayout>
  );
};
