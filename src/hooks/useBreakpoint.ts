import { useEffect, useState } from "react";

const MOBILE_MAX_WIDTH = 768;
const TABLET_MAX_WIDTH = 1024;

export function useBreakpoint() {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    width,
    isMobile: width <= MOBILE_MAX_WIDTH,
    isTablet: width > MOBILE_MAX_WIDTH && width <= TABLET_MAX_WIDTH,
    isDesktop: width > TABLET_MAX_WIDTH,
  };
}
