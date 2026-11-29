export type WorkCategory =
  | "all"
  | "social"
  | "editorial"
  | "research"
  | "competitions";

export interface WorkMetric {
  label: string;
  value: string;
}

export interface CopySnippet {
  label: string;
  text: string;
  note?: string;
}

export interface CaseStudy {
  id: string;
  issueNumber: string;
  category: Exclude<WorkCategory, "all">;
  categoryLabel: string;
  title: string;
  clientOrContext: string;
  timeframe: string;
  badgeText: string;
  badgeVariant: "success" | "warning" | "neutral_400";
  summary: string;
  challenge: string;
  process: string[];
  impactHeadline: string;
  metrics: WorkMetric[];
  copySnippets: CopySnippet[];
  tags: string[];
  accentType: "hooapyn" | "goodstats" | "research" | "disakerja" | "kpi" | "awards";
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  badge: string;
  badgeVariant: "success" | "warning" | "neutral_400";
  highlights: string[];
}

export const PROFILE = {
  brandTitle: "Ashfiya's Portfolio",
  roleLabel: "Copywriter",
  fullName: "Dilla Agustin Nurul Ashfiya",
  degree: "Master of Management (S-2) · Telkom University",
  location: "Bandung, Indonesia",
  motto: "Terbang, bebas dan lepas.",
  mottoEnglish: "Unbounded curiosity, grounded by insight.",
  bioQuote:
    "A curious, research-driven problem solver who enjoys exploring complex information, uncovering insights, and translating them into meaningful stories, strategies, and solutions.",
  editorialLead:
    "Most copywriters start with adjectives. I start with questions, datasets, and human friction—then craft words that make people stop, feel, and act.",
};

export const HERO_LEDGER = [
  { label: "GoodStats Reach", value: "70K+ Readers" },
  { label: "Published Articles", value: "80 Pieces" },
  { label: "F&B Social Surge", value: "23.3K / 2 Weeks" },
  { label: "National Awards", value: "3x Podiums" },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Read & Interrogate",
    description:
      "Immerse in industry reports, BPS/USDA datasets, customer reviews, and qualitative interviews until the core tension surfaces.",
    tools: ["Desk Research", "Interviews", "Literature Mapping"],
  },
  {
    step: "02",
    title: "Quantify & Uncover",
    description:
      "Separate noise from signal using statistical rigor—finding the single human insight or market gap worth building a narrative around.",
    tools: ["Excel", "SPSS", "SmartPLS", "EViews"],
  },
  {
    step: "03",
    title: "Shape Angle & Voice",
    description:
      "Decide whether the audience needs crisp data journalism, warm F&B humor, empathetic UX copy, or an executive pitch.",
    tools: ["Positioning", "Hooks", "Brand Tone"],
  },
  {
    step: "04",
    title: "Ship & Measure KPI",
    description:
      "Every piece is written for an outcome—readership, saves & shares, pitch persuasion, or team clarity—then refined from real numbers.",
    tools: ["Engagement Analytics", "Readership", "KPI Systems"],
  },
];

export const WORK_CATEGORIES: { key: WorkCategory; label: string }[] = [
  { key: "all", label: "All Works" },
  { key: "social", label: "F&B Social Copy" },
  { key: "editorial", label: "Data Journalism" },
  { key: "research", label: "Research & Systems" },
  { key: "competitions", label: "Competitions" },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "hooapyn-fb",
    issueNumber: "CASE 01",
    category: "social",
    categoryLabel: "F&B Social Media & Brand Copy",
    title: "Turning a Campus Delivery Toast Brand into a Scroll-Stopping Story",
    clientOrContext: "HOOAPYN! Kawantawa (@hooapyn) · Bojongsoang, Bandung",
    timeframe: "Oct – Nov Campaign",
    badgeText: "23.3K Engagements",
    badgeVariant: "success",
    summary:
      "Managed end-to-end social copywriting, hooks, and content editing for a sweet & savory F&B MSME near Telkom University—shifting from product-only posts to relatable campus storytelling.",
    challenge:
      "With a small follower base (166 followers) and delivery-only operations, generic food photos weren't enough to earn organic discovery among Bandung students.",
    process: [
      "Audited campus F&B humor and snacking moments around Telkom University.",
      "Paired bite-sized, punchy video hooks with warm conversational captions and clear WhatsApp delivery CTAs.",
      "Balanced brand introduction carousels ('Get to Know Hooapyn!') with relatable Reels storytelling.",
    ],
    impactHeadline: "23.3K engagements in just 2 weeks (30 Oct – 9 Nov)",
    metrics: [
      { label: "2-Week Engagements", value: "23.3K" },
      { label: "30-Day Views", value: "23.2K" },
      { label: "Content Produced", value: "> 10 Pieces" },
      { label: "Top Reels Range", value: "1.7K – 2K+" },
    ],
    copySnippets: [
      {
        label: "Reel Hook — Emotional / Relatable",
        text: "My therapist said: 'You should chase what you love.'",
        note: "1.7K+ organic views pairing self-care humor with warm toast reveal",
      },
      {
        label: "Brand Carousel Lead",
        text: "Get to Know Hooapyn! — Sweet & Savory treats delivered straight around Gg. PGA Bojongsoang.",
        note: "Structured 4-slide intro clarifying menu & delivery-only convenience",
      },
      {
        label: "Bio & Conversion Copy",
        text: "SWEET & SAVORY · Gg PGA Bojongsoang (Dekat Telkom University) · Delivery only! → Direct WhatsApp order",
        note: "Zero-friction micro-copy turning profile visits into orders",
      },
    ],
    tags: ["Social Copywriting", "Reels Scripting", "F&B Brand Voice", "Content Editing"],
    accentType: "hooapyn",
  },
  {
    id: "goodstats-editorial",
    issueNumber: "CASE 02",
    category: "editorial",
    categoryLabel: "Data Journalism & Editorial Copy",
    title: "Making National Statistics Read Like Morning Coffee Conversations",
    clientOrContext: "GoodStats Indonesia · Data Journalist",
    timeframe: "Oct 2024 – 2025",
    badgeText: "Top 3 Best Intern",
    badgeVariant: "success",
    summary:
      "Wrote 80 data-driven articles spanning labor economics, F&B market leaders, Gen Z career dilemmas, digital behavior, and social issues—translating dense BPS and USDA datasets into accessible narratives.",
    challenge:
      "Public statistical releases are accurate yet intimidating. The editorial KPI required high accuracy without sacrificing curiosity, click-worthiness, and reading completion.",
    process: [
      "Mined primary reports (BPS wage releases, USDA F&B producer filings, national social trend data).",
      "Crafted curiosity-gap headlines + grounded deck leads that answer 'why does this matter to my wallet or life today?'.",
      "Maintained fast editorial turnaround while hitting strict fact-checking standards.",
    ],
    impactHeadline: "80 published articles · 70K+ total readers · 14K peak views",
    metrics: [
      { label: "Published Articles", value: "80" },
      { label: "Total Readers", value: "70K+" },
      { label: "Peak Single-Article Views", value: "14K" },
      { label: "Recognition", value: "Top 3 Intern" },
    ],
    copySnippets: [
      {
        label: "Nasional · 9 Mei 2025",
        text: "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi? — 'Apa kabar dompet para buruh Indonesia di tahun 2025?'",
        note: "Translated BPS Rp3.09M average wage report into an empathetic human hook",
      },
      {
        label: "Ekonomi & Bisnis · 15 Mei 2025",
        text: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
        note: "Synthesized USDA data on 8,593 Indonesian F&B producers into market-leader insights",
      },
      {
        label: "Sosial · 29 Apr & 10 Jul 2025",
        text: "Dilema Pendidikan dan Aspirasi Karier Gen Z Indonesia 2024 / Kasus Intoleransi di Indonesia: Jumlah, Penyebab, Pelaku dan Contohnya",
        note: "Balanced sensitive social reporting with clear, structured data storytelling",
      },
    ],
    tags: ["Editorial Writing", "Data Storytelling", "SEO Headlines", "BPS & Market Data"],
    accentType: "goodstats",
  },
  {
    id: "disakerja-fortex",
    issueNumber: "CASE 03",
    category: "competitions",
    categoryLabel: "UI/UX Research & Solution Narrative",
    title: "DisaKerja: Inclusive Employment Backed by Community Interviews",
    clientOrContext: "FORTEX 5.0 UI/UX Competition · National",
    timeframe: "2025",
    badgeText: "2nd Place Winner",
    badgeVariant: "warning",
    summary:
      "Earned 2nd Place (Juara II) by combining disability unemployment statistics, direct interviews with disability communities, and clear solution prototyping into an empathetic product narrative.",
    challenge:
      "Digital job platforms routinely overlook accessibility and social barriers faced by workers with disabilities, leading to mismatched expectations on both sides.",
    process: [
      "Analyzed disability employment statistics and structural hiring barriers.",
      "Conducted primary stakeholder interviews directly with disability communities.",
      "Translated user pain points into product copy, onboarding flows, and prototype architecture.",
    ],
    impactHeadline: "Juara II UI/UX Competition — FORTEX 5.0 (Rp 1.150.000 Prize)",
    metrics: [
      { label: "Placement", value: "2nd Place" },
      { label: "Research Method", value: "Interviews + Data" },
      { label: "Deliverable", value: "DisaKerja App" },
      { label: "Year", value: "2025" },
    ],
    copySnippets: [
      {
        label: "Research Insight",
        text: "Bridging disability unemployment data with lived stories from stakeholder interviews—turning empathy into clear feature prioritization.",
        note: "Contributed to research framing, UX copy clarity, and app prototyping",
      },
    ],
    tags: ["UX Research", "Stakeholder Interviews", "Inclusive Copy", "App Prototyping"],
    accentType: "disakerja",
  },
  {
    id: "lecture-quant-research",
    issueNumber: "CASE 04",
    category: "research",
    categoryLabel: "Academic & Business Analysis",
    title: "Cross-Generational Trust & Technology Adoption Quantitative Study",
    clientOrContext: "S-2 Manajemen Lecture Research · Telkom University",
    timeframe: "2024 – 2026",
    badgeText: "N = 306 Respondents",
    badgeVariant: "neutral_400",
    summary:
      "Executed full-cycle quantitative business research—from survey collection (306 respondents across Millennials & Gen Z, Baby Boomer vs. Gen X path comparisons) to statistical modeling and paper writing.",
    challenge:
      "Understanding why different generational cohorts adopt or hesitate toward digital systems requires rigorous structural equation testing rather than surface assumptions.",
    process: [
      "Designed and collected demographic & behavioral survey data across 306 business and non-business professionals.",
      "Tested bootstrapping path coefficients (CR, PR, PEOU, PU, TR, IU) comparing Baby Boomer and Gen X cohorts.",
      "Co-authored structured academic analysis connecting statistical significance (t-values & p-values) to strategic takeaways.",
    ],
    impactHeadline: "End-to-end statistical synthesis across 4 analytical tools",
    metrics: [
      { label: "Sample Size", value: "306 Resp." },
      { label: "Cohort Split", value: "72% Millennial / 28% Z" },
      { label: "Statistical Stack", value: "4 Tools" },
      { label: "Focus", value: "Trust & Adoption" },
    ],
    copySnippets: [
      {
        label: "Analytical Finding Highlight",
        text: "Bootstrapping path coefficients revealed distinct trust-to-usefulness dynamics between Baby Boomer (p = 0.000 on TR → PU) and Gen X (p = 0.000 on PEOU → PU) segments.",
        note: "Tools: Excel, SPSS, SmartPLS & EViews",
      },
    ],
    tags: ["SmartPLS", "SPSS", "EViews", "Excel", "Academic Writing"],
    accentType: "research",
  },
  {
    id: "ima-kpi-system",
    issueNumber: "CASE 05",
    category: "research",
    categoryLabel: "Management & KPI Architecture",
    title: "Quarterly KPI Dashboard System for 40 Student Organization Staff",
    clientOrContext: "IMA Sc Telkom University · Organization Project",
    timeframe: "2025",
    badgeText: "40 Staff Managed",
    badgeVariant: "neutral_400",
    summary:
      "Built an actionable quarterly KPI monitoring dashboard tracking 40 staff members across 6 divisions (Inti, HCM, ENE, ER, MCR, Database) every 3 months.",
    challenge:
      "Without transparent evaluation rubrics, student organizations struggle with uneven workload visibility and subjective feedback across divisions.",
    process: [
      "Defined clear scoring pillars: Presensi (Attendance), Tugas (Deliverables), and Peer Review.",
      "Built visual division & individual scorecards enabling fair quarterly (triwulan) reviews.",
      "Standardized KPI language so every staff member understood what excellence looked like.",
    ],
    impactHeadline: "40 staff members · 6 divisions · Evaluated every 3 months",
    metrics: [
      { label: "Staff Covered", value: "40 Members" },
      { label: "Review Cadence", value: "Every 3 Months" },
      { label: "Divisions", value: "6 Units" },
      { label: "Pillars", value: "3 Core Metrics" },
    ],
    copySnippets: [
      {
        label: "System Design Principle",
        text: "Clarity drives accountability: translating organizational goals into scannable quarterly scorecards for HCM, ENE, ER, MCR, and Database teams.",
        note: "Used directly for Q1–Q4 performance check-ins",
      },
    ],
    tags: ["KPI Design", "People Analytics", "Management Strategy", "Dashboarding"],
    accentType: "kpi",
  },
  {
    id: "essay-and-pitching",
    issueNumber: "CASE 06",
    category: "competitions",
    categoryLabel: "Essay & Business Pitching",
    title: "Blockchain Essay Narrative & 'Our Priority' Business Pitch",
    clientOrContext: "Nusantara Creative Competition (2026) & Pitching Comp (2023)",
    timeframe: "2023 & 2026",
    badgeText: "2 National Podiums",
    badgeVariant: "warning",
    summary:
      "Two distinct persuasive formats: a 3rd-place conceptual essay demystifying Blockchain architecture with process flowcharts, and a 2nd-place business pitch deck & app demo for 'Our Priority'.",
    challenge:
      "Both competitions demanded taking technical or early-stage concepts and pitching them persuasively to critical juries under tight constraints.",
    process: [
      "Blockchain Essay (NCC 2026): Paired deep literature research with custom process flowcharts and crisp narrative flow.",
      "Our Priority (2023): Framed the core user problem, co-built the app prototype, and delivered a live business pitch demo.",
    ],
    impactHeadline: "Bronze Medal (Essay 2026) & Silver Medal (Business Pitch 2023)",
    metrics: [
      { label: "NCC Essay (2026)", value: "3rd Place" },
      { label: "Business Pitch (2023)", value: "2nd Place" },
      { label: "Prototype", value: "Our Priority" },
      { label: "Essay Focus", value: "Blockchain" },
    ],
    copySnippets: [
      {
        label: "Persuasive Craft",
        text: "Whether writing a 10-page conceptual essay or a 5-minute investor demo, strong structure is half the persuasion.",
        note: "Research conceptualization + visual model flowcharts + pitch delivery",
      },
    ],
    tags: ["Essay Writing", "Business Pitching", "Blockchain Research", "Story Framing"],
    accentType: "awards",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-hooapyn",
    period: "Current · 2025",
    role: "Social Media Copywriter & Content Creator",
    organization: "HOOAPYN! Kawantawa (F&B MSME)",
    badge: "23.3K Engagements",
    badgeVariant: "success",
    highlights: [
      "Managed copywriting, Reels hooks, and visual content editing (>10 pieces published).",
      "Generated 23.3K engagements in 2 weeks (30 Oct – 9 Nov) and 23.2K 30-day views.",
    ],
  },
  {
    id: "exp-goodstats",
    period: "Oct 2024 – 2025",
    role: "Data Journalist",
    organization: "GoodStats Indonesia",
    badge: "Top 3 Best Intern",
    badgeVariant: "success",
    highlights: [
      "Published 80 data-driven articles generating 70K+ total readers and 14K peak views.",
      "Covered macroeconomics, F&B market leaders, Gen Z trends, and social datasets.",
    ],
  },
  {
    id: "exp-telkom-s2",
    period: "Ongoing",
    role: "Master of Management (S-2) Student & Researcher",
    organization: "Telkom University · Bandung",
    badge: "Excel · SPSS · SmartPLS · EViews",
    badgeVariant: "neutral_400",
    highlights: [
      "Conducted quantitative consumer & generational trust research (N = 306 respondents).",
      "Built the 2025 quarterly KPI Dashboard system for 40 staff members at IMA Sc Telkom University.",
    ],
  },
  {
    id: "exp-awards",
    period: "2023 – 2026",
    role: "National Competition Finalist & Medalist",
    organization: "NCC · FORTEX 5.0 · Business Pitching",
    badge: "3 Podium Finishes",
    badgeVariant: "warning",
    highlights: [
      "3rd Place — Essay Competition, Nusantara Creative Competition (2026 · Blockchain).",
      "2nd Place — UI/UX Competition, FORTEX 5.0 (2025 · DisaKerja).",
      "2nd Place — Business Pitching Competition (2023 · Our Priority).",
    ],
  },
];

export const CURIOSITY_NOTES = [
  {
    title: "Why 'Terbang, bebas dan lepas'?",
    body: "Good writing shouldn't feel trapped in corporate clichés. Research gives my ideas wings; curiosity keeps them flying free across industries—from labor statistics to warm buttered toast.",
  },
  {
    title: "What I bring to a marketing or brand team",
    body: "You get a Copywriter who can interview communities like a UX researcher, read SmartPLS/SPSS tables like a Management grad, and still write a 3-second Reels hook that makes students smile.",
  },
  {
    title: "Topics currently on my reading desk",
    body: "Indonesian F&B consumer shifts, behavioral trust across Gen Z & Millennials, accessible product storytelling, and narrative economics.",
  },
];

export const CONTACT_INFO = {
  email: "dilla.ashfiya@example.com",
  linkedinLabel: "LinkedIn · Dilla Agustin Nurul Ashfiya",
  goodstatsLabel: "GoodStats Author Page",
  instagramLabel: "Hooapyn Portfolio Work (@hooapyn)",
};
