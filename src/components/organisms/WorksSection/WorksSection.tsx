import { useState } from "react";
import {
  ASSETS,
  CASE_STUDIES,
  GOODSTATS_PROFILE_URL,
  type CaseStudy,
} from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Button } from "../../atoms/controls/Button/Button";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { CountUpText, InfoItem } from "../../molecules/InfoItem/InfoItem";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";
import styles from "./WorksSection.module.css";

interface WorksSectionProps {
  onSelectCase: (item: CaseStudy) => void;
}

function MedalBadge({ rank }: { rank: 2 | 3 }) {
  const isSilver = rank === 2;
  const gradId = isSilver ? "silverMedalGrad" : "bronzeMedalGrad";
  return (
    <div
      className={styles.medalHolder}
      title={isSilver ? "Juara II (Perak)" : "Juara III (Perunggu)"}
    >
      <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
        <defs>
          <linearGradient
            id="silverMedalGrad"
            x1="6"
            y1="20"
            x2="46"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#cfd6df" />
            <stop offset="100%" stopColor="#7f8894" />
          </linearGradient>
          <linearGradient
            id="bronzeMedalGrad"
            x1="6"
            y1="20"
            x2="46"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#f5cfb0" />
            <stop offset="48%" stopColor="#c6834e" />
            <stop offset="100%" stopColor="#7c451e" />
          </linearGradient>
        </defs>
        <path d="M14 0H24L27 24H19L14 0Z" fill="#4a000d" />
        <path d="M38 0H28L25 24H33L38 0Z" fill="#730d1f" />
        <path d="M17 0H21L24 24H21L17 0Z" fill="#c99b56" />
        <path d="M35 0H31L28 24H31L35 0Z" fill="#c99b56" />
        <circle
          cx="26"
          cy="40"
          r="20"
          fill={`url(#${gradId})`}
          stroke="#4a000d"
          strokeWidth="1.5"
        />
        <circle
          cx="26"
          cy="40"
          r="15.5"
          fill="none"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1"
        />
        <text
          x="26"
          y="46"
          textAnchor="middle"
          fill="#2b0007"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="19"
        >
          {rank}
        </text>
      </svg>
    </div>
  );
}

export function WorksSection({ onSelectCase }: WorksSectionProps) {
  const { isMobile } = useBreakpoint();
  const { ref: headRef, isVisible: headVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: hooapynRef, isVisible: hooapynVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: goodstatsRef, isVisible: goodstatsVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: compRef, isVisible: compVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: researchRef, isVisible: researchVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: kpiRef, isVisible: kpiVisible } = useScrollReveal<HTMLDivElement>();

  const [activeReel, setActiveReel] = useState(1);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [articleIdx, setArticleIdx] = useState(0);
  const [researchIdx, setResearchIdx] = useState(0);

  const hooapynCase = CASE_STUDIES[0];
  const goodstatsCase = CASE_STUDIES[1];
  const researchCase = CASE_STUDIES[5];
  const kpiCase = CASE_STUDIES[6];
  const currentArticle = ASSETS.articles[articleIdx];
  const currentResearch = ASSETS.research[researchIdx];

  const textAlign = isMobile ? "center" : "left";
  const layoutAlign = isMobile ? "center" : "flex-start";
  const rowJustify = isMobile ? "center" : "flex-start";

  return (
    <section
      id="works"
      style={{
        backgroundColor: "var(--cream)",
        padding: isMobile ? "84px 20px" : "136px 36px",
      }}
    >
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        {/* Header Reveal */}
        <div
          ref={headRef}
          className={`reveal-block ${headVisible ? "is-visible" : ""}`}
        >
          <HorizontalLayout
            justify={isMobile ? "center" : "space-between"}
            align="center"
            wrap
            gap={10}
            mainAxisSize="max"
          >
            <Text
              size="overline"
              color="primary"
              letterSpacing="0.24em"
              align={textAlign}
              style={{ textTransform: "uppercase" }}
            >
              03 / SELECTED WORKS
            </Text>
            <Text
              size="caption"
              fontFamily="serif"
              italic
              color="neutral_600"
              align={textAlign}
            >
              Play Reels below the phones or click any project
            </Text>
          </HorizontalLayout>

          <Spacer height={14} />
          <div className={`reveal-rule ${headVisible ? "is-visible" : ""}`}>
            <Divider color="primary" thickness={1.5} />
          </div>
        </div>

        {/* FEATURE 01 — HOOAPYN */}
        <div
          ref={hooapynRef}
          className={`reveal-block ${hooapynVisible ? "is-visible" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.88fr 1.12fr",
            gap: isMobile ? 32 : 48,
            alignItems: "center",
            padding: isMobile ? "44px 0" : "72px 0",
            borderBottom: "1px solid #cbb8b4",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={18} align={layoutAlign}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text size="overline" color="primary" letterSpacing="0.18em">
                  01 · SOCIAL COPY
                </Text>
                <StatusBadge variant="success">
                  {hooapynCase.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                align={textAlign}
              >
                {hooapynCase.title}
              </Text>

              <Text
                size="body"
                color="neutral_700"
                align={textAlign}
                style={{ maxWidth: 420 }}
              >
                {hooapynCase.summary}
              </Text>

              <Grid columns={2} gap={18} scrollDirection="none">
                <InfoItem
                  label="2-Week Engagements"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={23.3}
                      decimals={1}
                      suffix="K"
                      active={hooapynVisible}
                    />
                  }
                />
                <InfoItem
                  label="Content Produced"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={10}
                      prefix="> "
                      suffix=" Pieces"
                      active={hooapynVisible}
                    />
                  }
                />
              </Grid>

              <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
                <Button
                  variant="primary"
                  color="primary"
                  onClick={() => onSelectCase(hooapynCase)}
                  style={{ borderRadius: "999px", padding: "11px 24px" }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>View Case</span>
                    <Icon icon="arrowRight" size={15} color="white" />
                  </HorizontalLayout>
                </Button>

                <a
                  href="https://www.instagram.com/reel/DfTV3NLz_FQ/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineLinkBtn}
                >
                  Open Instagram ↗
                </a>
              </HorizontalLayout>
            </VerticalLayout>
          </div>

          {/* Fanned Smartphone Mockups on Desktop / Centered Single Phone Switcher on Mobile */}
          <div
            className={`reveal-right ${styles.fanContainer}`}
            style={{ ["--reveal-delay" as string]: "260ms" }}
          >
            {isMobile && (
              <HorizontalLayout gap={8} justify="center" wrap>
                {ASSETS.sosmed.slice(0, 3).map((post, idx) => {
                  const selected = activeReel === idx;
                  return (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => {
                        setActiveReel(idx);
                        setPlayingReelId(null);
                      }}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "999px",
                        backgroundColor: selected ? "#4a000d" : "#faf6f0",
                        color: selected ? "#faf6f0" : "#4a000d",
                        border: "1.5px solid #4a000d",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.25s ease",
                      }}
                    >
                      Reel 0{idx + 1}
                    </button>
                  );
                })}
              </HorizontalLayout>
            )}

            {ASSETS.sosmed.slice(0, 3).map((post, idx) => {
              if (isMobile && activeReel !== idx) return null;
              const colPosClass =
                idx === 0
                  ? styles.phoneColLeft
                  : idx === 1
                    ? styles.phoneColCenter
                    : styles.phoneColRight;
              const isPlaying = playingReelId === post.id;

              return (
                <div
                  key={post.id}
                  className={`${styles.phoneColumn} ${colPosClass} ${
                    activeReel === idx ? styles.phoneColActive : ""
                  } ${isPlaying ? styles.phoneColPlaying : ""}`}
                  onMouseEnter={() => setActiveReel(idx)}
                >
                  <div
                    className={styles.phoneFrame}
                    data-cursor="OPEN"
                    onClick={() => onSelectCase(hooapynCase)}
                  >
                    <div className={styles.phoneScreen}>
                      <div className={styles.dynamicIsland} />

                      {isPlaying && post.reelCode ? (
                        <iframe
                          title={post.hook}
                          src={`https://www.instagram.com/reel/${post.reelCode}/embed/`}
                          style={{
                            width: "100%",
                            height: "100%",
                            border: "none",
                            backgroundColor: "#140507",
                          }}
                          allow="autoplay; encrypted-media; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <Image
                          src={post.src}
                          alt={post.hook}
                          width="100%"
                          height="100%"
                          fit="cover"
                          skeleton={false}
                        />
                      )}

                      <div className={styles.homeIndicator} />
                    </div>
                  </div>

                  {/* Play Button BELOW Phone */}
                  <div className={styles.phoneActions}>
                    {post.reelCode && (
                      <button
                        type="button"
                        className={styles.playUnderBtn}
                        onClick={() =>
                          setPlayingReelId(isPlaying ? null : post.id)
                        }
                      >
                        {isPlaying ? "■ Stop" : "▶ Play Reel"}
                      </button>
                    )}
                    {post.igUrl && (
                      <a
                        href={post.igUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.igLinkPill}
                      >
                        IG ↗
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FEATURE 02 — GOODSTATS */}
        <div
          ref={goodstatsRef}
          className={`reveal-block ${goodstatsVisible ? "is-visible" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.05fr",
            gap: isMobile ? 32 : 56,
            alignItems: "center",
            padding: isMobile ? "44px 0" : "72px 0",
            borderBottom: "1px solid #cbb8b4",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <div
              className={styles.articleCard}
              data-cursor="FLIP"
              onClick={() =>
                setArticleIdx((prev) => (prev + 1) % ASSETS.articles.length)
              }
            >
              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
                gap={8}
              >
                <Text size="overline" color="primary" letterSpacing="0.16em">
                  CLIP 0{articleIdx + 1} / 0{ASSETS.articles.length}
                </Text>

                <button
                  type="button"
                  className={styles.flipPillBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setArticleIdx((prev) => (prev + 1) % ASSETS.articles.length);
                  }}
                >
                  Click to Flip Clip ↻
                </button>
              </HorizontalLayout>

              <Spacer height={14} />

              <div
                key={currentArticle.src}
                className={styles.articlePortraitStage}
                style={{ animation: "fadeIn 0.25s ease-out" }}
              >
                <Image
                  src={currentArticle.src}
                  alt={currentArticle.title}
                  width="100%"
                  height="100%"
                  fit="contain"
                  skeleton={false}
                />
              </div>

              <Spacer height={14} />
              <Text size="caption" color="neutral_700" align="center">
                {currentArticle.caption}
              </Text>
              <Spacer height={8} />
              <div style={{ textAlign: "center" }}>
                <ClickableText
                  size="caption"
                  weight="semibold"
                  color="primary"
                  href={currentArticle.url}
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                >
                  Visit Dilla on GoodStats ↗
                </ClickableText>
              </div>
            </div>
          </div>

          <div
            className="reveal-right"
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <VerticalLayout gap={18} align={layoutAlign}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text size="overline" color="primary" letterSpacing="0.18em">
                  02 · DATA JOURNALISM
                </Text>
                <StatusBadge variant="success">
                  {goodstatsCase.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                align={textAlign}
              >
                {goodstatsCase.title}
              </Text>

              <Text
                size="body"
                color="neutral_700"
                align={textAlign}
                style={{ maxWidth: 440 }}
              >
                {goodstatsCase.summary}
              </Text>

              <Grid columns={3} gap={14} scrollDirection="none">
                <InfoItem
                  label="Published"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={80}
                      suffix=" Articles"
                      active={goodstatsVisible}
                    />
                  }
                />
                <InfoItem
                  label="Readers"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={70}
                      suffix="K+"
                      active={goodstatsVisible}
                    />
                  }
                />
                <InfoItem
                  label="Peak Views"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={14}
                      suffix="K"
                      active={goodstatsVisible}
                    />
                  }
                />
              </Grid>

              <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
                <Button
                  variant="primary"
                  color="primary"
                  onClick={() => onSelectCase(goodstatsCase)}
                  style={{ borderRadius: "999px", padding: "11px 24px" }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>View Case &amp; Full Images</span>
                    <Icon icon="arrowRight" size={15} color="white" />
                  </HorizontalLayout>
                </Button>

                <a
                  href={GOODSTATS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineLinkBtn}
                >
                  GoodStats Profile ↗
                </a>
              </HorizontalLayout>
            </VerticalLayout>
          </div>
        </div>

        {/* FEATURE 03 — COMPETITIONS */}
        <div
          ref={compRef}
          className={`reveal-block ${compVisible ? "is-visible" : ""}`}
          style={{ padding: isMobile ? "44px 0" : "72px 0" }}
        >
          <HorizontalLayout
            justify={isMobile ? "center" : "space-between"}
            align={isMobile ? "center" : "baseline"}
            wrap
            gap={10}
            mainAxisSize="max"
          >
            <div
              className="reveal-stagger"
              style={{ ["--reveal-delay" as string]: "60ms" }}
            >
              <Text
                size="h2"
                fontFamily="serif"
                weight="bold"
                color="primary"
                align={textAlign}
              >
                Competitions
              </Text>
            </div>
            <div
              className="reveal-stagger"
              style={{ ["--reveal-delay" as string]: "140ms" }}
            >
              <Text size="caption" color="neutral_600" align={textAlign}>
                2 Silver Medals · 1 Bronze Medal
              </Text>
            </div>
          </HorizontalLayout>

          <Spacer height={32} />

          <Grid columns={isMobile ? 1 : 3} gap={24} scrollDirection="none">
            {ASSETS.competitions.map((comp, idx) => {
              const matchedCase = CASE_STUDIES.find((c) => c.id === comp.id);
              const rotation = idx === 0 ? "-1.5deg" : idx === 1 ? "1deg" : "-1deg";
              return (
                <div
                  key={comp.id}
                  className="reveal-stagger"
                  style={{ ["--reveal-delay" as string]: `${180 + idx * 170}ms` }}
                >
                  <div
                    data-cursor="OPEN"
                    className={styles.polaroidCard}
                    style={{ transform: isMobile ? "none" : `rotate(${rotation})` }}
                    onClick={() => matchedCase && onSelectCase(matchedCase)}
                  >
                    <MedalBadge rank={comp.rank} />

                    <div
                      style={{
                        width: "100%",
                        aspectRatio: "4 / 4",
                        overflow: "hidden",
                        borderRadius: "2px",
                        backgroundColor: "#f2ebe0",
                      }}
                    >
                      <Image
                        src={comp.src}
                        alt={comp.title}
                        width="100%"
                        height="100%"
                        fit="cover"
                        objectPosition="center 22%"
                        skeleton={false}
                      />
                    </div>
                    <Spacer height={12} />
                    <Text
                      size="overline"
                      color="primary"
                      letterSpacing="0.14em"
                      align={textAlign}
                    >
                      {comp.medalLabel} · {comp.award}
                    </Text>
                    <Spacer height={4} />
                    <Text
                      size="h4"
                      fontFamily="serif"
                      weight="bold"
                      color="dark"
                      align={textAlign}
                    >
                      {comp.title}
                    </Text>
                    <Spacer height={4} />
                    <Text size="caption" color="neutral_600" align={textAlign}>
                      {comp.caption}
                    </Text>
                  </div>
                </div>
              );
            })}
          </Grid>
        </div>

        {/* FEATURE 04 — EDUCATION & RESEARCH CONTRIBUTION (S-2 Manajemen) */}
        <div
          ref={researchRef}
          className={`reveal-block ${researchVisible ? "is-visible" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.05fr",
            gap: isMobile ? 32 : 56,
            alignItems: "center",
            padding: isMobile ? "44px 0" : "72px 0",
            borderTop: "1px solid #cbb8b4",
            borderBottom: "1px solid #cbb8b4",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={18} align={layoutAlign}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text size="overline" color="primary" letterSpacing="0.18em">
                  04 · EDUCATION &amp; RESEARCH
                </Text>
                <StatusBadge variant="neutral_400">
                  S-2 Manajemen · Telkom Univ.
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                align={textAlign}
              >
                {researchCase.title}
              </Text>

              <Text
                size="body"
                color="neutral_700"
                align={textAlign}
                style={{ maxWidth: 440 }}
              >
                {researchCase.summary}
              </Text>

              <Grid columns={2} gap={18} scrollDirection="none">
                <InfoItem
                  label="Survey Sample"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={306}
                      prefix="N = "
                      active={researchVisible}
                    />
                  }
                />
                <InfoItem
                  label="Analytical Stack"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={4}
                      suffix=" Statistical Tools"
                      active={researchVisible}
                    />
                  }
                />
              </Grid>

              <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
                <Button
                  variant="primary"
                  color="primary"
                  onClick={() => onSelectCase(researchCase)}
                  style={{ borderRadius: "999px", padding: "11px 24px" }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>View Case &amp; Tables</span>
                    <Icon icon="arrowRight" size={15} color="white" />
                  </HorizontalLayout>
                </Button>
              </HorizontalLayout>
            </VerticalLayout>
          </div>

          <div
            className="reveal-right"
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <div
              className={styles.articleCard}
              data-cursor="FLIP"
              onClick={() =>
                setResearchIdx((prev) => (prev + 1) % ASSETS.research.length)
              }
            >
              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
                gap={8}
              >
                <Text size="overline" color="primary" letterSpacing="0.16em">
                  TABLE 0{researchIdx + 1} / 0{ASSETS.research.length}
                </Text>

                <button
                  type="button"
                  className={styles.flipPillBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setResearchIdx((prev) => (prev + 1) % ASSETS.research.length);
                  }}
                >
                  Click to Flip Table ↻
                </button>
              </HorizontalLayout>

              <Spacer height={14} />

              <div key={currentResearch.src} className={styles.researchStage}>
                <Image
                  src={currentResearch.src}
                  alt={currentResearch.tag}
                  width="100%"
                  height="100%"
                  fit="contain"
                  skeleton={false}
                />
              </div>

              <Spacer height={12} />
              <Text size="caption" color="neutral_700" align="center">
                {currentResearch.caption}
              </Text>
            </div>
          </div>
        </div>

        {/* FEATURE 05 — ORGANIZATION PROJECT (Build KPI System) */}
        <div
          ref={kpiRef}
          className={`reveal-block ${kpiVisible ? "is-visible" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.05fr 0.95fr",
            gap: isMobile ? 32 : 56,
            alignItems: "center",
            padding: isMobile ? "44px 0 0" : "72px 0 0",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <div
              className={styles.articleCard}
              data-cursor="OPEN"
              onClick={() => onSelectCase(kpiCase)}
            >
              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
                gap={8}
              >
                <Text size="overline" color="primary" letterSpacing="0.16em">
                  {ASSETS.kpi.tag}
                </Text>
                <Text size="caption" color="neutral_600">
                  Tap to inspect
                </Text>
              </HorizontalLayout>

              <Spacer height={14} />

              <div className={styles.kpiStage}>
                <Image
                  src={ASSETS.kpi.src}
                  alt={kpiCase.title}
                  width="100%"
                  height="100%"
                  fit="contain"
                  skeleton={false}
                />
              </div>

              <Spacer height={12} />
              <Text size="caption" color="neutral_700" align="center">
                {ASSETS.kpi.caption}
              </Text>
            </div>
          </div>

          <div
            className="reveal-right"
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <VerticalLayout gap={18} align={layoutAlign}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text size="overline" color="primary" letterSpacing="0.18em">
                  05 · ORGANIZATION
                </Text>
                <StatusBadge variant="neutral_400">
                  {kpiCase.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                align={textAlign}
              >
                {kpiCase.title}
              </Text>

              <Text
                size="body"
                color="neutral_700"
                align={textAlign}
                style={{ maxWidth: 440 }}
              >
                {kpiCase.summary}
              </Text>

              <Grid columns={3} gap={14} scrollDirection="none">
                <InfoItem
                  label="Staff Managed"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={40}
                      suffix=" Staff"
                      active={kpiVisible}
                    />
                  }
                />
                <InfoItem
                  label="Evaluation"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={3}
                      prefix="Every "
                      suffix=" Mo"
                      active={kpiVisible}
                    />
                  }
                />
                <InfoItem
                  label="Divisions"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={6}
                      suffix=" Units"
                      active={kpiVisible}
                    />
                  }
                />
              </Grid>

              <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
                <Button
                  variant="primary"
                  color="primary"
                  onClick={() => onSelectCase(kpiCase)}
                  style={{ borderRadius: "999px", padding: "11px 24px" }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>View Case &amp; Dashboard</span>
                    <Icon icon="arrowRight" size={15} color="white" />
                  </HorizontalLayout>
                </Button>
              </HorizontalLayout>
            </VerticalLayout>
          </div>
        </div>
      </div>
    </section>
  );
}
