import { useState } from "react";
import { PROCESS_STEPS } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Button } from "../../atoms/controls/Button/Button";
import { Container } from "../../atoms/display/Container/Container";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Chip } from "../../molecules/Chip/Chip";
import { CollapseContainer } from "../../molecules/CollapseContainer/CollapseContainer";

const ALCHEMY_EXAMPLES = [
  {
    id: "hooapyn",
    label: "Hooapyn F&B",
    rawLabel: "RAW PRODUCT BRIEF",
    rawText:
      "We sell sweet & savory toast near Telkom University. Delivery only via WhatsApp. Please promote our toast.",
    copyLabel: "ASHFIYA'S REEL & BIO COPY",
    copyText:
      "“My therapist said: ‘You should chase what you love.’” — paired with warm golden toast in Bojongsoang & zero-friction WA delivery copy.",
    kpi: "23.3K engagements in 2 weeks (from a 166-follower account)",
  },
  {
    id: "goodstats",
    label: "GoodStats BPS Data",
    rawLabel: "RAW STATISTICAL RELEASE",
    rawText:
      "BPS February 2025 labor data shows average national worker wages at Rp3.09 million/month across primary and tertiary sectors.",
    copyLabel: "ASHFIYA'S EDITORIAL HOOK",
    copyText:
      "“Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi? — Apa kabar dompet para buruh Indonesia di tahun 2025?”",
    kpi: "Part of 80 published articles · 70K+ readers · 14K peak views",
  },
  {
    id: "disakerja",
    label: "DisaKerja UX",
    rawLabel: "RAW PROBLEM STATEMENT",
    rawText:
      "People with disabilities face high unemployment barriers on mainstream recruitment platforms.",
    copyLabel: "ASHFIYA'S RESEARCH-LED SOLUTION",
    copyText:
      "Synthesized disability community interviews with labor barrier data into accessible onboarding copy & DisaKerja’s employer-ready prototype.",
    kpi: "2nd Place (Juara II) — FORTEX 5.0 UI/UX Competition 2025",
  },
];

export function ProcessSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [selectedExample, setSelectedExample] = useState(0);
  const [showCopy, setShowCopy] = useState(true);

  const active = ALCHEMY_EXAMPLES[selectedExample];

  return (
    <section
      id="process"
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #4a000d 0%, #300008 100%)",
        padding: isMobile ? "68px 18px" : "100px 32px",
        color: "var(--cream)",
      }}
    >
      <div
        className={`reveal-block ${isVisible ? "is-visible" : ""}`}
        style={{ maxWidth: 1180, margin: "0 auto" }}
      >
        <HorizontalLayout
          justify="space-between"
          align="center"
          wrap
          gap={12}
          mainAxisSize="max"
        >
          <Text
            size="overline"
            color="gold"
            letterSpacing="0.24em"
            style={{ textTransform: "uppercase" }}
          >
            02 / THE COPYWRITER&apos;S ALCHEMY
          </Text>
          <Text size="caption" fontFamily="serif" italic color="neutral_300">
            Flip between raw research and finished copy
          </Text>
        </HorizontalLayout>

        <Spacer height={14} />
        <div className={`reveal-rule ${isVisible ? "is-visible" : ""}`}>
          <Divider color="gold" thickness={1} />
        </div>
        <Spacer height={32} />

        {/* Interactive Before/After Copy Transformer */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.05fr",
            gap: isMobile ? 28 : 48,
            alignItems: "center",
          }}
        >
          <VerticalLayout gap={16}>
            <Text size="h1" fontFamily="serif" weight="bold" color="cream">
              I don&apos;t guess words.{" "}
              <span style={{ fontStyle: "italic", color: "#e6c38d" }}>
                I translate friction.
              </span>
            </Text>
            <Text size="body" color="neutral_300">
              Toggle any project below to watch a dry brief or dataset transform
              into the actual hook, headline, or product narrative that hit its
              KPI.
            </Text>

            <HorizontalLayout gap={8} wrap>
              {ALCHEMY_EXAMPLES.map((ex, idx) => {
                const isSelected = idx === selectedExample;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    data-cursor="SWITCH"
                    onClick={() => {
                      setSelectedExample(idx);
                      setShowCopy(true);
                    }}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "999px",
                      border: isSelected
                        ? "1px solid #c99b56"
                        : "1px solid rgba(250, 246, 240, 0.25)",
                      backgroundColor: isSelected ? "#faf6f0" : "transparent",
                      color: isSelected ? "#4a000d" : "#faf6f0",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.22s ease",
                    }}
                  >
                    {ex.label}
                  </button>
                );
              })}
            </HorizontalLayout>
          </VerticalLayout>

          {/* Interactive Flip Card */}
          <div
            data-cursor="FLIP"
            onClick={() => setShowCopy((prev) => !prev)}
            style={{
              backgroundColor: showCopy ? "#faf6f0" : "#220005",
              color: showCopy ? "#1d1012" : "#faf6f0",
              border: showCopy
                ? "1px solid #faf6f0"
                : "1px solid rgba(201, 155, 86, 0.45)",
              borderRadius: "6px",
              padding: isMobile ? "24px 20px" : "32px 30px",
              boxShadow: showCopy
                ? "10px 14px 0px #c99b56"
                : "10px 14px 0px rgba(250, 246, 240, 0.14)",
              cursor: "pointer",
              transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <HorizontalLayout
              justify="space-between"
              align="center"
              mainAxisSize="max"
              gap={12}
            >
              <Text
                size="overline"
                color={showCopy ? "primary" : "gold"}
                letterSpacing="0.2em"
                style={{ textTransform: "uppercase" }}
              >
                {showCopy ? active.copyLabel : active.rawLabel}
              </Text>

              <Button
                type="button"
                variant="outline"
                color="primary"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowCopy((prev) => !prev);
                }}
                style={{
                  padding: "6px 14px",
                  borderRadius: "999px",
                  backgroundColor: showCopy ? "#4a000d" : "#faf6f0",
                  color: showCopy ? "#faf6f0" : "#4a000d",
                  border: "none",
                }}
              >
                {showCopy ? "See Raw Brief ↺" : "Reveal Copy →"}
              </Button>
            </HorizontalLayout>

            <Spacer height={18} />

            <Text
              key={`${active.id}-${showCopy}`}
              size="h3"
              fontFamily={showCopy ? "serif" : "sans"}
              italic={showCopy}
              color={showCopy ? "dark" : "cream"}
              style={{
                lineHeight: "1.42",
                animation: "fadeIn 0.25s ease-out",
              }}
            >
              {showCopy ? active.copyText : active.rawText}
            </Text>

            <Spacer height={20} />
            <Divider
              color={showCopy ? "neutral_300" : "neutral_700"}
              thickness={1}
            />
            <Spacer height={12} />

            <Text
              size="caption"
              weight="semibold"
              color={showCopy ? "primary" : "gold"}
            >
              KPI Result: {active.kpi}
            </Text>
          </div>
        </div>

        <Spacer height={54} />

        {/* Editorial Numbered Index Strip (Replacing uniform 4-card boxes) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(4, 1fr)",
            borderTop: "1px solid rgba(250, 246, 240, 0.22)",
            borderBottom: "1px solid rgba(250, 246, 240, 0.22)",
          }}
        >
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              style={{
                padding: isMobile ? "22px 4px" : "28px 22px",
                borderRight:
                  !isMobile && idx < 3
                    ? "1px solid rgba(250, 246, 240, 0.16)"
                    : "none",
                borderBottom:
                  isMobile && idx < 3
                    ? "1px solid rgba(250, 246, 240, 0.16)"
                    : "none",
              }}
            >
              <Text size="h2" fontFamily="serif" italic color="gold">
                {item.step}
              </Text>
              <Spacer height={8} />
              <Text size="h4" fontFamily="serif" weight="bold" color="cream">
                {item.title}
              </Text>
              <Spacer height={8} />
              <Text
                size="small"
                color="neutral_300"
                style={{ lineHeight: "1.6", opacity: 0.9 }}
              >
                {item.description}
              </Text>
            </div>
          ))}
        </div>

        <Spacer height={32} />

        <CollapseContainer
          title="Behind the Numbers: Quantitative & Research Toolkit"
          subtitle="Click to inspect Excel, SPSS, SmartPLS & EViews proof from S-2 Manajemen Telkom University"
          leftIcon="filter"
          backgroundColor="cream"
          borderColor="neutral_300"
        >
          <Grid columns={isMobile ? 1 : 2} gap={24} scrollDirection="none">
            <VerticalLayout gap={10}>
              <Text size="h4" fontFamily="serif" weight="bold" color="primary">
                Statistical &amp; Business Analysis Stack
              </Text>
              <Text size="body" color="neutral_700">
                Hands-on experience running data collection, hypothesis testing,
                and paper development across{" "}
                <strong>Excel, SPSS, SmartPLS, and EViews</strong>—turning
                bootstrapping outputs into clear strategic narratives.
              </Text>
              <Spacer height={4} />
              <HorizontalLayout gap={8} wrap>
                <Chip label="Excel" variant="primary" />
                <Chip label="SPSS" variant="primary" />
                <Chip label="SmartPLS" variant="primary" />
                <Chip label="EViews" variant="primary" />
              </HorizontalLayout>
            </VerticalLayout>

            <Container
              backgroundColor="cream_alt"
              borderColor="neutral_300"
              borderRadius={8}
              padding="lg"
              flexDirection="column"
              boxShadow="none"
            >
              <Text
                size="overline"
                color="primary"
                letterSpacing="0.16em"
                style={{ textTransform: "uppercase" }}
              >
                FEATURED LECTURE RESEARCH SNAPSHOT
              </Text>
              <Spacer height={8} />
              <Text size="body" weight="semibold" color="dark">
                Generational Technology Adoption &amp; Trust Study (N = 306)
              </Text>
              <Spacer height={6} />
              <Text size="small" color="neutral_700">
                • 49% Male / 51% Female · 72% Millennial / 28% Gen Z · Business
                &amp; Non-Business institutions.
              </Text>
              <Text size="small" color="neutral_700">
                • SmartPLS Bootstrapping compared Baby Boomer vs. Gen X path
                coefficients (CR, PR, PEOU, PU, TR, IU).
              </Text>
            </Container>
          </Grid>
        </CollapseContainer>
      </div>
    </section>
  );
}
