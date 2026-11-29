import { useEffect, useState } from "react";
import type { CaseStudy } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { Button } from "../../atoms/controls/Button/Button";
import { Container } from "../../atoms/display/Container/Container";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Chip } from "../../molecules/Chip/Chip";
import { IconButton } from "../../molecules/IconButton/IconButton";
import { InfoItem } from "../../molecules/InfoItem/InfoItem";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";

interface CaseStudyModalProps {
  item: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ item, onClose }: CaseStudyModalProps) {
  const { isMobile } = useBreakpoint();
  const [fullSizeImg, setFullSizeImg] = useState<{
    src: string;
    caption: string;
    igUrl?: string;
  } | null>(null);
  const [activeEmbedCode, setActiveEmbedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (fullSizeImg) {
          setFullSizeImg(null);
        } else if (activeEmbedCode) {
          setActiveEmbedCode(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, fullSizeImg, activeEmbedCode, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={() => {
        setFullSizeImg(null);
        setActiveEmbedCode(null);
        onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        backgroundColor: "rgba(24, 3, 7, 0.78)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "14px" : "28px",
        animation: "fadeIn 0.2s ease-out",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 860,
          maxHeight: "90svh",
          overflowY: "auto",
          borderRadius: 14,
          backgroundColor: "var(--cream)",
          border: "1px solid var(--neutral-300)",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #4a000d 0%, #2b0007 100%)",
            padding: isMobile ? "22px 20px" : "28px 34px",
            color: "var(--cream)",
          }}
        >
          <HorizontalLayout
            justify="space-between"
            align="flex-start"
            gap={16}
            mainAxisSize="max"
          >
            <VerticalLayout gap={8}>
              <HorizontalLayout gap={10} align="center" wrap>
                <Text
                  size="overline"
                  color="gold"
                  letterSpacing="0.2em"
                  style={{ textTransform: "uppercase" }}
                >
                  {item.issueNumber} · {item.categoryLabel}
                </Text>
                <StatusBadge variant={item.badgeVariant}>
                  {item.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text size="h2" fontFamily="serif" weight="bold" color="cream">
                {item.title}
              </Text>

              <Text size="label" color="neutral_300">
                {item.clientOrContext} · {item.timeframe}
              </Text>
            </VerticalLayout>

            <IconButton
              icon="close"
              color="cream"
              size={18}
              padding="sm"
              aria-label="Close case study"
              onClick={() => {
                setFullSizeImg(null);
                setActiveEmbedCode(null);
                onClose();
              }}
              style={{
                backgroundColor: "rgba(250, 246, 240, 0.12)",
                border: "1px solid rgba(250, 246, 240, 0.24)",
                flexShrink: 0,
              }}
            />
          </HorizontalLayout>
        </div>

        <div style={{ padding: isMobile ? "22px 20px" : "30px 34px" }}>
          <VerticalLayout gap={24} fullWidth>
            {/* Visual Gallery with Natural Aspect Fit + Full Size Button */}
            {item.images && item.images.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    item.images.length === 1
                      ? "1fr"
                      : isMobile
                        ? "1fr"
                        : "repeat(2, 1fr)",
                  gap: 16,
                }}
              >
                {item.images.map((img) => {
                  const isPlaying =
                    img.reelCode && activeEmbedCode === img.reelCode;
                  return (
                    <div
                      key={img.src}
                      style={{
                        borderRadius: 10,
                        overflow: "hidden",
                        border: "1px solid #cbb8b4",
                        backgroundColor: "#f2ebe0",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        style={{
                          position: "relative",
                          width: "100%",
                          height: isPlaying
                            ? 420
                            : item.images!.length === 1
                              ? 320
                              : 270,
                          backgroundColor: isPlaying ? "#140507" : "#f2ebe0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: isPlaying ? 0 : 8,
                        }}
                      >
                        {isPlaying && img.reelCode ? (
                          <iframe
                            title={img.caption}
                            src={`https://www.instagram.com/reel/${img.reelCode}/embed/`}
                            style={{
                              width: "100%",
                              height: "100%",
                              border: "none",
                            }}
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <Image
                            src={img.src}
                            alt={img.caption}
                            width="100%"
                            height="100%"
                            fit="contain"
                            skeleton={false}
                          />
                        )}
                      </div>

                      <div
                        style={{
                          padding: "10px 12px",
                          borderTop: "1px solid #e4d9cf",
                          backgroundColor: "#fcf9f5",
                        }}
                      >
                        <HorizontalLayout
                          justify="space-between"
                          align="center"
                          gap={8}
                          wrap
                          mainAxisSize="max"
                        >
                          <Text
                            size="caption"
                            color="neutral_700"
                            style={{ flex: "1 1 160px" }}
                          >
                            {img.caption}
                          </Text>

                          <HorizontalLayout gap={6} align="center">
                            {img.reelCode && (
                              <Button
                                type="button"
                                variant="primary"
                                color="primary"
                                onClick={() =>
                                  setActiveEmbedCode(
                                    isPlaying ? null : img.reelCode!
                                  )
                                }
                                style={{
                                  padding: "6px 12px",
                                  borderRadius: "999px",
                                  fontSize: "12px",
                                }}
                              >
                                {isPlaying ? "Close Video" : "▶ Play Reel"}
                              </Button>
                            )}

                            <Button
                              type="button"
                              variant="outline"
                              color="primary"
                              onClick={() => setFullSizeImg(img)}
                              style={{
                                padding: "6px 12px",
                                borderRadius: "999px",
                                fontSize: "12px",
                              }}
                            >
                              Full Size ⤢
                            </Button>

                            {img.igUrl && (
                              <a
                                href={img.igUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  fontSize: "12px",
                                  fontWeight: 600,
                                  color: "#4a000d",
                                  textDecoration: "none",
                                  padding: "4px 6px",
                                }}
                              >
                                IG ↗
                              </a>
                            )}
                          </HorizontalLayout>
                        </HorizontalLayout>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <Container
              backgroundColor="cream_alt"
              borderColor="neutral_300"
              borderRadius={10}
              padding="lg"
              flexDirection="column"
              boxShadow="none"
              style={{ gap: 12 }}
            >
              <Text size="overline" color="primary" letterSpacing="0.16em">
                {item.impactHeadline}
              </Text>
              <Grid columns={isMobile ? 2 : 4} gap={14} scrollDirection="none">
                {item.metrics.map((metric) => (
                  <InfoItem
                    key={metric.label}
                    label={metric.label}
                    value={metric.value}
                  />
                ))}
              </Grid>
            </Container>

            <Grid columns={isMobile ? 1 : 2} gap={22} scrollDirection="none">
              <VerticalLayout gap={6}>
                <Text size="overline" color="primary" letterSpacing="0.16em">
                  CONTEXT
                </Text>
                <Text size="body" color="neutral_700">
                  {item.challenge}
                </Text>
              </VerticalLayout>

              <VerticalLayout gap={6}>
                <Text size="overline" color="primary" letterSpacing="0.16em">
                  WHAT I DID
                </Text>
                <VerticalLayout gap={6}>
                  {item.process.map((step, index) => (
                    <HorizontalLayout key={step} gap={8} align="flex-start">
                      <Text size="caption" weight="bold" color="primary">
                        0{index + 1}.
                      </Text>
                      <Text size="small" color="neutral_700">
                        {step}
                      </Text>
                    </HorizontalLayout>
                  ))}
                </VerticalLayout>
              </VerticalLayout>
            </Grid>

            <Divider color="neutral_300" />

            <VerticalLayout gap={10} fullWidth>
              <Text size="overline" color="primary" letterSpacing="0.16em">
                COPY &amp; NOTES
              </Text>
              {item.copySnippets.map((snippet) => (
                <Container
                  key={snippet.label}
                  backgroundColor="white"
                  borderColor="neutral_300"
                  borderRadius={8}
                  padding="lg"
                  flexDirection="column"
                  boxShadow="none"
                  style={{
                    gap: 4,
                    borderLeft: "3px solid var(--primary)",
                  }}
                >
                  <Text size="caption" weight="semibold" color="primary">
                    {snippet.label}
                  </Text>
                  <Text size="subtitle" fontFamily="serif" italic color="dark">
                    “{snippet.text}”
                  </Text>
                  {snippet.note && (
                    <Text size="caption" color="neutral_600">
                      {snippet.note}
                    </Text>
                  )}
                </Container>
              ))}
            </VerticalLayout>

            <HorizontalLayout justify="space-between" align="center" wrap gap={12} mainAxisSize="max">
              <HorizontalLayout gap={6} wrap>
                {item.tags.map((tag) => (
                  <Chip key={tag} label={tag} variant="default" />
                ))}
              </HorizontalLayout>

              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 20px",
                    borderRadius: "999px",
                    backgroundColor: "#4a000d",
                    color: "#faf6f0",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {item.externalLabel ?? "Visit Link ↗"}
                </a>
              )}
            </HorizontalLayout>
          </VerticalLayout>
        </div>
      </div>

      {/* FULL SIZE IMAGE LIGHTBOX */}
      {fullSizeImg && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setFullSizeImg(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1100,
            backgroundColor: "rgba(15, 0, 3, 0.92)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            gap: 14,
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "94vw",
              maxHeight: "82svh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={fullSizeImg.src}
              alt={fullSizeImg.caption}
              style={{
                maxWidth: "100%",
                maxHeight: "82svh",
                objectFit: "contain",
                borderRadius: 8,
                boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6)",
              }}
            />
          </div>

          <HorizontalLayout gap={16} align="center" wrap justify="center">
            <Text size="small" color="cream">
              {fullSizeImg.caption}
            </Text>
            <Button
              type="button"
              variant="primary"
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                setFullSizeImg(null);
              }}
              style={{
                border: "1px solid #c99b56",
                borderRadius: "999px",
                padding: "9px 20px",
              }}
            >
              Close Full Size ✕
            </Button>
          </HorizontalLayout>
        </div>
      )}
    </div>
  );
}
