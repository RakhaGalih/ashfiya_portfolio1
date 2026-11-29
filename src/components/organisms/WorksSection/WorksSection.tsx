import { useMemo, useState } from "react";
import {
  CASE_STUDIES,
  WORK_CATEGORIES,
  type CaseStudy,
  type WorkCategory,
} from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Button } from "../../atoms/controls/Button/Button";
import { Container } from "../../atoms/display/Container/Container";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Chip } from "../../molecules/Chip/Chip";
import { InfoItem } from "../../molecules/InfoItem/InfoItem";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";
import { TabBar } from "../../molecules/TabBar/TabBar";
import styles from "./WorksSection.module.css";

interface WorksSectionProps {
  onSelectCase: (item: CaseStudy) => void;
}

const HOOAPYN_REELS = [
  {
    id: "r1",
    tag: "REEL HOOK",
    title: "“My therapist said: You should chase what you love.”",
    views: "1.7K+ views",
    note: "Campus park toast reveal",
  },
  {
    id: "r2",
    tag: "BEST PERFORMER",
    title: "“Toast!!” Sweet & Savory Bojongsoang",
    views: "2.0K+ views",
    note: "23.3K 2-week campaign",
  },
  {
    id: "r3",
    tag: "BRAND INTRO",
    title: "“Get to Know Hooapyn!” 4-Slide Carousel",
    views: "748 views",
    note: "Delivery clarity + CTA",
  },
];

const GOODSTATS_CLIPS = [
  {
    category: "NASIONAL · 9 MEI 2025",
    headline:
      "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi?",
    deck: "“Apa kabar dompet para buruh Indonesia di tahun 2025?” — BPS Rp3,09 juta/bulan.",
  },
  {
    category: "MEREK & PERUSAHAAN · 15 MEI 2025",
    headline: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
    deck: "Berdasarkan laporan USDA, ada sekitar 8.593 produsen makanan dan minuman besar di Indonesia.",
  },
  {
    category: "SOSIAL · 29 APRIL 2025",
    headline: "Dilema Pendidikan dan Aspirasi Karier Gen Z Indonesia 2024",
    deck: "Membaca aspirasi karier generasi muda Indonesia lewat data riset terstruktur.",
  },
];

export function WorksSection({ onSelectCase }: WorksSectionProps) {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("all");
  const [activeReel, setActiveReel] = useState(1);
  const [clipIndex, setClipIndex] = useState(0);
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);

  const hooapynCase = CASE_STUDIES[0];
  const goodstatsCase = CASE_STUDIES[1];

  const archiveRows = useMemo(() => {
    if (activeCategory === "all") {
      return CASE_STUDIES.slice(2);
    }
    return CASE_STUDIES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeClip = GOODSTATS_CLIPS[clipIndex];

  return (
    <section
      id="works"
      ref={ref}
      style={{
        backgroundColor: "var(--cream)",
        padding: isMobile ? "68px 18px" : "104px 32px",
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
            03 / CURATED CASE SPREADS &amp; ARCHIVE
          </Text>
          <Text size="caption" fontFamily="serif" italic color="neutral_600">
            Interactive previews · Click any feature to read the full brief &amp; copy
          </Text>
        </HorizontalLayout>

        <Spacer height={14} />
        <div className={`reveal-rule ${isVisible ? "is-visible" : ""}`}>
          <Divider color="primary" thickness={1.5} />
        </div>
        <Spacer height={32} />

        {/* FEATURE SPREAD 01 — HOOAPYN (Asymmetric Left Story + Right Fanned Reels) */}
        {activeCategory === "all" && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "1fr 1.05fr",
                gap: isMobile ? 28 : 48,
                alignItems: "center",
                padding: isMobile ? "24px 0" : "24px 0 56px",
                borderBottom: "1px solid #cbb8b4",
              }}
            >
              <VerticalLayout gap={16}>
                <HorizontalLayout gap={10} align="center" wrap>
                  <Text
                    size="overline"
                    color="primary"
                    letterSpacing="0.18em"
                    style={{
                      padding: "4px 10px",
                      backgroundColor: "#f4e5e7",
                      borderRadius: "999px",
                    }}
                  >
                    FEATURE 01 · F&amp;B SOCIAL COPY
                  </Text>
                  <StatusBadge variant="success">23.3K Engagements</StatusBadge>
                </HorizontalLayout>

                <Text
                  size="h2"
                  fontFamily="serif"
                  weight="bold"
                  color="dark"
                  style={{ lineHeight: "1.15" }}
                >
                  {hooapynCase.title}
                </Text>

                <Text size="body" color="neutral_700">
                  {hooapynCase.summary}
                </Text>

                <Grid columns={2} gap={14} scrollDirection="none">
                  <InfoItem label="2-Week Surge" value="23.3K Engagements" />
                  <InfoItem label="30-Day Reach" value="23.2K Views" />
                </Grid>

                <HorizontalLayout gap={12} align="center" wrap>
                  <div data-cursor="READ">
                    <Button
                      variant="primary"
                      color="primary"
                      onClick={() => onSelectCase(hooapynCase)}
                      style={{ borderRadius: "999px", padding: "11px 24px" }}
                    >
                      <HorizontalLayout gap={8} align="center">
                        <span>Open Hooapyn Case</span>
                        <Icon icon="arrowRight" size={15} color="white" />
                      </HorizontalLayout>
                    </Button>
                  </div>
                  <Text size="caption" fontFamily="serif" italic color="neutral_600">
                    Hover or tap the cards on the right →
                  </Text>
                </HorizontalLayout>
              </VerticalLayout>

              {/* Interactive 3-Card Fanned Reel Deck */}
              <div className={styles.fanContainer}>
                {HOOAPYN_REELS.map((reel, idx) => {
                  const posClass =
                    idx === 0
                      ? styles.fanCardLeft
                      : idx === 1
                        ? styles.fanCardCenter
                        : styles.fanCardRight;
                  return (
                    <div
                      key={reel.id}
                      data-cursor="OPEN"
                      className={`${styles.fanCard} ${posClass} ${
                        activeReel === idx ? styles.fanCardActive : ""
                      }`}
                      onMouseEnter={() => setActiveReel(idx)}
                      onClick={() => onSelectCase(hooapynCase)}
                    >
                      <VerticalLayout gap={8}>
                        <Text
                          size="overline"
                          color="gold"
                          letterSpacing="0.16em"
                        >
                          {reel.tag}
                        </Text>
                        <Text
                          size="h4"
                          fontFamily="serif"
                          italic
                          color="cream"
                          style={{ lineHeight: "1.35" }}
                        >
                          {reel.title}
                        </Text>
                      </VerticalLayout>

                      <VerticalLayout gap={4}>
                        <Divider color="neutral_700" thickness={1} />
                        <Spacer height={6} />
                        <Text size="small" weight="bold" color="gold">
                          {reel.views}
                        </Text>
                        <Text size="caption" color="neutral_300">
                          {reel.note}
                        </Text>
                      </VerticalLayout>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FEATURE SPREAD 02 — GOODSTATS (Left Interactive Newspaper Deck + Right Editorial Story) */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "1.02fr 1fr",
                gap: isMobile ? 28 : 48,
                alignItems: "center",
                padding: isMobile ? "32px 0" : "56px 0",
                borderBottom: "1px solid #cbb8b4",
              }}
            >
              {/* Interactive Cycling GoodStats Press Clipping */}
              <div
                className={styles.clippingStack}
                data-cursor="CYCLE"
                onClick={() =>
                  setClipIndex((prev) => (prev + 1) % GOODSTATS_CLIPS.length)
                }
              >
                <div className={styles.clippingCard}>
                  <HorizontalLayout
                    justify="space-between"
                    align="center"
                    mainAxisSize="max"
                  >
                    <Text
                      size="overline"
                      color="primary"
                      letterSpacing="0.18em"
                    >
                      GOODSTATS CLIPPING 0{clipIndex + 1} / 03
                    </Text>
                    <Text size="caption" color="neutral_600">
                      Click card to flip clipping ↻
                    </Text>
                  </HorizontalLayout>

                  <Spacer height={14} />

                  <Text
                    size="overline"
                    color="neutral_600"
                    letterSpacing="0.14em"
                  >
                    {activeClip.category}
                  </Text>
                  <Spacer height={8} />
                  <Text
                    key={activeClip.headline}
                    size="h3"
                    fontFamily="serif"
                    weight="bold"
                    color="dark"
                    style={{
                      lineHeight: "1.25",
                      animation: "fadeIn 0.24s ease-out",
                    }}
                  >
                    “{activeClip.headline}”
                  </Text>
                  <Spacer height={12} />
                  <Text size="small" color="neutral_700">
                    {activeClip.deck}
                  </Text>

                  <Spacer height={16} />
                  <HorizontalLayout gap={6}>
                    {GOODSTATS_CLIPS.map((c, idx) => (
                      <span
                        key={c.headline}
                        style={{
                          width: idx === clipIndex ? 24 : 8,
                          height: 6,
                          borderRadius: 999,
                          backgroundColor:
                            idx === clipIndex ? "#4a000d" : "#cbb8b4",
                          transition: "width 0.25s ease",
                        }}
                      />
                    ))}
                  </HorizontalLayout>
                </div>
              </div>

              <VerticalLayout gap={16}>
                <HorizontalLayout gap={10} align="center" wrap>
                  <Text
                    size="overline"
                    color="primary"
                    letterSpacing="0.18em"
                    style={{
                      padding: "4px 10px",
                      backgroundColor: "#f4e5e7",
                      borderRadius: "999px",
                    }}
                  >
                    FEATURE 02 · DATA JOURNALISM
                  </Text>
                  <StatusBadge variant="success">Top 3 Best Intern</StatusBadge>
                </HorizontalLayout>

                <Text
                  size="h2"
                  fontFamily="serif"
                  weight="bold"
                  color="dark"
                  style={{ lineHeight: "1.15" }}
                >
                  {goodstatsCase.title}
                </Text>

                <Text size="body" color="neutral_700">
                  {goodstatsCase.summary}
                </Text>

                <Grid columns={3} gap={12} scrollDirection="none">
                  <InfoItem label="Articles" value="80 Pieces" />
                  <InfoItem label="Readership" value="70K+ Readers" />
                  <InfoItem label="Peak Story" value="14K Views" />
                </Grid>

                <div>
                  <Button
                    variant="outline"
                    color="primary"
                    onClick={() => onSelectCase(goodstatsCase)}
                    style={{ borderRadius: "999px", padding: "11px 24px" }}
                  >
                    <HorizontalLayout gap={8} align="center">
                      <span>Inspect GoodStats Case</span>
                      <Icon icon="arrowRight" size={15} color="primary" />
                    </HorizontalLayout>
                  </Button>
                </div>
              </VerticalLayout>
            </div>
          </>
        )}

        <Spacer height={48} />

        {/* ARCHIVE INDEX HEADER + TABBAR FILTER */}
        <HorizontalLayout
          justify="space-between"
          align={isMobile ? "flex-start" : "flex-end"}
          wrap
          gap={20}
          mainAxisSize="max"
        >
          <VerticalLayout gap={6}>
            <Text size="h2" fontFamily="serif" weight="bold" color="primary">
              The Complete Editorial Index
            </Text>
            <Text size="small" color="neutral_600">
              Hover any row for a live snapshot, or click to open the full case
              study.
            </Text>
          </VerticalLayout>

          <div style={{ width: isMobile ? "100%" : "auto" }}>
            <TabBar<WorkCategory>
              active={activeCategory}
              onChange={setActiveCategory}
              tabs={WORK_CATEGORIES}
              placeholder="Filter Works by Discipline"
            />
          </div>
        </HorizontalLayout>

        <Spacer height={24} />

        {/* KINETIC EDITORIAL INDEX LIST */}
        <Container
          backgroundColor="transparent"
          borderColor="transparent"
          borderWidth={0}
          boxShadow="none"
          padding="none"
          flexDirection="column"
          style={{ borderTop: "1.5px solid #4a000d" }}
        >
          {archiveRows.map((item) => (
            <div
              key={item.id}
              data-cursor="READ"
              className={styles.indexRow}
              onMouseEnter={() => setHoveredRowId(item.id)}
              onMouseLeave={() => setHoveredRowId(null)}
              onClick={() => onSelectCase(item)}
            >
              <HorizontalLayout
                justify="space-between"
                align={isMobile ? "flex-start" : "center"}
                wrap
                gap={16}
                mainAxisSize="max"
              >
                <VerticalLayout gap={4} style={{ maxWidth: 640 }}>
                  <HorizontalLayout gap={10} align="center" wrap>
                    <Text
                      size="overline"
                      color="primary"
                      className={styles.rowSubtle}
                      letterSpacing="0.16em"
                    >
                      {item.issueNumber} · {item.categoryLabel}
                    </Text>
                    <Text
                      size="caption"
                      color="neutral_600"
                      className={styles.rowSubtle}
                    >
                      {item.timeframe}
                    </Text>
                  </HorizontalLayout>

                  <Text
                    size="h3"
                    fontFamily="serif"
                    weight="bold"
                    color="dark"
                    className={styles.rowMain}
                  >
                    {item.title}
                  </Text>

                  <Text
                    size="small"
                    color="neutral_600"
                    className={styles.rowSubtle}
                  >
                    {item.clientOrContext} — {item.impactHeadline}
                  </Text>
                </VerticalLayout>

                <HorizontalLayout gap={12} align="center">
                  <StatusBadge variant={item.badgeVariant}>
                    {item.badgeText}
                  </StatusBadge>
                  <Chip label="Open →" variant="default" />
                </HorizontalLayout>
              </HorizontalLayout>

              {/* Floating Preview Card on Desktop Hover */}
              {hoveredRowId === item.id && !isMobile && (
                <div className={styles.hoverFloatCard}>
                  <Text
                    size="overline"
                    color="primary"
                    letterSpacing="0.14em"
                  >
                    QUICK PREVIEW
                  </Text>
                  <Spacer height={6} />
                  <Text
                    size="small"
                    fontFamily="serif"
                    italic
                    color="dark"
                    style={{ lineHeight: "1.4" }}
                  >
                    {item.summary}
                  </Text>
                  <Spacer height={10} />
                  <Text size="caption" weight="bold" color="primary">
                    {item.metrics[0]?.label}: {item.metrics[0]?.value}
                  </Text>
                </div>
              )}
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
