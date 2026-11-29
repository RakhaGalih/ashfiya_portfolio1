import { useState } from "react";
import { PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import styles from "./AboutSection.module.css";

interface AnnotationKey {
  id: "curious" | "research" | "insights" | "stories";
  tag: string;
  note: string;
}

const ANNOTATIONS: AnnotationKey[] = [
  {
    id: "curious",
    tag: "NOTE 01 · CURIOSITY",
    note: "I read footnotes, BPS tables, and customer reviews the same way—looking for what everyone else skipped.",
  },
  {
    id: "research",
    tag: "NOTE 02 · S-2 RIGOR",
    note: "S-2 Manajemen at Telkom University · Excel, SPSS, SmartPLS & EViews.",
  },
  {
    id: "insights",
    tag: "NOTE 03 · INSIGHT",
    note: "Whether it's 306 survey respondents or 8,593 F&B producers, data is only useful once it makes sense to people.",
  },
  {
    id: "stories",
    tag: "NOTE 04 · IMPACT",
    note: "80 GoodStats articles · 23.3K Hooapyn engagements · 3 national competition podiums.",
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
        padding: isMobile ? "84px 20px" : "140px 36px",
        overflow: "hidden",
      }}
    >
      <div
        className={`reveal-block ${isVisible ? "is-visible" : ""}`}
        style={{ maxWidth: 1120, margin: "0 auto" }}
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
            01 / ABOUT
          </Text>
          <Text size="caption" fontFamily="serif" italic color="neutral_600">
            Click underlined words
          </Text>
        </HorizontalLayout>

        <Spacer height={14} />
        <div className={`reveal-rule ${isVisible ? "is-visible" : ""}`}>
          <Divider color="primary" thickness={1.5} />
        </div>
        <Spacer height={isMobile ? 36 : 64} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.3fr 0.7fr",
            gap: isMobile ? 40 : 72,
            alignItems: "start",
          }}
        >
          {/* Left: Smooth Annotated Bio */}
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={28}>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-serif)",
                  fontSize: isMobile ? "26px" : "38px",
                  lineHeight: 1.42,
                  color: "#1d1012",
                  fontWeight: 500,
                }}
              >
                “A{" "}
                <span
                  role="button"
                  tabIndex={0}
                  data-cursor="NOTE"
                  onClick={() => setActiveNote("curious")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("curious");
                  }}
                  className={`${styles.phraseBtn} ${
                    activeNote === "curious" ? styles.phraseBtnActive : ""
                  }`}
                >
                  curious
                </span>
                ,{" "}
                <span
                  role="button"
                  tabIndex={0}
                  data-cursor="NOTE"
                  onClick={() => setActiveNote("research")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("research");
                  }}
                  className={`${styles.phraseBtn} ${
                    activeNote === "research" ? styles.phraseBtnActive : ""
                  }`}
                >
                  research-driven problem solver
                </span>{" "}
                who enjoys exploring complex information,{" "}
                <span
                  role="button"
                  tabIndex={0}
                  data-cursor="NOTE"
                  onClick={() => setActiveNote("insights")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("insights");
                  }}
                  className={`${styles.phraseBtn} ${
                    activeNote === "insights" ? styles.phraseBtnActive : ""
                  }`}
                >
                  uncovering insights
                </span>
                , and translating them into{" "}
                <span
                  role="button"
                  tabIndex={0}
                  data-cursor="NOTE"
                  onClick={() => setActiveNote("stories")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("stories");
                  }}
                  className={`${styles.phraseBtn} ${
                    activeNote === "stories" ? styles.phraseBtnActive : ""
                  }`}
                >
                  meaningful stories, strategies, and solutions
                </span>
                .”
              </p>

              {/* Smoothly Animated Note Card */}
              <div key={currentNote.id} className={styles.noteCard}>
                <div className={styles.noteTopLine} />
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
            </VerticalLayout>
          </div>

          {/* Right: Tilted Motto Card */}
          <div
            data-cursor="MOTTO"
            className="reveal-right"
            style={{
              ["--reveal-delay" as string]: "220ms",
              backgroundColor: "#4a000d",
              color: "#faf6f0",
              padding: "32px 28px",
              borderRadius: "4px",
              border: "1px solid #c99b56",
              transform: isMobile ? "none" : "rotate(2deg)",
              boxShadow: "10px 14px 0px #2b0007",
              transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            onMouseEnter={(e) => {
              if (!isMobile) e.currentTarget.style.transform = "rotate(0deg) translateY(-4px)";
            }}
            onMouseLeave={(e) => {
              if (!isMobile) e.currentTarget.style.transform = "rotate(2deg)";
            }}
          >
            <Text
              size="overline"
              color="gold"
              letterSpacing="0.2em"
              style={{ textTransform: "uppercase" }}
            >
              MOTTO
            </Text>
            <Spacer height={12} />
            <Text size="h1" fontFamily="script" color="cream">
              {PROFILE.motto}
            </Text>
            <Spacer height={18} />
            <Divider color="neutral_700" thickness={1} />
            <Spacer height={14} />
            <Text size="small" color="neutral_300">
              {PROFILE.fullName}
            </Text>
            <Spacer height={4} />
            <Text size="caption" color="gold">
              {PROFILE.degree}
            </Text>
          </div>
        </div>
      </div>
    </section>
  );
}
