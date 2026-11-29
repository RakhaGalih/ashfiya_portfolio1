import { Spacer } from "../Spacer/Spacer";
import { useBreakpoint } from "../../../../hooks/useBreakpoint";

interface NavBarSafeAreaProps {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const NavBarSafeArea: React.FC<NavBarSafeAreaProps> = ({
  children,
  className = "",
  style,
}) => {
  const { isMobile } = useBreakpoint();

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        ...style,
      }}
    >
      <Spacer height={isMobile ? 60 : 100} />
      {children}
    </div>
  );
};
