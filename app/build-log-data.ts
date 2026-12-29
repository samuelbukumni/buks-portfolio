import type { FramedPhoto } from "./build-log-photo";

export type BuildStatus =
  | "SHIPPED / COMPLETED"
  | "IN PROGRESS"
  | "EXPERIMENT / RESEARCH"
  | "LEARNING / PARTICIPATION";

export type BuildCategory = "All" | BuildStatus;

export interface WrappedStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  source: string;
}

export interface MonthPulse {
  id: string;
  month: string;
  headline: string;
  summary: string;
  entriesCount: string;
}

export interface TimelineEntry {
  id: string;
  date: string;
  displayDate: string;
  sortOrder: number;
  title: string;
  status: BuildStatus;
  summary: string;
  contribution: string;
  lesson?: string;
  stack: string[];
  preservedOriginal?: boolean;
  diagram?: "middleman" | "unhook" | "samuel" | "portfolio";
  photos?: FramedPhoto[];
  evidenceTable?: { layer: string; artifact: string; verdict: string }[];
  highlightBadge?: string;
  image?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  links?: { label: string; href: string }[];
}

export interface ExplorationItem {
  id: string;
  title: string;
  period: string;
  location?: string;
  issuer?: string;
  signedBy?: string;
  teamProject?: string;
  certificatePdf?: string;
  certificatePreview?: string;
  emberTheme?: boolean;
  status: "EXPERIMENT / RESEARCH" | "LEARNING / PARTICIPATION";
  kind: "Research & Concepts" | "Cloud & Systems" | "Community & Events";
  summary: string;
  focus: string[];
  diagram?: "synapse" | "cloud";
  photos?: FramedPhoto[];
  link?: { label: string; href: string };
}

export interface LessonItem {
  id: string;
  number: string;
  title: string;
  context: string;
  takeaway: string;
}

export const WRAPPED_CHAPTERS = [
  { id: "wrapped-opening", short: "Intro", title: "2026" },
  { id: "wrapped-review", short: "Review", title: "01 · In Review" },
  { id: "wrapped-built", short: "Built", title: "02 · What I Built" },
  { id: "wrapped-explored", short: "Explored", title: "03 · Explored" },
  { id: "wrapped-learned", short: "Learned", title: "04 · Learned" },
  { id: "wrapped-closing", short: "Next", title: "Still Building" },
] as const;

export interface OrbitTool {
  name: string;
  icon: string;
  ring: "outer" | "inner";
  role: string;
  yearNote: string;
}

export const ORBIT_TOOLS: OrbitTool[] = [
  {
    name: "Next.js",
    icon: "/icons/nextjs.ico",
    ring: "outer",
    role: "Web Architecture",
    yearNote: "The Middleman, Unhook & bukssamuel.dev",
  },
  {
    name: "TypeScript",
    icon: "/icons/typescript.png",
    ring: "outer",
    role: "Typed Systems",
    yearNote: "App logic, API routes & virtual shell engine",
  },
  {
    name: "Supabase",
    icon: "/icons/supabase.ico",
    ring: "outer",
    role: "Postgres & RLS",
    yearNote: "Safe seller views, auth & isolated preview DB",
  },
  {
    name: "Python",
    icon: "/icons/python.ico",
    ring: "outer",
    role: "Local AI & Tools",
    yearNote: "S.A.M.U.E.L. PyQt6 HUD & Project SYNAPSE",
  },
  {
    name: "Linux Mint",
    icon: "/icons/linux-mint.ico",
    ring: "outer",
    role: "Daily Environment",
    yearNote: "4GB Latitude workflow & Muse Code CLI",
  },
  {
    name: "Git",
    icon: "/icons/git.ico",
    ring: "inner",
    role: "Version Control",
    yearNote: "Branch audits, PR workflows & public repos",
  },
  {
    name: "Claude",
    icon: "/icons/claude.svg",
    ring: "inner",
    role: "AI Companion",
    yearNote: "Code review, architecture critique & debugging",
  },
  {
    name: "Gemini",
    icon: "/icons/gemini.png",
    ring: "inner",
    role: "AI Companion",
    yearNote: "Exploration, research & multi-model testing",
  },
];

export const VERIFIED_STATS: WrappedStat[] = [
  {
    id: "projects",
    value: 5,
    label: "Core software & AI projects built",
    source: "The Middleman, CampusShift, Unhook, S.A.M.U.E.L., SYNAPSE",
  },
  {
    id: "audit-tests",
    value: 103,
    label: "Audit checks verified on The Middleman",
    source: "99 tests + 4 access tests in Oct 25 audit",
  },
  {
    id: "hackathon",
    value: 2,
    label: "Hackathon builds shipped in 2026",
    source: "CampusShift (Builders Jam, 19/20) & Unhook (Meta AI)",
  },
  {
    id: "public-repos",
    value: 5,
    label: "Active 2026 public GitHub repositories",
    source: "themiddleman, unhook, samuel-assistant, campusconnect, buks-portfolio",
  },
];

export const MONTH_PULSES: MonthPulse[] = [
  {
    id: "may-aug",
    month: "May–Aug",
    headline: "Foundations & Waitlist",
    summary: "Launched The Middleman waitlist and drafted early marketplace governance and policy documents.",
    entriesCount: "Waitlist + Governance",
  },
  {
    id: "sep",
    month: "Sep",
    headline: "Systems & Experiments",
    summary: "Shipped the first portfolio build with interactive terminal, SkillPrint concept, jar-model idea, and Explorer map.",
    entriesCount: "Portfolio v1 + Research",
  },
  {
    id: "oct",
    month: "Oct",
    headline: "Audits, Rebuild & Hackathon Start",
    summary: "Settled The Middleman product model, rebuilt the portfolio around one page, expanded S.A.M.U.E.L., passed 103 audit tests, and started Unhook.",
    entriesCount: "Peak build month",
  },
  {
    id: "nov",
    month: "Nov",
    headline: "Shipping & Market Testing",
    summary: "Completed Unhook for Meta Global AI Developer Hackathon, researched payout-hold & escrow options, and drafted Global Africa Tech 2027 speaker profile.",
    entriesCount: "Unhook + Market tests",
  },
  {
    id: "dec",
    month: "Dec",
    headline: "Pitching, Builders Jam & Linux Forensics",
    summary: "Pitched The Middleman at Venture Built Club, shipped CampusShift (19/20) with Team Xception at Builders Jam, resolved a Linux Mint 22.2 session post-mortem, and deployed Refyne.",
    entriesCount: "CampusShift + Post-mortem",
  },
];

// Preserves all 4 original entries from app/build-log.tsx verbatim alongside verified 2026 milestones.
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "middleman-foundations",
    date: "2026-05-01",
    displayDate: "May – Aug 2026",
    sortOrder: 1,
    title: "The Middleman waitlist & governance foundations",
    status: "IN PROGRESS",
    summary:
      "Launched the early public waitlist for The Middleman and authored the initial legal, policy, and marketplace governance drafts.",
    contribution:
      "Defined the buyer-protection thesis, early domain setup, and foundational operating policies before building out the full marketplace app.",
    stack: ["Next.js", "TypeScript", "Cloudflare", "Product Docs"],
    photos: [
      {
        src: "/images/middleman-waitlist.jpg",
        alt: "The Middleman public waitlist page, captured in October 2026",
        cursiveNote: "Where The Middleman first went public — waitlist live.",
        stamp: "OCT 2026 · WAITLIST",
        objectPosition: "50% 0%",
        priority: "primary",
        width: 1348,
        height: 926,
      },
    ],
    links: [{ label: "themiddleman.com.ng", href: "https://www.themiddleman.com.ng" }],
  },
  {
    id: "portfolio-first-build",
    date: "2026-09-26",
    displayDate: "26 Sep 2026",
    sortOrder: 2,
    preservedOriginal: true,
    title: "First build",
    status: "SHIPPED / COMPLETED",
    summary:
      "Built the interactive terminal, request-flow walkthrough and agent architecture demonstrations.",
    contribution:
      "Created the initial Next.js portfolio architecture and browser-only interactive terminal shell.",
    stack: ["Next.js", "TypeScript", "React", "CSS"],
    links: [{ label: "GitHub · buks-portfolio", href: "https://github.com/samuelbukumni/buks-portfolio" }],
  },
  {
    id: "portfolio-systems",
    date: "2026-09-27",
    displayDate: "27 Sep 2026",
    sortOrder: 3,
    preservedOriginal: true,
    title: "Systems",
    status: "SHIPPED / COMPLETED",
    summary:
      "Connected the cloud, Linux, security and AI experiments in the portfolio’s earlier Explorer map.",
    contribution:
      "Mapped learning tracks and architectural notes across software systems, Linux practice, and AI safety.",
    stack: ["Next.js", "TypeScript", "Information Architecture"],
  },
  {
    id: "portfolio-rework",
    date: "2026-10-11",
    displayDate: "11 Oct 2026",
    sortOrder: 4,
    preservedOriginal: true,
    title: "Portfolio",
    status: "SHIPPED / COMPLETED",
    summary:
      "Brought back the terminal and build log. Reworked the hero and gave the projects room to show what they do.",
    contribution:
      "Refocused copy around real project status and restored the build log alongside the interactive terminal.",
    stack: ["Next.js", "TypeScript", "CSS Modules"],
  },
  {
    id: "middleman-model-settled",
    date: "2026-10-11",
    displayDate: "11 Oct 2026",
    sortOrder: 5,
    title: "The Middleman model settled",
    status: "IN PROGRESS",
    summary:
      "Resolved a product conflict by pivoting away from standalone 'hire freelancers' listings toward digital products with optional paid creator customization and in-order messaging.",
    contribution:
      "Added versioned product packages and admin review workflows, started an Orca-inspired homepage direction, and kept 'escrow' wording out of public copy until payout-hold is verified.",
    lesson: "Product clarity matters more than surface breadth—especially when payment trust is involved.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Paystack"],
    diagram: "middleman",
    links: [
      { label: "GitHub · themiddleman", href: "https://github.com/samuelbukumni/themiddleman" },
      { label: "themiddleman.com.ng", href: "https://www.themiddleman.com.ng" },
    ],
  },
  {
    id: "portfolio-one-page",
    date: "2026-10-12",
    displayDate: "12 Oct 2026",
    sortOrder: 6,
    preservedOriginal: true,
    title: "One page, more work",
    status: "SHIPPED / COMPLETED",
    summary:
      "Reworked the portfolio around a portrait-led reference, added a dark-screen introduction, and kept the projects and green terminal together on one page.",
    contribution:
      "Consolidated the experience into a single charcoal-and-paper editorial narrative with a skippable boot sequence and custom pointer.",
    stack: ["Next.js 15", "React 19", "TypeScript", "CSS Modules"],
  },
  {
    id: "samuel-grows",
    date: "2026-10-13",
    displayDate: "13 Oct 2026",
    sortOrder: 7,
    title: "S.A.M.U.E.L. grows offline-first",
    status: "EXPERIMENT / RESEARCH",
    summary:
      "Expanded the JARVIS-inspired Linux desktop assistant to browse pages, look up Wikipedia topics and save study notes, and report laptop battery and system status via psutil.",
    contribution:
      "Engineered a threaded PyQt6 arc-reactor HUD combining offline Vosk speech recognition and Piper TTS so it runs smoothly on a 4GB-RAM Dell Latitude E5410.",
    lesson: "Designing offline-first for 4GB RAM forces lean architecture and clean thread separation.",
    stack: ["Python", "PyQt6", "Vosk", "Piper TTS", "psutil"],
    diagram: "samuel",
    links: [{ label: "GitHub · samuel-assistant", href: "https://github.com/samuelbukumni/samuel-assistant" }],
  },
  {
    id: "portfolio-linux-seo",
    date: "2026-10-15",
    displayDate: "13 – 15 Oct 2026",
    sortOrder: 8,
    title: "Virtual Linux terminal & bukssamuel.dev hardening",
    status: "SHIPPED / COMPLETED",
    summary:
      "Upgraded the portfolio terminal with a testable virtual Linux filesystem and shell parser, configured canonical domain routing on Cloudflare Workers, and added JSON-LD identity metadata.",
    contribution:
      "Implemented pure TypeScript shell execution with Node test coverage, canonical www-to-apex redirects, and static-export deployment configuration.",
    stack: ["TypeScript", "Cloudflare Workers", "Node Test", "JSON-LD"],
    diagram: "portfolio",
    links: [{ label: "GitHub · buks-portfolio", href: "https://github.com/samuelbukumni/buks-portfolio" }],
  },
  {
    id: "campusconnect-backend",
    date: "2026-10-20",
    displayDate: "Oct 2026",
    sortOrder: 9,
    title: "CampusConnect peer-tutoring backend",
    status: "IN PROGRESS",
    summary:
      "Built backend architecture for a peer-to-peer student tutoring and academic material collaboration platform.",
    contribution:
      "Structured relational schemas, tutorial booking flows, study-partner matching, safety reporting, and transactional email wiring.",
    stack: ["NestJS", "TypeORM", "PostgreSQL", "Redis", "Resend"],
    links: [{ label: "GitHub · campusconnect", href: "https://github.com/samuelbukumni/campusconnect" }],
  },
  {
    id: "middleman-full-audit",
    date: "2026-10-25",
    displayDate: "25 Oct 2026",
    sortOrder: 10,
    title: "The Middleman full security & UX audit",
    status: "IN PROGRESS",
    summary:
      "Audited the codebase and live domain end-to-end: separated preview databases from production, hard-disabled unverified checkout with honest 'Purchases paused' copy, and fixed layout overflow.",
    contribution:
      "Gated Escrow v2 on an isolated Supabase preview project, fixed /admin/products 404, added safe public seller views and DB enquiry limits, raised tap targets to 44px with AA contrast, and passed 99 unit + 4 access tests.",
    lesson: "Never let preview deployments share a live database—and never ship payment UI ahead of verified payout holds.",
    stack: ["Supabase RLS", "PostgreSQL Views", "Vercel", "Testing", "A11y AA"],
  },
  {
    id: "unhook-hackathon",
    date: "2026-11-04",
    displayDate: "26 Oct – 4 Nov 2026",
    sortOrder: 11,
    title: "Unhook — Meta Global AI Developer Hackathon",
    status: "SHIPPED / COMPLETED",
    summary:
      "Entered solo on the Indie Developer Track and shipped an AI subscription and free-trial tracker powered by Meta's Muse Spark model.",
    contribution:
      "Built receipt extraction via Next.js server route to Meta Model API (structured JSON schema), confidence review banners, 25 cancel guides, 7-day trial warnings, and local-only storage.",
    lesson: "Didn't win the prize, yet shipping a focused, well-tested public tool in nine days proved how fast structured scope moves.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Meta Model API"],
    diagram: "unhook",
    links: [{ label: "GitHub · unhook", href: "https://github.com/samuelbukumni/unhook" }],
  },
  {
    id: "escrow-market-research",
    date: "2026-11-10",
    displayDate: "10 Nov 2026",
    sortOrder: 12,
    title: "Escrow & real-market testing",
    status: "IN PROGRESS",
    summary:
      "Compared Paystack Manual Payouts against fallback escrow providers, studied marketplace competitors, and began testing The Middleman in the real Nigerian market.",
    contribution:
      "Evaluated payout-hold feasibility and compliance trade-offs before turning live transactions back on.",
    stack: ["Paystack", "Market Research", "Risk Analysis"],
  },
  {
    id: "venture-built-pitch",
    date: "2026-12-04",
    displayDate: "4 Dec 2026",
    sortOrder: 13,
    title: "Venture Built Club pitch",
    status: "IN PROGRESS",
    summary:
      "Pitched The Middleman inside the Venture Built Club cohort, opening with the personal story of losing money to a vendor who vanished.",
    contribution:
      "Translated months of technical architecture and trust-boundary work into a clear, human problem statement.",
    stack: ["Pitching", "Product Strategy", "Customer Discovery"],
    photos: [
      {
        src: "/images/venture-built-solo.jpg",
        alt: "Samuel Oguntona standing in front of the Venture Built Club banner",
        cursiveNote: "Pitching The Middleman at Venture Built Club — built from a real lesson.",
        stamp: "DEC 2026 · SOLO",
        objectPosition: "50% 18%",
        priority: "primary",
        width: 771,
        height: 1024,
      },
      {
        src: "/images/venture-built-group.jpg",
        alt: "Samuel Oguntona with the Venture Built Club cohort",
        cursiveNote: "With the Venture Built Club cohort — building Africa's next founders.",
        stamp: "DEC 2026 · COHORT",
        objectPosition: "50% 42%",
        priority: "secondary",
        width: 1024,
        height: 771,
      },
    ],
  },
  {
    id: "campusshift-hackathon",
    date: "2026-12-19",
    displayDate: "Dec 7–19, 2026",
    sortOrder: 14,
    title: "CampusShift — Team Xception (Builders Jam 2026)",
    status: "SHIPPED / COMPLETED",
    highlightBadge: "19/20 Market Relevance · Top Presentation",
    summary:
      "An escrow-backed campus staffing platform built by Team Xception for Builders Jam 2026, connecting students with campus gigs and secure milestone payments.",
    contribution:
      "Built, deployed, and presented with @Deri_nxo and @OlawaleEmm79273—integrating Vercel, Neon PostgreSQL, and Novac Payment API escrow flows.",
    stack: ["Vercel", "Neon PostgreSQL", "Novac Payment API"],
    photos: [
      {
        src: "/images/campusshift-leaderboard.png",
        alt: "Builders Jam 2026 leaderboard showing CampusShift by Team Xception with 19/20 Campus Relevance and 8/10 Presentation",
        cursiveNote: "Team Xception — 19/20 Campus Relevance & Top Presentation (8/10).",
        stamp: "DEC 2026 · BUILDERS JAM",
        objectPosition: "50% 100%",
        priority: "primary",
        width: 1024,
        height: 480,
      },
    ],
    links: [
      { label: "campusshift.vercel.app", href: "https://campusshift.vercel.app" },
      {
        label: "View Hackathon Thread",
        href: "https://x.com/bukssamuel25/status/2135011432953442695?a=Be4WNgzAmGNzoQuOKp4&s=20",
      },
    ],
  },
  {
    id: "linux-mint-postmortem",
    date: "2026-12-18",
    displayDate: "Dec 2026",
    sortOrder: 15,
    title: "Post-Mortem: Diagnosing a Black-Screen Session Collision on Linux Mint 22.2",
    status: "SHIPPED / COMPLETED",
    summary:
      "Root-cause investigation of a blank-screen login outage on a Dell Latitude E5410 where X11 stayed alive behind a live cursor.",
    contribution:
      "Isolated the LightDM default forcing Cinnamon (colliding with XFCE's light-locker, PolicyKit agents, and WhiteSur-Dark metadata), ruled out Xorg/kernel/disk faults, and locked Session=xfce & XSession=xfce in AccountsService and ~/.dmrc.",
    evidenceTable: [
      {
        layer: "GPU / Xorg",
        artifact: 'grep "(EE)" /var/log/Xorg.0.log.old',
        verdict: "Ruled out (0 errors)",
      },
      {
        layer: "Disk / Cache",
        artifact: "/ 88% (12G free) · ~/.cache 2.8G · apt 60K · /tmp 9.6M",
        verdict: "Ruled out (healthy)",
      },
      {
        layer: "Display Manager",
        artifact: "/etc/lightdm/lightdm.conf.d/70-linuxmint.conf",
        verdict: "Root trigger (forced cinnamon)",
      },
      {
        layer: "Session Collision",
        artifact: "light-locker vs Cinnamon screensaver · PolicyKit · at-spi2 · WhiteSur-Dark",
        verdict: "Caused blank session",
      },
      {
        layer: "USB Side Fault",
        artifact: "lsusb · ID 0e8d:2008 MediaTek Inc. (error -32 / -71)",
        verdict: "Unrelated TTY spam",
      },
      {
        layer: "Resolution",
        artifact: "/var/lib/AccountsService/users/samuel & ~/.dmrc",
        verdict: "Locked Session=xfce",
      },
    ],
    stack: ["Linux Mint 22.2", "X11", "LightDM", "XFCE", "Forensics"],
  },
  {
    id: "refyne-live",
    date: "2026-12-20",
    displayDate: "December 2026",
    sortOrder: 16,
    title: "Refyne",
    status: "SHIPPED / COMPLETED",
    summary: "Retail web application deployed on Cloudflare Pages.",
    contribution: "Live public link only (private repository).",
    stack: ["Cloudflare Pages"],
    links: [{ label: "hellouneemo.com", href: "https://hellouneemo.com/" }],
  },
];

export const EXPLORATION_ITEMS: ExplorationItem[] = [
  {
    id: "builders-jam-2026-certificate",
    title: "Builders Jam 2026 — Certificate",
    period: "Dec 7–19, 2026",
    issuer: "GDG on Campus OAU",
    certificatePdf: "/certificates/Samuel%20Oguntona%20-%20Builders%20Jam%202026%20Certificate.pdf",
    certificatePreview: "/images/builders-jam-2026-certificate.png",
    emberTheme: true,
    status: "LEARNING / PARTICIPATION",
    kind: "Community & Events",
    summary: "Team Xception · CampusShift — GDG on Campus OAU.",
    focus: ["GDG on Campus OAU", "Dec 7–19, 2026", "Team Xception"],
  },
  {
    id: "gdg-oau-hangout-2026",
    title: 'GDG on Campus OAU Hangout',
    period: "Dec 19, 2026",
    location: "OAU, Ile-Ife",
    emberTheme: true,
    status: "LEARNING / PARTICIPATION",
    kind: "Community & Events",
    summary: '"404: Screen Not Found, Let\'s Touch Grass" — end-of-year hangout & showcase.',
    focus: ["GDG on Campus OAU", "Dec 19, 2026", "CampusShift"],
    photos: [
      {
        src: "/images/gdgoau395.jpg",
        alt: "Group shot in front of the GDG on Campus OAU banner",
        cursiveNote: "GDG on Campus OAU — 404: Screen Not Found.",
        stamp: "DEC 19, 2026 · GDG OAU",
        objectPosition: "50% 35%",
        priority: "primary",
        width: 1024,
        height: 682,
      },
      {
        src: "/images/nimi1_22.jpg",
        alt: "Wide community group shot at GDG on Campus OAU hangout",
        cursiveNote: "OAU builders off-screen.",
        stamp: "DEC 19, 2026 · OAU",
        objectPosition: "50% 45%",
        priority: "secondary",
        width: 1024,
        height: 768,
      },
    ],
  },
  {
    id: "startup-grind-ife-2026",
    title: "Startup Grind Ife — Grind & Chill",
    period: "Dec 19, 2026",
    location: "Biological Gardens, OAU",
    emberTheme: true,
    status: "LEARNING / PARTICIPATION",
    kind: "Community & Events",
    summary: "End-of-year meetup for builders and founders.",
    focus: ["Startup Grind Ife", "Dec 19, 2026", "OAU"],
    photos: [
      {
        src: "/images/photo_5852573362863937007_y%20(2).jpg",
        alt: "Outdoor picnic discussion circle at Startup Grind Ife",
        cursiveNote: "Picnic circle at Biological Gardens, OAU.",
        stamp: "DEC 19, 2026 · PICNIC",
        objectPosition: "50% 45%",
        priority: "primary",
        width: 1024,
        height: 768,
      },
      {
        src: "/images/photo_5852573362863936987_y.jpg",
        alt: "Startup Grind Ife group photo outside the venue",
        cursiveNote: "Startup Grind Ife Chapter.",
        stamp: "DEC 19, 2026 · CHAPTER",
        objectPosition: "50% 45%",
        priority: "secondary",
        width: 1024,
        height: 768,
      },
    ],
  },
  {
    id: "synapse-exploration",
    title: "Project SYNAPSE",
    period: "2026",
    status: "EXPERIMENT / RESEARCH",
    kind: "Research & Concepts",
    summary:
      "Multi-model AI environment where models answer independently, critique each other, and revise responses—logging transcripts without forcing artificial consensus.",
    focus: ["OpenRouter", "Model Orchestration", "Disagreement Logging"],
    diagram: "synapse",
  },
  {
    id: "skillprint-jar-model",
    title: "SkillPrint & jar-model research",
    period: "Sep 2026",
    status: "EXPERIMENT / RESEARCH",
    kind: "Research & Concepts",
    summary:
      "Adaptive pre-course assessment concept exploring how to infer what a learner already knows rather than trusting self-ratings, alongside the jar-model paper idea and reconstruction experiment.",
    focus: ["Adaptive Assessment", "Learner Profiles", "AI Evaluation"],
  },
  {
    id: "gaas-note",
    title: "GaaS — Agents & outcomes as a service",
    period: "3 Dec 2026",
    status: "EXPERIMENT / RESEARCH",
    kind: "Research & Concepts",
    summary:
      "Logged an architectural thesis comparing traditional SaaS seats against outcome-oriented agentic services and permission-gated execution.",
    focus: ["Agentic Systems", "Pricing Models", "Human-in-the-loop"],
  },
  {
    id: "aws-cloud-linux",
    title: "AWS Cloud Practitioner & Linux workflow",
    period: "2026 · Ongoing",
    status: "LEARNING / PARTICIPATION",
    kind: "Cloud & Systems",
    summary:
      "Studying AWS Cloud Practitioner Essentials and ThinkCloudly fundamentals (IAM, EC2, S3, VPC, serverless), plus shifting daily coding onto Linux Mint with Muse Code CLI when Codespaces quota ran low.",
    focus: ["AWS IAM / EC2 / S3 / VPC", "Linux Mint", "Muse Code CLI", "Cloudflare"],
    diagram: "cloud",
  },
  {
    id: "ai-safety-security",
    title: "AI safety, evaluation & security fundamentals",
    period: "2026 · Ongoing",
    status: "LEARNING / PARTICIPATION",
    kind: "Cloud & Systems",
    summary:
      "Investigating model reliability, permission boundaries before assistant actions, Row Level Security in PostgreSQL, and where humans must stay involved.",
    focus: ["Permission Gates", "Supabase RLS", "Evaluation"],
  },
  {
    id: "aws-oau-hangout",
    title: "AWS Student Builder Group OAU — December Hangout",
    period: "Dec 2026",
    status: "LEARNING / PARTICIPATION",
    kind: "Community & Events",
    summary:
      "Attended the AWS Student Builder Group December campus hangout at Obafemi Awolowo University, connecting with fellow student builders.",
    focus: ["AWS Student Builders", "OAU Campus", "Community"],
    photos: [
      {
        src: "/images/aws-oau-hangout-1.jpg",
        alt: "AWS Student Builder Group OAU December campus hangout",
        cursiveNote: "AWS Student Builder Group December hangout on OAU campus.",
        stamp: "DEC 2026 · OAU",
        objectPosition: "50% 35%",
        priority: "primary",
        width: 1400,
        height: 788,
      },
      {
        src: "/images/aws-oau-hangout-2.jpg",
        alt: "Student builders at the AWS Student Builder Group OAU December hangout",
        cursiveNote: "Good conversations with fellow student cloud builders.",
        stamp: "DEC 2026 · COMMUNITY",
        objectPosition: "50% 35%",
        priority: "secondary",
        width: 1400,
        height: 788,
      },
    ],
  },
  {
    id: "mlh-acai-community",
    title: "MLH Global Hack Week, ACAI Summit & OAU communities",
    period: "2026",
    status: "LEARNING / PARTICIPATION",
    kind: "Community & Events",
    summary:
      "Participated in MLH Global Hack Week: Agents, the 2026 ACAI Summit (African Climate & AI Community), Build with AI, AWS Student Builder Group OAU, TESSA, ACJ OAU, and completed HP LIFE courses alongside the Digital Training Academy Scholarship.",
    focus: ["MLH Agents", "2026 ACAI Summit", "HP LIFE", "AWS Student Builders"],
  },
  {
    id: "global-africa-seo",
    title: "Global Africa Tech 2027 & SEO Africa",
    period: "Nov – Dec 2026",
    status: "LEARNING / PARTICIPATION",
    kind: "Community & Events",
    summary:
      "Invited to submit a speaker profile for Global Africa Tech 2027 (Algiers, 12–14 Apr 2027) and prepared an application for the December SEO Africa Industry Insight Session.",
    focus: ["Speaker Draft", "Industry Insight", "Community"],
  },
];

export const ENGINEERING_LESSONS: LessonItem[] = [
  {
    id: "lesson-honesty",
    number: "01",
    title: "Ship truth, not premature promises",
    context: "The Middleman Oct 25 audit & payout-hold verification",
    takeaway:
      "Hard-disabling checkout with clear 'Purchases paused' copy and removing unverified 'escrow' claims built a stronger foundation than rushing live payments.",
  },
  {
    id: "lesson-isolation",
    number: "02",
    title: "Isolate environments before testing money or auth",
    context: "Separating Vercel previews from the live Supabase database",
    takeaway:
      "Discovered previews were touching production data, fixed the boundary, and gated Escrow v2 on its own isolated Supabase project.",
  },
  {
    id: "lesson-constraints",
    number: "03",
    title: "Real hardware and quota constraints sharpen design",
    context: "S.A.M.U.E.L. on 4GB RAM & Linux Mint migration",
    takeaway:
      "Running out of Codespaces quota and targeting a 4GB Dell Latitude forced local-first tooling, threaded UI queues, and leaner dependencies.",
  },
  {
    id: "lesson-shipping",
    number: "04",
    title: "Not winning still leaves you with shipped proof",
    context: "Unhook at the Meta Global AI Developer Hackathon",
    takeaway:
      "Nine days of focused solo building produced a public repo, structured JSON-schema extraction, and reusable patterns for handling model uncertainty.",
  },
];
