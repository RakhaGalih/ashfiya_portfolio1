import { useRef, useState } from "react";
import { CURIOSITY_NOTES, EXPERIENCES } from "../../../data/portfolioData";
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
import { CollapseText } from "../../molecules/CollapseText/CollapseText";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";
import styles from "./DeskPlaygroundSection.module.css";

interface StickerItem {
  id: string;
  label: string;
  sub: string;
  bg: string;
  fg: string;
  border: string;
  x: number;
  y: number;
  rot: number;
}

const INITIAL_STICKERS: StickerItem[] = [
  {
    id: "s1",
    label: "Terbang, bebas dan lepas.",
    sub: "Motto",
    bg: "#faf6f0",
    fg: "#4a000d",
    border: "#c99b56",
    x: 8,
    y: 22,
    rot: -6,
  },
  {
    id: "s2",
    label: "70K+ Readers",
    sub: "GoodStats",
    bg: "#c99b56",
    fg: "#1d1012",
    border: "#faf6f0",
    x: 52,
    y: 18,
    rot: 5,
  },
  {
    id: "s3",
    label: "23.3K / 2 Wks",
    sub: "@hooapyn",
    bg: "#4a000d",
    fg: "#faf6f0",
    border: "#c99b56",
    x: 20,
    y: 52,
    rot: 3,
  },
  {
    id: "s4",
    label: "Top 3 Intern",
    sub: "Editorial",
    bg: "#f2ebe0",
    fg: "#4a000d",
    border: "#4a000d",
    x: 58,
    y: 50,
    rot: -5,
  },
  {
    id: "s5",
    label: "3x National Podium",
    sub: "UI/UX · Essay · Pitch",
    bg: "#2b0007",
    fg: "#e6c38d",
    border: "#c99b56",
    x: 12,
    y: 78,
    rot: -3,
  },
  {
    id: "s6",
    label: "S-2 Telkom Univ.",
    sub: "SPSS · SmartPLS",
    bg: "#faf6f0",
    fg: "#1d1012",
    border: "#4a000d",
    x: 54,
    y: 77,
    rot: 4,
  },
];

export function DeskPlaygroundSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [noteIdx, setNoteIdx] = useState(0);
  const [stickers, setStickers] = useState<StickerItem[]>(INITIAL_STICKERS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);

  const activeNote = CURIOSITY_NOTES[noteIdx];

  const scatterStickers = () => {
    setStickers((prev) =>
      prev.map((s) => ({
        ...s,
        x: Math.round(6 + Math.random() * 58),
        y: Math.round(16 + Math.random() * 64),
        rot: Math.round(-12 + Math.random() * 24),
      }))
    );
  };

  const resetStickers = () => setStickers(INITIAL_STICKERS);

  const handlePointerDown = (
    id: string,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(id);
  };

  const handlePointerMove = (
    id: string,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (draggingId !== id || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const xPct = Math.max(
      2,
      Math.min(72, ((e.clientX - rect.left) / rect.width) * 100 - 10)
    );
    const yPct = Math.max(
      14,
      Math.min(82, ((e.clientY - rect.top) / rect.height) * 100 - 6)
    );
    setStickers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, x: xPct, y: yPct } : s))
    );
  };

  return (
    <section
      id="playground"
      ref={ref}
      style={{
        backgroundColor: "var(--cream-alt)",
        padding: isMobile ? "68px 18px" : "104px 32px",
      }}
    >
      <div
        id="experience"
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
            04 / BEYOND THE BRIEF · EXPERIENCE &amp; DESK PLAYGROUND
          </Text>
          <Text size="caption" fontFamily="serif" italic color="neutral_600">
            Drag the stamps on the desk or shuffle Dilla&apos;s notes
          </Text>
        </HorizontalLayout>

        <Spacer height={14} />
        <div className={`reveal-rule ${isVisible ? "is-visible" : ""}`}>
          <Divider color="primary" thickness={1.5} />
        </div>
        <Spacer height={isMobile ? 28 : 44} />

        <Grid columns={isMobile ? 1 : 2} gap={isMobile ? 32 : 44} scrollDirection="none">
          {/* LEFT: Shuffling Note Deck + Compact Timeline */}
          <VerticalLayout gap={22}>
            <div
              className={styles.noteDeckCard}
              data-cursor="SHUFFLE"
              onClick={() =>
                setNoteIdx((prev) => (prev + 1) % CURIOSITY_NOTES.length)
              }
            >
              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
              >
                <Text
                  size="overline"
                  color="gold"
                  letterSpacing="0.18em"
                  style={{ textTransform: "uppercase" }}
                >
                  CURIOSITY NOTE 0{noteIdx + 1} / 0{CURIOSITY_NOTES.length}
                </Text>
                <Text size="caption" color="gold">
                  Click to shuffle ↻
                </Text>
              </HorizontalLayout>

              <Spacer height={12} />

              <Text
                key={activeNote.title}
                size="h3"
                fontFamily="serif"
                italic
                color="cream"
                style={{ animation: "fadeIn 0.24s ease-out" }}
              >
                {activeNote.title}
              </Text>
              <Spacer height={10} />
              <Text
                key={activeNote.body}
                size="small"
                color="neutral_300"
                style={{ lineHeight: "1.65", animation: "fadeIn 0.24s ease-out" }}
              >
                {activeNote.body}
              </Text>
            </div>

            <Container
              backgroundColor="white"
              borderColor="neutral_300"
              borderRadius={8}
              padding="xl"
              flexDirection="column"
              boxShadow="none"
              style={{ gap: 14 }}
            >
              <Text
                size="overline"
                color="primary"
                letterSpacing="0.18em"
                style={{ textTransform: "uppercase" }}
              >
                TRACK RECORD TIMELINE
              </Text>

              {EXPERIENCES.map((exp) => (
                <CollapseText
                  key={exp.id}
                  title={`${exp.role} — ${exp.organization}`}
                  description={
                    <VerticalLayout gap={8}>
                      <HorizontalLayout gap={10} align="center" wrap>
                        <Text size="caption" color="neutral_600">
                          {exp.period}
                        </Text>
                        <StatusBadge variant={exp.badgeVariant}>
                          {exp.badge}
                        </StatusBadge>
                      </HorizontalLayout>
                      {exp.highlights.map((hl) => (
                        <Text key={hl} size="small" color="neutral_700">
                          • {hl}
                        </Text>
                      ))}
                    </VerticalLayout>
                  }
                />
              ))}
            </Container>
          </VerticalLayout>

          {/* RIGHT: Interactive Draggable Editorial Stamp Board */}
          <VerticalLayout gap={16}>
            <HorizontalLayout
              justify="space-between"
              align="center"
              wrap
              gap={10}
              mainAxisSize="max"
            >
              <VerticalLayout gap={2}>
                <Text size="h3" fontFamily="serif" weight="bold" color="primary">
                  The Copywriter&apos;s Stamp Desk
                </Text>
                <Text size="caption" color="neutral_600">
                  Grab &amp; drag any achievement stamp around the maroon mat.
                </Text>
              </VerticalLayout>

              <HorizontalLayout gap={8}>
                <Button
                  type="button"
                  variant="primary"
                  color="primary"
                  onClick={scatterStickers}
                  style={{ borderRadius: "999px", padding: "8px 16px" }}
                >
                  Scatter ✦
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  color="primary"
                  onClick={resetStickers}
                  style={{ borderRadius: "999px", padding: "8px 16px" }}
                >
                  Tidy Up
                </Button>
              </HorizontalLayout>
            </HorizontalLayout>

            <div
              ref={boardRef}
              className={styles.deskBoard}
              data-cursor="DRAG"
            >
              <div className={styles.deskGridBg} />

              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
              >
                <Text
                  size="overline"
                  color="gold"
                  letterSpacing="0.2em"
                  style={{ position: "relative", zIndex: 2 }}
                >
                  ASHFIYA DESK MAT · 2026
                </Text>
                <Text
                  size="caption"
                  fontFamily="serif"
                  italic
                  color="neutral_300"
                  style={{ position: "relative", zIndex: 2 }}
                >
                  Drag me!
                </Text>
              </HorizontalLayout>

              {stickers.map((s, idx) => (
                <div
                  key={s.id}
                  onPointerDown={(e) => handlePointerDown(s.id, e)}
                  onPointerMove={(e) => handlePointerMove(s.id, e)}
                  onPointerUp={() => setDraggingId(null)}
                  onPointerCancel={() => setDraggingId(null)}
                  className={`${styles.sticker} ${
                    draggingId === s.id ? styles.stickerDragging : ""
                  }`}
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    backgroundColor: s.bg,
                    color: s.fg,
                    border: `1.5px solid ${s.border}`,
                    transform: `rotate(${s.rot}deg)`,
                    zIndex: idx + 3,
                  }}
                >
                  <div
                    style={{
                      fontSize: "9px",
                      letterSpacing: "0.16em",
                      textTransform: "uppercase",
                      opacity: 0.78,
                      fontWeight: 700,
                    }}
                  >
                    {s.sub}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: isMobile ? "15px" : "18px",
                      fontWeight: 700,
                      lineHeight: 1.2,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </VerticalLayout>
        </Grid>
      </div>
    </section>
  );
}
