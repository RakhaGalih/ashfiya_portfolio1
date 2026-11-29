import { useState } from "react";
import { PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Container } from "../../atoms/display/Container/Container";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Chip } from "../../molecules/Chip/Chip";

interface AnnotationKey {
  id: "curious" | "research" | "insights" | "stories";
  phrase: string;
  tag: string;
  note: string;
}

const ANNOTATIONS: AnnotationKey[] = [
  {
    id: "curious",
    phrase: "curious",
    tag: "MARGIN NOTE 01 · CURIOSITY",
    note: "I read footnotes, BPS releases, and food stall reviews the same way—hunting for the detail everyone else skimmed past.",
  },
  {
    id: "research",
    phrase: "research-driven problem solver",
    tag: "MARGIN NOTE 02 · S-2 RIGOR",
    note: "Backed by S-2 Manajemen at Telkom University—fluent in Excel, SPSS, SmartPLS, and EViews, so my copy stands up in the boardroom too.",
  },
  {
    id: "insights",
    phrase: "uncovering insights",
    tag: "MARGIN NOTE 03 · SIGNAL OVER NOISE",
    note: "Whether it's 306 survey respondents or 8,593 Indonesian F&B producers, data only works when you find the human tension inside it.",
  },
  {
    id: "stories",
    phrase: "meaningful stories, strategies, and solutions",
    tag: "MARGIN NOTE 04 · OUTCOME",
    note: "80 GoodStats articles (70K+ readers) + 23.3K Hooapyn engagements in 2 weeks + 3 national competition podiums.",
  },
];

export function AboutSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeNote, setActiveNote] = useState<AnnotationKey["id"]>("curious");

  const currentNote =
    ANNOTATIONS.find((a) => a.id === activeNote) ?? ANNOTATIONS[0];

  return (
    <section
      id="about"
      ref={ref}
      style={{
        backgroundColor: "var(--cream)",
        padding: isMobile ? "68px 18px" : "104px 32px",
        overflow: "hidden",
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
            color="primary"
            letterSpacing="0.24em"
            style={{ textTransform: "uppercase" }}
          >
            01 / EDITOR&apos;S LETTER &amp; ANNOTATED BIO
          </Text>
          <Text size="caption" fontFamily="serif" italic color="neutral_600">
            Click the underlined phrases to read Dilla&apos;s margin notes
          </Text>
        </HorizontalLayout>

        <Spacer height={14} />
        <div className={`reveal-rule ${isVisible ? "is-visible" : ""}`}>
          <Divider color="primary" thickness={1.5} />
        </div>
        <Spacer height={isMobile ? 30 : 48} />

        {/* Asymmetric 7 / 5 Magazine Spread */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.25fr 0.85fr",
            gap: isMobile ? 32 : 56,
            alignItems: "start",
          }}
        >
          {/* Left: Interactive Red-Pen Annotated Bio */}
          <VerticalLayout gap={26}>
            <Text
              size="overline"
              color="primary"
              letterSpacing="0.18em"
              style={{ textTransform: "uppercase" }}
            >
              INTERACTIVE BIO · CLICK HIGHLIGHTS
            </Text>

            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-serif)",
                fontSize: isMobile ? "26px" : "36px",
                lineHeight: 1.32,
                color: "#1d1012",
                fontWeight: 500,
              }}
            >
              “A{" "}
              <button
                type="button"
                data-cursor="NOTE"
                onClick={() => setActiveNote("curious")}
                style={{
                  background:
                    activeNote === "curious" ? "#4a000d" : "transparent",
                  color: activeNote === "curious" ? "#faf6f0" : "#4a000d",
                  border: "none",
                  borderBottom: "2px solid #4a000d",
                  font: "inherit",
                  fontStyle: "italic",
                  padding: "0 6px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.22s ease",
                }}
              >
                curious
              </button>
              ,{" "}
              <button
                type="button"
                data-cursor="NOTE"
                onClick={() => setActiveNote("research")}
                style={{
                  background:
                    activeNote === "research" ? "#4a000d" : "transparent",
                  color: activeNote === "research" ? "#faf6f0" : "#4a000d",
                  border: "none",
                  borderBottom: "2px solid #4a000d",
                  font: "inherit",
                  fontStyle: "italic",
                  padding: "0 6px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.22s ease",
                }}
              >
                research-driven problem solver
              </button>{" "}
              who enjoys exploring complex information,{" "}
              <button
                type="button"
                data-cursor="NOTE"
                onClick={() => setActiveNote("insights")}
                style={{
                  background:
                    activeNote === "insights" ? "#4a000d" : "transparent",
                  color: activeNote === "insights" ? "#faf6f0" : "#4a000d",
                  border: "none",
                  borderBottom: "2px solid #4a000d",
                  font: "inherit",
                  fontStyle: "italic",
                  padding: "0 6px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.22s ease",
                }}
              >
                uncovering insights
              </button>
              , and translating them into{" "}
              <button
                type="button"
                data-cursor="NOTE"
                onClick={() => setActiveNote("stories")}
                style={{
                  background:
                    activeNote === "stories" ? "#4a000d" : "transparent",
                  color: activeNote === "stories" ? "#faf6f0" : "#4a000d",
                  border: "none",
                  borderBottom: "2px solid #4a000d",
                  font: "inherit",
                  fontStyle: "italic",
                  padding: "0 6px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  transition: "all 0.22s ease",
                }}
              >
                meaningful stories, strategies, and solutions
              </button>
              .”
            </p>

            {/* Live Margin Note Pop-in */}
            <div
              key={currentNote.id}
              style={{
                padding: "20px 24px",
                backgroundColor: "#f2ebe0",
                borderLeft: "4px solid #4a000d",
                borderRadius: "0 14px 14px 0",
                animation: "fadeIn 0.28s ease-out",
              }}
            >
              <Text
                size="overline"
                color="primary"
                letterSpacing="0.18em"
                style={{ textTransform: "uppercase" }}
              >
                {currentNote.tag}
              </Text>
              <Spacer height={6} />
              <Text size="body" color="dark" style={{ lineHeight: "1.65" }}>
                {currentNote.note}
              </Text>
            </div>

            <HorizontalLayout gap={8} wrap>
              <Chip label="Copywriting" variant="primary" />
              <Chip label="Data Storytelling" />
              <Chip label="F&B Brand Voice" />
              <Chip label="Business Analysis" />
              <Chip label="UX & Essay Narrative" />
            </HorizontalLayout>
          </VerticalLayout>

          {/* Right: Tilted Editorial Motto Card + Raw Hairline Ledger */}
          <VerticalLayout gap={28}>
            <div
              data-cursor="MOTTO"
              style={{
                backgroundColor: "#4a000d",
                color: "#faf6f0",
                padding: "28px 26px",
                borderRadius: "4px",
                border: "1px solid #c99b56",
                transform: isMobile ? "none" : "rotate(2deg)",
                boxShadow: "12px 16px 0px #2b0007",
                transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              onMouseEnter={(e) => {
                if (!isMobile) e.currentTarget.style.transform = "rotate(0deg) translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                if (!isMobile) e.currentTarget.style.transform = "rotate(2deg)";
              }}
            >
              <HorizontalLayout justify="space-between" align="center" mainAxisSize="max">
                <Text
                  size="overline"
                  color="gold"
                  letterSpacing="0.2em"
                  style={{ textTransform: "uppercase" }}
                >
                  CREATIVE PHILOSOPHY
                </Text>
                <Text size="caption" color="gold">
                  ✦ 2026
                </Text>
              </HorizontalLayout>

              <Spacer height={14} />

              <Text size="h1" fontFamily="script" color="cream">
                {PROFILE.motto}
              </Text>

              <Spacer height={12} />

              <Text size="small" color="neutral_300" style={{ lineHeight: "1.65" }}>
                To fly freely as a writer isn&apos;t winging it. Research is the
                runway—once the insight is solid, the voice can go anywhere:
                sassy, analytical, warm, or razor-sharp.
              </Text>
            </div>

            {/* Minimal Typographic Spec Ledger (No boxy SaaS cards) */}
            <Container
              backgroundColor="transparent"
              borderColor="transparent"
              borderWidth={0}
              boxShadow="none"
              padding="none"
              flexDirection="column"
              style={{ gap: 12 }}
            >
              <Grid columns={2} gap={18} scrollDirection="none">
                {[
                  { k: "Degree", v: "S-2 Manajemen, Telkom Univ." },
                  { k: "Editorial Reach", v: "80 Articles · 70K+ Readers" },
                  { k: "Social Velocity", v: "23.3K Engagements / 2 Wks" },
                  { k: "Recognition", v: "Top 3 Intern · 3x Podiums" },
                ].map((row) => (
                  <div
                    key={row.k}
                    style={{
                      borderTop: "1px solid #cbb8b4",
                      paddingTop: "10px",
                    }}
                  >
                    <Text
                      size="overline"
                      color="neutral_600"
                      letterSpacing="0.14em"
                      style={{ textTransform: "uppercase" }}
                    >
                      {row.k}
                    </Text>
                    <Spacer height={4} />
                    <Text size="small" weight="semibold" color="dark">
                      {row.v}
                    </Text>
                  </div>
                ))}
              </Grid>
            </Container>
          </VerticalLayout>
        </div>
      </div>
    </section>
  );
}
