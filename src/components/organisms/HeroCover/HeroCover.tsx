import { useState } from "react";
import ashfiyaPortrait from "../../../assets/photos/ASHFIYA's Photo.png";
import { PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { Button } from "../../atoms/controls/Button/Button";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { Stack } from "../../atoms/layouts/Stack/Stack";
import { StackItem } from "../../atoms/layouts/Stack/StackItem";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { IconButton } from "../../molecules/IconButton/IconButton";
import styles from "./HeroCover.module.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Works", href: "#works" },
  { label: "Playground", href: "#playground" },
  { label: "Contact", href: "#contact" },
];

const MARQUEE_TOKENS = [
  "80 Published Articles",
  "70K+ GoodStats Readers",
  "23.3K F&B Engagements in 2 Weeks",
  "Top 3 Best Intern",
  "3x National Competition Podiums",
  "S-2 Manajemen Telkom University",
  "Terbang, Bebas dan Lepas",
];

export function HeroCover({ revealed = true }: { revealed?: boolean }) {
  const { isMobile } = useBreakpoint();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  return (
    <header
      className={styles.heroWrapper}
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className={styles.heroGrain} />

      <div className={styles.inner}>
        {/* TOP MAGAZINE MASTHEAD NAVIGATION */}
        <nav className={styles.navBar} aria-label="Primary navigation">
          <HorizontalLayout
            justify="space-between"
            align="center"
            mainAxisSize="max"
            gap={16}
          >
            <Text
              size="overline"
              color="gold"
              letterSpacing="0.22em"
              style={{ textTransform: "uppercase" }}
            >
              ISSUE 01 · 2026
            </Text>

            {!isMobile ? (
              <HorizontalLayout gap={30} align="center">
                {NAV_ITEMS.map((item) => (
                  <ClickableText
                    key={item.href}
                    size="caption"
                    fontFamily="serif"
                    weight="semibold"
                    color="cream"
                    className={styles.navLink}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {item.label}
                  </ClickableText>
                ))}
              </HorizontalLayout>
            ) : (
              <IconButton
                icon={mobileMenuOpen ? "close" : "menu"}
                color="cream"
                size={18}
                padding="sm"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                style={{
                  backgroundColor: "rgba(250, 246, 240, 0.1)",
                  border: "1px solid rgba(250, 246, 240, 0.25)",
                }}
              />
            )}

            {!isMobile && (
              <Text
                size="overline"
                color="cream"
                letterSpacing="0.18em"
                style={{ opacity: 0.82, textTransform: "uppercase" }}
              >
                {PROFILE.location}
              </Text>
            )}
          </HorizontalLayout>

          {isMobile && mobileMenuOpen && (
            <div className={styles.mobileMenuPanel}>
              <VerticalLayout gap={12} align="center">
                {NAV_ITEMS.map((item) => (
                  <ClickableText
                    key={item.href}
                    size="body"
                    fontFamily="serif"
                    weight="semibold"
                    color="cream"
                    className={styles.navLink}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {item.label}
                  </ClickableText>
                ))}
              </VerticalLayout>
            </div>
          )}
        </nav>

        {/* EDITORIAL MAGAZINE COVER STAGE */}
        <div className={styles.coverStage}>
          <HorizontalLayout
            justify="space-between"
            align="center"
            mainAxisSize="max"
            style={{ maxWidth: 960, marginBottom: 14 }}
          >
            <Text
              size="overline"
              color="neutral_300"
              letterSpacing="0.18em"
              style={{ textTransform: "uppercase" }}
            >
              {PROFILE.fullName}
            </Text>
            <Text
              size="overline"
              color="gold"
              letterSpacing="0.18em"
              style={{ textTransform: "uppercase" }}
            >
              S-2 Manajemen · Telkom University
            </Text>
          </HorizontalLayout>

          <Stack
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div style={{ position: "relative", zIndex: 4, width: "100%" }}>
              <h1
                className={`${styles.scriptTitle} ${
                  revealed ? styles.scriptTitleVisible : ""
                }`}
              >
                {PROFILE.brandTitle}
              </h1>
            </div>

            <div
              className={styles.portraitWrap}
              style={{
                transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
              }}
            >
              {/* Playful Tilted Motto Note Card (Left) */}
              <div
                className={styles.floatingStickerLeft}
                data-cursor="MOTTO"
                onClick={() => scrollToSection("#about")}
                style={{
                  transform: `translate3d(${-tilt.x * 0.7}px, ${-tilt.y * 0.6}px, 0) rotate(-7deg)`,
                }}
              >
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.18em"
                  style={{ textTransform: "uppercase" }}
                >
                  EDITOR&apos;S CREDO
                </Text>
                <Spacer height={4} />
                <Text size="h4" fontFamily="serif" italic weight="bold" color="primary">
                  “{PROFILE.motto}”
                </Text>
              </div>

              {/* Rotating Circular Magazine Stamp (Right) */}
              <div
                className={styles.circularSeal}
                data-cursor="SCROLL"
                onClick={() => scrollToSection("#works")}
                style={{
                  transform: `translate3d(${tilt.x * 0.8}px, ${tilt.y * 0.8}px, 0)`,
                }}
              >
                <svg viewBox="0 0 140 140" className={styles.circularSvg}>
                  <defs>
                    <path
                      id="sealCircle"
                      d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    />
                  </defs>
                  <text
                    fill="#c99b56"
                    fontSize="10.5"
                    fontWeight="600"
                    letterSpacing="3.1"
                  >
                    <textPath href="#sealCircle">
                      • COPYWRITER • RESEARCH • STORYTELLING
                    </textPath>
                  </text>
                </svg>
                <div className={styles.circularSealCenter}>
                  <Icon icon="ArrowDown" size={20} color="cream" />
                </div>
              </div>

              {/* Sassy Margin Callout (Bottom Right) */}
              <div className={styles.sassySideNote}>
                <Text size="caption" fontFamily="serif" italic color="cream">
                  Allergic to fluffy buzzwords. Obsessed with insights that
                  actually convert.
                </Text>
              </div>

              {/* Portrait Arch Frame */}
              <div
                className={`${styles.portraitArch} ${
                  revealed ? styles.portraitArchVisible : ""
                }`}
              >
                <Image
                  src={ashfiyaPortrait}
                  alt="Portrait of Dilla Agustin Nurul Ashfiya, Copywriter"
                  width="100%"
                  height="100%"
                  fit="cover"
                  objectPosition="center 22%"
                  skeleton={false}
                />
                <div className={styles.portraitVignette} />
              </div>

              {/* Copywriter Pill */}
              <StackItem bottom={16} right={isMobile ? 12 : -26} zIndex={4}>
                <div className={styles.roleBadge}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: "#c99b56",
                      display: "inline-block",
                    }}
                  />
                  <Text
                    size="label"
                    fontFamily="serif"
                    weight="semibold"
                    color="cream"
                    letterSpacing="0.22em"
                    style={{ textTransform: "uppercase" }}
                  >
                    {PROFILE.roleLabel}
                  </Text>
                </div>
              </StackItem>
            </div>
          </Stack>

          <Spacer height={20} />

          <VerticalLayout gap={16} align="center" style={{ maxWidth: 640 }}>
            <Text
              size="subtitle"
              fontFamily="serif"
              italic
              color="cream"
              align="center"
              style={{ opacity: 0.94 }}
            >
              {PROFILE.editorialLead}
            </Text>

            <HorizontalLayout gap={14} wrap justify="center" align="center">
              <div data-cursor="READ">
                <Button
                  variant="outline"
                  color="primary"
                  onClick={() => scrollToSection("#works")}
                  style={{
                    backgroundColor: "#faf6f0",
                    color: "#4a000d",
                    border: "1px solid #faf6f0",
                    borderRadius: "999px",
                    padding: "12px 28px",
                  }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>Read Selected Works</span>
                    <Icon icon="ArrowDown" size={16} color="primary" />
                  </HorizontalLayout>
                </Button>
              </div>

              <div data-cursor="PLAY">
                <Button
                  variant="outline"
                  color="cream"
                  onClick={() => scrollToSection("#playground")}
                  style={{
                    backgroundColor: "transparent",
                    color: "#faf6f0",
                    border: "1px solid rgba(250, 246, 240, 0.45)",
                    borderRadius: "999px",
                    padding: "12px 24px",
                  }}
                >
                  Open Desk Playground
                </Button>
              </div>
            </HorizontalLayout>
          </VerticalLayout>
        </div>
      </div>

      {/* KINETIC MARQUEE RIBBON */}
      <div className={styles.marqueeStrip} data-cursor="EXPLORE">
        <div className={styles.marqueeTrack}>
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <span key={`${token}-${idx}`} className={styles.marqueeItem}>
              <span>{token}</span>
              <span style={{ color: "#c99b56" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
