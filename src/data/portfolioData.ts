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
  degree: "S-2 Manajemen · Telkom University",
  location: "Bandung, Indonesia",
  motto: "Terbang, bebas dan lepas.",
  bioQuote:
    "A curious, research-driven problem solver who enjoys exploring complex information, uncovering insights, and translating them into meaningful stories, strategies, and solutions.",
};

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Read deeply",
    description:
      "Start with reports, interviews, and real customer habits before writing a word.",
  },
  {
    step: "02",
    title: "Check the numbers",
    description:
      "Use data to find what actually matters to the reader or buyer.",
  },
  {
    step: "03",
    title: "Pick the right voice",
    description:
      "Match the format—casual campus humor, sharp news leads, or clear UX flows.",
  },
  {
    step: "04",
    title: "Track the result",
    description:
      "Measure every piece against its goal: views, engagement, or clarity.",
  },
];

export const WORK_CATEGORIES: { key: WorkCategory; label: string }[] = [
  { key: "all", label: "All Works" },
  { key: "social", label: "Social Copy" },
  { key: "editorial", label: "Journalism" },
  { key: "research", label: "Research & KPI" },
  { key: "competitions", label: "Competitions" },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "hooapyn-fb",
    issueNumber: "01",
    category: "social",
    categoryLabel: "F&B Social Media",
    title: "Hooapyn — Social Copy & Reels for a Campus Toast Brand",
    clientOrContext: "HOOAPYN! Kawantawa (@hooapyn) · Bojongsoang",
    timeframe: "Oct – Nov",
    badgeText: "23.3K Engagements",
    badgeVariant: "success",
    summary:
      "Wrote hooks, captions, and edited short-form reels for a delivery-only sweet & savory toast brand near Telkom University.",
    challenge:
      "The account started small (166 followers, delivery-only) and needed organic reach among college students without paid ads.",
    process: [
      "Shifted from menu photos to relatable campus snacking moments.",
      "Wrote short opening hooks paired with simple WhatsApp ordering info in the bio.",
      "Created a 4-slide 'Get to Know Hooapyn!' carousel alongside Reels.",
    ],
    impactHeadline: "23.3K engagements in 2 weeks (30 Oct – 9 Nov)",
    metrics: [
      { label: "2-Week Engagements", value: "23.3K" },
      { label: "30-Day Views", value: "23.2K" },
      { label: "Content Pieces", value: "> 10" },
      { label: "Reel Highlights", value: "1.7K – 2K" },
    ],
    copySnippets: [
      {
        label: "Reel Hook",
        text: "My therapist said: 'You should chase what you love.'",
        note: "1.7K+ organic views",
      },
      {
        label: "Brand Carousel",
        text: "Get to Know Hooapyn!",
        note: "4-slide introduction · 748 views",
      },
      {
        label: "Profile Bio",
        text: "SWEET & SAVORY · Gg PGA Bojongsoang (Dekat Telkom University) · Delivery only!",
      },
    ],
    tags: ["Social Copy", "Reels", "F&B"],
    accentType: "hooapyn",
  },
  {
    id: "goodstats-editorial",
    issueNumber: "02",
    category: "editorial",
    categoryLabel: "Data Journalism",
    title: "GoodStats — 80 Data-Driven Articles for Indonesian Readers",
    clientOrContext: "GoodStats Indonesia",
    timeframe: "Oct 2024 – 2025",
    badgeText: "Top 3 Best Intern",
    badgeVariant: "success",
    summary:
      "Turned BPS, USDA, and social survey reports into readable daily stories covering wages, F&B markets, Gen Z careers, and social trends.",
    challenge:
      "Statistical releases are often dense. Readers needed clear takeaways and honest headlines that felt relevant to everyday life.",
    process: [
      "Pulled key figures from BPS, USDA, and public social reports.",
      "Opened articles with direct questions and plain-language context.",
      "Maintained consistent output across 80 published pieces.",
    ],
    impactHeadline: "80 published articles · 70K+ readers · 14K peak views",
    metrics: [
      { label: "Published", value: "80 Articles" },
      { label: "Total Readers", value: "70K+" },
      { label: "Peak Article", value: "14K Views" },
      { label: "Award", value: "Top 3 Intern" },
    ],
    copySnippets: [
      {
        label: "Nasional · 9 Mei 2025",
        text: "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi?",
        note: "Lead: “Apa kabar dompet para buruh Indonesia di tahun 2025?” (BPS Rp3,09 jt/bln)",
      },
      {
        label: "Ekonomi & Bisnis · 15 Mei 2025",
        text: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
        note: "Covered 8,593 Indonesian F&B producers from USDA data",
      },
      {
        label: "Sosial · 29 Apr 2025",
        text: "Dilema Pendidikan dan Aspirasi Karier Gen Z Indonesia 2024",
      },
    ],
    tags: ["Editorial", "Data Story", "GoodStats"],
    accentType: "goodstats",
  },
  {
    id: "disakerja-fortex",
    issueNumber: "03",
    category: "competitions",
    categoryLabel: "UI/UX Competition",
    title: "DisaKerja — Inclusive Job Platform Research & UX Copy",
    clientOrContext: "FORTEX 5.0 · National",
    timeframe: "2025",
    badgeText: "2nd Place",
    badgeVariant: "warning",
    summary:
      "Researched disability employment barriers and interviewed communities directly to help shape and prototype the DisaKerja app.",
    challenge:
      "Job platforms rarely account for the accessibility gaps and social barriers faced by applicants with disabilities.",
    process: [
      "Analyzed disability unemployment figures and hiring barriers.",
      "Conducted direct interviews with disability communities.",
      "Contributed to solution framing and app prototyping.",
    ],
    impactHeadline: "2nd Place (Juara II) — FORTEX 5.0 UI/UX Competition",
    metrics: [
      { label: "Result", value: "2nd Place" },
      { label: "Method", value: "Interviews + Data" },
      { label: "Project", value: "DisaKerja" },
      { label: "Year", value: "2025" },
    ],
    copySnippets: [
      {
        label: "Research Scope",
        text: "Combined unemployment statistics with community interviews so every feature answered a real barrier.",
      },
    ],
    tags: ["UX Research", "Interviews", "Prototype"],
    accentType: "disakerja",
  },
  {
    id: "lecture-quant-research",
    issueNumber: "04",
    category: "research",
    categoryLabel: "Academic Research",
    title: "Cross-Generational Trust & Tech Adoption Study (N = 306)",
    clientOrContext: "S-2 Manajemen · Telkom University",
    timeframe: "2024 – 2026",
    badgeText: "306 Respondents",
    badgeVariant: "neutral_400",
    summary:
      "Collected survey data and ran quantitative analysis comparing Baby Boomer, Gen X, Millennial, and Gen Z technology trust patterns.",
    challenge:
      "Testing how perceived usefulness, ease of use, and trust behave differently across age cohorts.",
    process: [
      "Collected and cleaned demographic data from 306 respondents.",
      "Ran bootstrapping path coefficients using SmartPLS, SPSS, Excel, and EViews.",
      "Co-wrote the research findings and paper sections.",
    ],
    impactHeadline: "Full quantitative pipeline across 4 statistical tools",
    metrics: [
      { label: "Sample", value: "306 Resp." },
      { label: "Cohorts", value: "72% Millennial / 28% Z" },
      { label: "Tools", value: "Excel, SPSS, SmartPLS, EViews" },
      { label: "Focus", value: "Path Analysis" },
    ],
    copySnippets: [
      {
        label: "Path Coefficient Result",
        text: "Compared Baby Boomer and Gen X bootstrapping paths (CR, PR, PEOU, PU, TR, IU) to pinpoint trust drivers.",
      },
    ],
    tags: ["SmartPLS", "SPSS", "EViews"],
    accentType: "research",
  },
  {
    id: "ima-kpi-system",
    issueNumber: "05",
    category: "research",
    categoryLabel: "Organization System",
    title: "Quarterly KPI Dashboard for 40 Staff Members",
    clientOrContext: "IMA Sc Telkom University",
    timeframe: "2025",
    badgeText: "40 Staff",
    badgeVariant: "neutral_400",
    summary:
      "Designed a quarterly KPI tracking system for 40 organization members across 6 divisions (Inti, HCM, ENE, ER, MCR, Database).",
    challenge:
      "Keeping 40 members aligned every quarter required clear, consistent evaluation metrics.",
    process: [
      "Structured scoring around Attendance, Tasks, and Peer Review.",
      "Built division summaries and individual score views updated every 3 months.",
    ],
    impactHeadline: "Used across 6 divisions for quarterly reviews",
    metrics: [
      { label: "Staff", value: "40 Members" },
      { label: "Cycle", value: "Every 3 Months" },
      { label: "Divisions", value: "6 Units" },
      { label: "Metrics", value: "3 Pillars" },
    ],
    copySnippets: [
      {
        label: "KPI Structure",
        text: "Tracked Presensi, Tugas, and Peer Review into one clear quarterly scorecard.",
      },
    ],
    tags: ["KPI System", "Management"],
    accentType: "kpi",
  },
  {
    id: "essay-and-pitching",
    issueNumber: "06",
    category: "competitions",
    categoryLabel: "Essay & Pitching",
    title: "Blockchain Essay (NCC) & 'Our Priority' Business Pitch",
    clientOrContext: "NCC 2026 & Business Pitching 2023",
    timeframe: "2023 & 2026",
    badgeText: "2 National Awards",
    badgeVariant: "warning",
    summary:
      "Won 3rd Place for a conceptual Blockchain essay with process flowcharts, and 2nd Place pitching the 'Our Priority' app prototype.",
    challenge:
      "Explaining technical or early-stage product ideas clearly to competition judges.",
    process: [
      "NCC 2026: Researched Blockchain concepts, mapped process flowcharts, and wrote the essay.",
      "2023 Pitch: Identified the core problem, assisted app prototyping, and delivered the pitch.",
    ],
    impactHeadline: "3rd Place Essay (2026) & 2nd Place Business Pitch (2023)",
    metrics: [
      { label: "NCC Essay", value: "3rd Place" },
      { label: "Business Pitch", value: "2nd Place" },
      { label: "Essay Topic", value: "Blockchain" },
      { label: "Pitch App", value: "Our Priority" },
    ],
    copySnippets: [
      {
        label: "Approach",
        text: "Clear flowcharts and focused problem framing make complex ideas easy to back.",
      },
    ],
    tags: ["Essay", "Pitching", "Blockchain"],
    accentType: "awards",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-hooapyn",
    period: "Current",
    role: "Social Media & Copywriter",
    organization: "HOOAPYN! Kawantawa",
    badge: "23.3K Engagements",
    badgeVariant: "success",
    highlights: [
      "Created and edited >10 pieces of F&B social content.",
      "Generated 23.3K engagements in 2 weeks (30 Oct – 9 Nov).",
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
      "80 published articles · 70K+ total readers · 14K peak views.",
    ],
  },
  {
    id: "exp-telkom-s2",
    period: "Ongoing",
    role: "S-2 Manajemen Student & Researcher",
    organization: "Telkom University",
    badge: "SPSS · SmartPLS · EViews",
    badgeVariant: "neutral_400",
    highlights: [
      "Quantitative research writing & statistical analysis (N = 306).",
      "Built 2025 quarterly KPI system for 40 staff at IMA Sc.",
    ],
  },
  {
    id: "exp-awards",
    period: "2023 – 2026",
    role: "National Competition Medalist",
    organization: "NCC · FORTEX 5.0 · Business Pitching",
    badge: "3 Podiums",
    badgeVariant: "warning",
    highlights: [
      "3rd Place NCC Essay (2026) · 2nd Place FORTEX UI/UX (2025) · 2nd Place Pitching (2023).",
    ],
  },
];

export const CURIOSITY_NOTES = [
  {
    title: "Why “Terbang, bebas dan lepas”?",
    body: "Research keeps the work grounded; curiosity lets the writing move freely across topics—from labor wages to toasted bread.",
  },
  {
    title: "How S-2 Management shapes my copy",
    body: "I read spreadsheets and interview notes before drafting headlines, so the copy fits both the audience and the business goal.",
  },
  {
    title: "What I enjoy writing most",
    body: "Data stories people actually finish, short-form F&B hooks with personality, and clear product narratives.",
  },
];

export const CONTACT_INFO = {
  email: "dilla.ashfiya@example.com",
  goodstatsLabel: "GoodStats",
  instagramLabel: "@hooapyn",
};
