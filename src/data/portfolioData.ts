import ashfiyaPortrait from "../assets/photos/profile/ASHFIYA's Photo.png";

import articleProfileImg from "../assets/photos/article/profile.png";
import article1Img from "../assets/photos/article/article1.png";
import article2Img from "../assets/photos/article/article2.png";
import article3Img from "../assets/photos/article/article3.png";

import sosmedFeedImg from "../assets/photos/sosmed/feed.png";
import sosmed1Img from "../assets/photos/sosmed/sosmed1.png";
import sosmed3Img from "../assets/photos/sosmed/sosmed3.png";
import sosmed4Img from "../assets/photos/sosmed/sosmed4.png";

import compBusinessImg from "../assets/photos/competition/business.png";
import compEssayImg from "../assets/photos/competition/essay.png";
import compUiUxImg from "../assets/photos/competition/uiux.png";

import kpiImg from "../assets/photos/kpi/kpi.png";
import research1Img from "../assets/photos/research/research1.png";
import research2Img from "../assets/photos/research/research2.png";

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

export interface ReelAsset {
  id: string;
  src: string;
  tag: string;
  hook: string;
  reelCode?: string;
  igUrl?: string;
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
  externalUrl?: string;
  externalLabel?: string;
  images?: { src: string; caption: string; reelCode?: string; igUrl?: string }[];
}

export const GOODSTATS_PROFILE_URL = "https://goodstats.id/u/daylxyz2330?page=8";

export const ASSETS = {
  portrait: ashfiyaPortrait,
  articles: [
    {
      src: articleProfileImg,
      tag: "Author Profile · Joined 8 Oct 2024",
      title: "Dilla Agustin Nurul Ashfiya — GoodStats",
      caption: "Dilla Agustin Nurul Ashfiya · 80 published articles · 70K+ total readers.",
      url: GOODSTATS_PROFILE_URL,
    },
    {
      src: article1Img,
      tag: "Nasional · 9 Mei 2025",
      title: "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi?",
      caption: "BPS Rp3,09 juta/bulan · “Apa kabar dompet para buruh Indonesia di tahun 2025?”",
      url: GOODSTATS_PROFILE_URL,
    },
    {
      src: article3Img,
      tag: "Ekonomi & Bisnis · 15 Mei 2025",
      title: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
      caption: "USDA report covering 8,593 food & beverage producers.",
      url: GOODSTATS_PROFILE_URL,
    },
    {
      src: article2Img,
      tag: "Sosial · 10 Juli 2025",
      title: "Kasus Intoleransi di Indonesia: Jumlah, Penyebab, Pelaku dan Contohnya",
      caption: "477 events and 731 cases tracked across 2023–2024.",
      url: GOODSTATS_PROFILE_URL,
    },
  ],
  sosmed: [
    {
      id: "reel-1",
      src: sosmed4Img,
      tag: "Reel · 1.7K Views",
      hook: "“My therapist said: You should chase what you love.”",
      reelCode: "DfQ8ZqbT2Gd",
      igUrl: "https://www.instagram.com/reel/DfQ8ZqbT2Gd/",
    },
    {
      id: "reel-2",
      src: sosmed3Img,
      tag: "Reel · 1.7K Views",
      hook: "“Toast!!” — Sweet & savory campus bite.",
      reelCode: "DfbIIitTiJ1",
      igUrl: "https://www.instagram.com/reel/DfbIIitTiJ1/",
    },
    {
      id: "reel-3",
      src: sosmed1Img,
      tag: "Reel · 2K Views",
      hook: "Park coffee & toast reel near Telkom University.",
      reelCode: "DfTV3NLz_FQ",
      igUrl: "https://www.instagram.com/reel/DfTV3NLz_FQ/",
    },
    {
      id: "feed-1",
      src: sosmedFeedImg,
      tag: "Carousel · 748 Views",
      hook: "“Get to Know Hooapyn!” — Brand intro slides.",
    },
  ] satisfies ReelAsset[],
  competitions: [
    {
      id: "disakerja-fortex",
      src: compUiUxImg,
      rank: 2 as const,
      medalLabel: "Juara II · Perak",
      award: "2nd Place · FORTEX 5.0 (2025)",
      title: "DisaKerja — UI/UX Competition",
      caption: "Disability employment research, community interviews & app prototype.",
    },
    {
      id: "business-pitch-2023",
      src: compBusinessImg,
      rank: 2 as const,
      medalLabel: "Juara II · Perak",
      award: "2nd Place · 2023",
      title: "Our Priority — Business Pitching",
      caption: "Problem analysis, app prototyping & live business pitch.",
    },
    {
      id: "ncc-essay-2026",
      src: compEssayImg,
      rank: 3 as const,
      medalLabel: "Juara III · Perunggu",
      award: "3rd Place · NCC (2026)",
      title: "Blockchain — Essay Competition",
      caption: "Conceptual research, process flowchart & essay writing.",
    },
  ],
  research: [
    {
      src: research1Img,
      tag: "SmartPLS · Bootstrapping Group",
      caption: "Path Coefficient Analysis — Baby Boomer vs. Gen X cohorts.",
    },
    {
      src: research2Img,
      tag: "Demographic Table · N = 306",
      caption: "Respondent profile across age, generation (72% Millennial / 28% Gen Z), and institution type.",
    },
  ],
  kpi: {
    src: kpiImg,
    tag: "IMA Sc Telkom University 2025",
    caption: "Quarterly KPI Dashboard managing 40 staff members across 6 divisions every 3 months.",
  },
};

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

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "hooapyn-fb",
    issueNumber: "01",
    category: "social",
    categoryLabel: "F&B Social Media",
    title: "Hooapyn! Kawantawa",
    clientOrContext: "@hooapyn · Bojongsoang, Bandung",
    timeframe: "Oct – Nov",
    badgeText: "23.3K Engagements",
    badgeVariant: "success",
    summary:
      "Social copywriting, Reels hooks, and content editing for a delivery-only toast brand near Telkom University.",
    challenge:
      "Starting at 166 followers with delivery-only service, generic product shots weren't bringing new eyes.",
    process: [
      "Built short-form video hooks around campus humor and daily cravings.",
      "Paired casual Reels with a clear 4-slide 'Get to Know Hooapyn!' intro.",
      "Simplified the bio and WhatsApp link so viewers knew how to order in seconds.",
    ],
    impactHeadline: "23.3K engagements in 2 weeks (30 Oct – 9 Nov)",
    metrics: [
      { label: "2-Week Engagements", value: "23.3K" },
      { label: "30-Day Views", value: "23.2K" },
      { label: "Content Pieces", value: "> 10" },
      { label: "Top Reels", value: "1.7K – 2K" },
    ],
    copySnippets: [
      {
        label: "Reel Hook",
        text: "My therapist said: 'You should chase what you love.'",
        note: "1.7K organic views",
      },
      {
        label: "Carousel Intro",
        text: "Get to Know Hooapyn!",
        note: "4-slide brand story · 748 views",
      },
    ],
    tags: ["Social Copy", "Reels", "F&B"],
    externalUrl: "https://www.instagram.com/reel/DfTV3NLz_FQ/",
    externalLabel: "Watch on Instagram ↗",
    images: ASSETS.sosmed.map((s) => ({
      src: s.src,
      caption: `${s.tag} — ${s.hook}`,
      reelCode: s.reelCode,
      igUrl: s.igUrl,
    })),
  },
  {
    id: "goodstats-editorial",
    issueNumber: "02",
    category: "editorial",
    categoryLabel: "Data Journalism",
    title: "GoodStats Indonesia",
    clientOrContext: "Data Journalist · Joined Oct 2024",
    timeframe: "2024 – 2025",
    badgeText: "Top 3 Best Intern",
    badgeVariant: "success",
    summary:
      "80 published articles turning BPS, USDA, and national survey data into clear, everyday stories.",
    challenge:
      "Public datasets are accurate but dry. Headlines and leads needed context people could feel right away.",
    process: [
      "Pulled primary numbers from BPS, USDA, and social trend reports.",
      "Opened stories with plain questions—like asking how workers' wallets fared in 2025.",
    ],
    impactHeadline: "80 articles · 70K+ readers · 14K peak views",
    metrics: [
      { label: "Published", value: "80 Articles" },
      { label: "Total Readers", value: "70K+" },
      { label: "Peak Views", value: "14K" },
      { label: "Recognition", value: "Top 3 Intern" },
    ],
    copySnippets: [
      {
        label: "Nasional · 9 Mei 2025",
        text: "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi?",
        note: "“Apa kabar dompet para buruh Indonesia di tahun 2025?”",
      },
      {
        label: "Ekonomi & Bisnis · 15 Mei 2025",
        text: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
        note: "8,593 food & beverage producers (USDA)",
      },
    ],
    tags: ["Data Journalism", "Headlines", "Editorial"],
    externalUrl: GOODSTATS_PROFILE_URL,
    externalLabel: "Read on GoodStats ↗",
    images: ASSETS.articles.map((a) => ({ src: a.src, caption: `${a.tag} — ${a.title}` })),
  },
  {
    id: "disakerja-fortex",
    issueNumber: "03",
    category: "competitions",
    categoryLabel: "UI/UX Competition",
    title: "DisaKerja — FORTEX 5.0",
    clientOrContext: "National UI/UX Competition",
    timeframe: "2025",
    badgeText: "2nd Place",
    badgeVariant: "warning",
    summary:
      "Disability employment research, community interviews, and app prototyping awarded Juara II.",
    challenge:
      "Mainstream job portals rarely address accessibility and hiring barriers faced by people with disabilities.",
    process: [
      "Analyzed disability unemployment data and social barriers.",
      "Interviewed disability communities directly and helped prototype DisaKerja.",
    ],
    impactHeadline: "Juara II — FORTEX 5.0 UI/UX Competition (Rp 1.150.000)",
    metrics: [
      { label: "Placement", value: "2nd Place" },
      { label: "Method", value: "Interviews + Data" },
      { label: "App", value: "DisaKerja" },
      { label: "Year", value: "2025" },
    ],
    copySnippets: [
      {
        label: "What I Did",
        text: "Disability employment research, unemployment data analysis, community interviews, and app prototyping.",
      },
    ],
    tags: ["UX Research", "Interviews"],
    images: [{ src: compUiUxImg, caption: "Juara II FORTEX 5.0 UI/UX Competition (2025)" }],
  },
  {
    id: "business-pitch-2023",
    issueNumber: "04",
    category: "competitions",
    categoryLabel: "Business Pitching",
    title: "Our Priority — Business Pitch",
    clientOrContext: "Business Pitching Competition",
    timeframe: "2023",
    badgeText: "2nd Place",
    badgeVariant: "warning",
    summary:
      "Problem identification, app prototyping, and live business pitch demo for Our Priority.",
    challenge:
      "Defining a clear target market and pitching an early app concept persuasively in minutes.",
    process: [
      "Identified core problem gaps and framed customer target segments.",
      "Assisted app prototyping and delivered the live business pitch.",
    ],
    impactHeadline: "2nd Place — Business Pitching Competition (2023)",
    metrics: [
      { label: "Placement", value: "2nd Place" },
      { label: "Prototype", value: "Our Priority" },
      { label: "Deliverable", value: "Pitch & Demo" },
      { label: "Year", value: "2023" },
    ],
    copySnippets: [
      {
        label: "What I Did",
        text: "Problem identification & analysis, app prototyping, and live business pitching.",
      },
    ],
    tags: ["Pitching", "Strategy"],
    images: [{ src: compBusinessImg, caption: "Business Pitching Competition Demo (2023)" }],
  },
  {
    id: "ncc-essay-2026",
    issueNumber: "05",
    category: "competitions",
    categoryLabel: "Essay Competition",
    title: "Blockchain Essay — NCC",
    clientOrContext: "Nusantara Creative Competition",
    timeframe: "2026",
    badgeText: "3rd Place",
    badgeVariant: "warning",
    summary:
      "Research, process flowchart modeling, and narrative writing on Blockchain.",
    challenge:
      "Explaining Blockchain models clearly enough for a multidisciplinary jury.",
    process: [
      "Researched and conceptualized the Blockchain use case.",
      "Designed process flowcharts and wrote the competition narrative.",
    ],
    impactHeadline: "Bronze Medal (3rd Place) — Nusantara Creative Competition",
    metrics: [
      { label: "Placement", value: "3rd Place" },
      { label: "Topic", value: "Blockchain" },
      { label: "Format", value: "Essay & Flowchart" },
      { label: "Year", value: "2026" },
    ],
    copySnippets: [
      {
        label: "What I Did",
        text: "Research & conceptualization (Blockchain), process flowchart development, and narrative writing.",
      },
    ],
    tags: ["Essay", "Blockchain"],
    images: [{ src: compEssayImg, caption: "Bronze Medal — Nusantara Creative Competition (2026)" }],
  },
  {
    id: "lecture-quant-research",
    issueNumber: "06",
    category: "research",
    categoryLabel: "Education · S-2 Manajemen",
    title: "Research Contribution (Lecture Projects)",
    clientOrContext: "S-2 Manajemen · Telkom University",
    timeframe: "2024 – 2026",
    badgeText: "Excel · SPSS · SmartPLS · EViews",
    badgeVariant: "neutral_400",
    summary:
      "Data collection & analysis, research writing & paper development using Excel, SPSS, SmartPLS, and EViews.",
    challenge:
      "Testing technology trust and adoption paths across Baby Boomer, Gen X, Millennial, and Gen Z cohorts.",
    process: [
      "Collected survey responses across 306 business and non-business respondents.",
      "Analyzed bootstrapping path coefficients (CR, PR, PEOU, PU, TR, IU) across age cohorts.",
      "Co-authored structured research writing and academic paper sections.",
    ],
    impactHeadline: "N = 306 Respondents · Excel, SPSS, SmartPLS & EViews",
    metrics: [
      { label: "Respondents", value: "306" },
      { label: "Cohorts", value: "72% Millennial / 28% Z" },
      { label: "Tools", value: "4 Statistical Apps" },
      { label: "Output", value: "Research Papers" },
    ],
    copySnippets: [
      {
        label: "Research Contribution",
        text: "Data collection & analysis, research writing & paper development — familiar using Excel, SPSS, SmartPLS & EViews.",
      },
    ],
    tags: ["Excel", "SPSS", "SmartPLS", "EViews"],
    images: [
      { src: research1Img, caption: "Bootstrapping Group (Path Coefficient) — Baby Boomer vs. Gen X" },
      { src: research2Img, caption: "Table 1 Demografi Responden (N = 306)" },
    ],
  },
  {
    id: "ima-kpi-system",
    issueNumber: "07",
    category: "research",
    categoryLabel: "Organization Project",
    title: "Build KPI System — IMA Sc Telkom University",
    clientOrContext: "IMA Sc Telkom University · 2025",
    timeframe: "2025",
    badgeText: "40 Staff · Every 3 Months",
    badgeVariant: "neutral_400",
    summary:
      "Built the 2025 Dashboard KPI system for managing 40 staff members, evaluated every 3 months.",
    challenge:
      "Six divisions (Inti, HCM, ENE, ER, MCR, Database) needed one transparent quarterly evaluation scorecard.",
    process: [
      "Structured scoring around Attendance (Presensi), Tasks (Tugas), and Peer Review.",
      "Tracked individual and division KPI scores across 40 staff members every 3 months.",
    ],
    impactHeadline: "For managing 40 staff members · Managed every 3 months",
    metrics: [
      { label: "Staff Managed", value: "40 Members" },
      { label: "Review Cycle", value: "Every 3 Months" },
      { label: "Divisions", value: "6 Units" },
      { label: "Metrics", value: "3 Pillars" },
    ],
    copySnippets: [
      {
        label: "Organization Impact",
        text: "Dashboard KPI IMA Sc Telkom University 2025 — for managing 40 staff members, managed every 3 months.",
      },
    ],
    tags: ["KPI System", "Management", "Dashboard"],
    images: [
      { src: kpiImg, caption: "Dashboard KPI IMA Sc Telkom University 2025 (40 Staff)" },
    ],
  },
];

export const CONTACT_INFO = {
  email: "dilla.ashfiya@example.com",
  instagramHandle: "@dashfiya_",
  instagramUrl: "https://www.instagram.com/dashfiya_",
  linkedinLabel: "Dilla Agustin",
  linkedinUrl: "https://www.linkedin.com/in/dilla-agustin/",
  goodstatsLabel: "GoodStats",
  goodstatsUrl: GOODSTATS_PROFILE_URL,
};
