import { useEffect } from "react";
import type { CaseStudy } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { Button } from "../../atoms/controls/Button/Button";
import { Container } from "../../atoms/display/Container/Container";
import { Divider } from "../../atoms/display/Divider/Divider";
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

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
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
          borderRadius: 20,
          backgroundColor: "var(--cream)",
          border: "1px solid var(--neutral-300)",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.45)",
        }}
      >
        {/* Maroon Editorial Modal Header */}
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
              onClick={onClose}
              style={{
                backgroundColor: "rgba(250, 246, 240, 0.12)",
                border: "1px solid rgba(250, 246, 240, 0.24)",
                flexShrink: 0,
              }}
            />
          </HorizontalLayout>
        </div>

        {/* Modal Body */}
        <div style={{ padding: isMobile ? "22px 20px" : "30px 34px" }}>
          <VerticalLayout gap={24} fullWidth>
            {/* KPI Metrics Grid */}
            <Container
              backgroundColor="cream_alt"
              borderColor="neutral_300"
              borderRadius={14}
              padding="lg"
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
                OUTCOME &amp; KPI IMPACT — {item.impactHeadline}
              </Text>
              <Grid
                columns={isMobile ? 2 : 4}
                gap={14}
                scrollDirection="none"
              >
                {item.metrics.map((metric) => (
                  <InfoItem
                    key={metric.label}
                    label={metric.label}
                    value={metric.value}
                  />
                ))}
              </Grid>
            </Container>

            {/* Challenge & Process */}
            <Grid columns={isMobile ? 1 : 2} gap={22} scrollDirection="none">
              <VerticalLayout gap={8}>
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.16em"
                  style={{ textTransform: "uppercase" }}
                >
                  THE BRIEF &amp; CHALLENGE
                </Text>
                <Text size="body" color="neutral_700">
                  {item.challenge}
                </Text>
              </VerticalLayout>

              <VerticalLayout gap={8}>
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.16em"
                  style={{ textTransform: "uppercase" }}
                >
                  RESEARCH &amp; EXECUTION PROCESS
                </Text>
                <VerticalLayout gap={8}>
                  {item.process.map((step, index) => (
                    <HorizontalLayout key={step} gap={10} align="flex-start">
                      <Text
                        size="caption"
                        weight="bold"
                        color="primary"
                        style={{ minWidth: 20 }}
                      >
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

            {/* Copy / Output Highlights */}
            <VerticalLayout gap={12} fullWidth>
              <Text
                size="overline"
                color="primary"
                letterSpacing="0.18em"
                style={{ textTransform: "uppercase" }}
              >
                SELECTED COPY &amp; OUTPUT HIGHLIGHTS
              </Text>

              {item.copySnippets.map((snippet) => (
                <Container
                  key={snippet.label}
                  backgroundColor="white"
                  borderColor="neutral_300"
                  borderRadius={12}
                  padding="lg"
                  flexDirection="column"
                  boxShadow="none"
                  style={{
                    gap: 6,
                    borderLeft: "4px solid var(--primary)",
                  }}
                >
                  <Text size="caption" weight="semibold" color="primary">
                    {snippet.label}
                  </Text>
                  <Text
                    size="subtitle"
                    fontFamily="serif"
                    italic
                    color="dark"
                    style={{ lineHeight: "1.45" }}
                  >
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

            <HorizontalLayout
              justify="space-between"
              align="center"
              wrap
              gap={12}
              mainAxisSize="max"
            >
              <HorizontalLayout gap={6} wrap>
                {item.tags.map((tag) => (
                  <Chip key={tag} label={tag} variant="default" />
                ))}
              </HorizontalLayout>

              <Button
                variant="primary"
                color="primary"
                onClick={() => {
                  onClose();
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                style={{ borderRadius: "999px", padding: "12px 24px" }}
              >
                Discuss Similar Project
              </Button>
            </HorizontalLayout>
          </VerticalLayout>
        </div>
      </div>
    </div>
  );
}
