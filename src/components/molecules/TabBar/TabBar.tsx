import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Container } from "../../atoms/display/Container/Container";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { Dropdown } from "../DropDown/DropDown";

export interface TabItem<T extends string = string> {
  key: T;
  label: string;
}

const DEFAULT_TABS: TabItem<"all" | "pending" | "signed">[] = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "signed", label: "Signed" },
];

export function TabBar<T extends string = string>({
  active,
  onChange,
  tabs,
  placeholder = "Select Category",
}: {
  active: T;
  onChange: (tab: T) => void;
  tabs?: TabItem<T>[];
  placeholder?: string;
}) {
  const { isMobile } = useBreakpoint();
  const resolvedTabs = (tabs ?? DEFAULT_TABS) as TabItem<T>[];

  return !isMobile ? (
    <HorizontalLayout align="center" wrap gap={8}>
      {resolvedTabs.map((tab) => {
        const isActive = active === tab.key;
        return (
          <VerticalLayout key={tab.key}>
            <HorizontalLayout>
              <Spacer width={16} />
              <ClickableText
                size="body"
                weight={isActive ? "semibold" : "medium"}
                color={isActive ? "primary" : "neutral_600"}
                onClick={() => onChange(tab.key)}
                style={{ paddingBottom: "10px", letterSpacing: "0.02em" }}
              >
                {tab.label}
              </ClickableText>
              <Spacer width={16} />
            </HorizontalLayout>

            <Container
              boxShadow="none"
              borderRadius={0}
              borderWidth={0}
              height={2}
              backgroundColor={isActive ? "primary" : "neutral_300"}
              padding="none"
            />
          </VerticalLayout>
        );
      })}
    </HorizontalLayout>
  ) : (
    <Dropdown
      placeholder={placeholder}
      value={active}
      backgroundColor="cream"
      onChange={(val) => onChange(val as T)}
      options={resolvedTabs.map((p) => ({
        label: p.label,
        value: p.key,
      }))}
      fullWidth
    />
  );
}
