import { useState } from "react";
import { CONTACT_INFO, PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Button } from "../../atoms/controls/Button/Button";
import { TextArea } from "../../atoms/controls/TextArea/TextArea";
import { Container } from "../../atoms/display/Container/Container";
import { Divider } from "../../atoms/display/Divider/Divider";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { TextField } from "../../molecules/Textfield/TextField";
import styles from "./FooterSection.module.css";

export function FooterSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [projectTopic, setProjectTopic] = useState("");
  const [message, setMessage] = useState("");
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleComposeBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Ashfiya Portfolio] Collaboration: ${projectTopic || "Copywriting Inquiry"}`
    );
    const body = encodeURIComponent(
      `Hi Dilla (Ashfiya),\n\nName: ${senderName || "-"}\nTopic: ${projectTopic || "-"}\n\n${message || "I'd love to discuss a copywriting / content collaboration."}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    const formatted = `Hi Ashfiya! (${senderName || "Client"})\nProject: ${projectTopic || "Copywriting Collaboration"}\nNotes: ${message || "Let's collaborate!"}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2600);
    } catch {
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2600);
    }
  };

  return (
    <footer
      id="contact"
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #4a000d 0%, #260006 100%)",
        color: "var(--cream)",
        padding: isMobile ? "68px 18px 32px" : "100px 32px 42px",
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
            05 / BACK COVER · SEALED BRIEF ENVELOPE
          </Text>
          <Text size="caption" fontFamily="serif" italic color="neutral_300">
            Open for Copywriting, Brand Storytelling &amp; Research Content
          </Text>
        </HorizontalLayout>

        <Spacer height={14} />
        <div className={`reveal-rule ${isVisible ? "is-visible" : ""}`}>
          <Divider color="gold" thickness={1} />
        </div>
        <Spacer height={isMobile ? 28 : 44} />

        <Grid columns={isMobile ? 1 : 2} gap={isMobile ? 32 : 48} scrollDirection="none">
          {/* Left Column */}
          <VerticalLayout gap={22} justify="space-between">
            <VerticalLayout gap={16}>
              <Text
                size="display"
                fontFamily="serif"
                weight="bold"
                color="cream"
                style={{ lineHeight: "1.04" }}
              >
                Let&apos;s turn complex insights into{" "}
                <span style={{ fontStyle: "italic", color: "#e6c38d" }}>
                  words that fly.
                </span>
              </Text>

              <Text size="body" color="neutral_300" style={{ maxWidth: 480 }}>
                Need a Copywriter who can interrogate market data and still
                deliver punchy, human storytelling? Break the seal and send your
                brief.
              </Text>

              <Text size="h2" fontFamily="script" color="gold">
                {PROFILE.motto}
              </Text>
            </VerticalLayout>

            <Container
              backgroundColor="primary_dark"
              borderColor="transparent"
              borderRadius={8}
              padding="lg"
              flexDirection="column"
              boxShadow="none"
              style={{
                gap: 8,
                border: "1px solid rgba(250, 246, 240, 0.16)",
              }}
            >
              <Text
                size="overline"
                color="gold"
                letterSpacing="0.18em"
                style={{ textTransform: "uppercase" }}
              >
                COLOPHON &amp; CREDENTIALS
              </Text>
              <Text size="small" color="cream">
                <strong>Writer:</strong> {PROFILE.fullName}
              </Text>
              <Text size="small" color="neutral_300">
                <strong>Academic:</strong> {PROFILE.degree}
              </Text>
              <Text size="small" color="neutral_300">
                <strong>Credits:</strong> {CONTACT_INFO.goodstatsLabel} ·{" "}
                {CONTACT_INFO.instagramLabel}
              </Text>
            </Container>
          </VerticalLayout>

          {/* Right Column: Interactive Unfolding Envelope */}
          <div className={styles.envelopeWrap}>
            {!envelopeOpen ? (
              <div
                className={styles.sealedCard}
                data-cursor="OPEN"
                onClick={() => setEnvelopeOpen(true)}
              >
                <div className={styles.envelopeFlap} />
                <Spacer height={24} />
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.22em"
                  align="center"
                  style={{ textTransform: "uppercase" }}
                >
                  A LETTER FOR YOUR NEXT CAMPAIGN
                </Text>
                <div className={styles.waxSeal}>A</div>
                <Text
                  size="h2"
                  fontFamily="serif"
                  weight="bold"
                  color="primary"
                  align="center"
                >
                  Say Hi &amp; Send a Brief
                </Text>
                <Spacer height={8} />
                <Text size="small" color="neutral_600" align="center">
                  Tap the wax seal to unfold the collaboration letter.
                </Text>
                <Spacer height={18} />
                <Button
                  type="button"
                  variant="primary"
                  color="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEnvelopeOpen(true);
                  }}
                  style={{
                    borderRadius: "999px",
                    padding: "11px 26px",
                    margin: "0 auto",
                  }}
                >
                  Break the Seal →
                </Button>
              </div>
            ) : (
              <div className={styles.unfoldedLetter}>
                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  mainAxisSize="max"
                >
                  <VerticalLayout gap={2}>
                    <Text
                      size="overline"
                      color="primary"
                      letterSpacing="0.18em"
                      style={{ textTransform: "uppercase" }}
                    >
                      COLLABORATION LETTER
                    </Text>
                    <Text size="h3" fontFamily="serif" weight="bold" color="primary">
                      Dear Ashfiya,
                    </Text>
                  </VerticalLayout>
                  <Button
                    type="button"
                    variant="outline"
                    color="primary"
                    onClick={() => setEnvelopeOpen(false)}
                    style={{
                      borderRadius: "999px",
                      padding: "6px 14px",
                    }}
                  >
                    Fold ↺
                  </Button>
                </HorizontalLayout>

                <Spacer height={14} />

                <form onSubmit={handleComposeBrief}>
                  <VerticalLayout gap={12} fullWidth>
                    <TextField
                      label="From (Name or Brand)"
                      placeholder="e.g. Raka — Creative Lead"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      backgroundColor="white"
                    />

                    <TextField
                      label="Project / Campaign"
                      placeholder="e.g. F&B Social Copy, Editorial Essay, Brand Story"
                      value={projectTopic}
                      onChange={(e) => setProjectTopic(e.target.value)}
                      backgroundColor="white"
                    />

                    <VerticalLayout gap={4} fullWidth>
                      <Text size="label" weight="semibold" color="dark">
                        Notes &amp; Target KPI
                      </Text>
                      <TextArea
                        rows={4}
                        placeholder="Share your brief, tone, or timeline..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        backgroundColor="white"
                        fullWidth
                      />
                    </VerticalLayout>

                    <HorizontalLayout gap={10} wrap align="center">
                      <Button
                        type="submit"
                        variant="primary"
                        color="primary"
                        style={{ borderRadius: "999px", padding: "11px 22px" }}
                      >
                        <HorizontalLayout gap={8} align="center">
                          <Icon icon="message" size={16} color="white" />
                          <span>Open Email Draft</span>
                        </HorizontalLayout>
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        color="primary"
                        onClick={handleCopyBrief}
                        style={{ borderRadius: "999px", padding: "11px 18px" }}
                      >
                        {copiedNotice ? "Copied!" : "Copy Brief"}
                      </Button>
                    </HorizontalLayout>
                  </VerticalLayout>
                </form>
              </div>
            )}
          </div>
        </Grid>

        <Spacer height={44} />
        <Divider color="neutral_700" thickness={1} />
        <Spacer height={18} />

        <HorizontalLayout
          justify="space-between"
          align="center"
          wrap
          gap={12}
          mainAxisSize="max"
        >
          <Text size="caption" color="neutral_400">
            © 2026 {PROFILE.fullName} · {PROFILE.brandTitle}
          </Text>
          <Text size="caption" fontFamily="serif" italic color="gold">
            “{PROFILE.motto}”
          </Text>
        </HorizontalLayout>
      </div>
    </footer>
  );
}
