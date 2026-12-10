import { FolderKanban, GraduationCap, Layers, Route, ShieldCheck, Target, type LucideIcon } from "lucide-react";

export const GH = "https://github.com/JLMayoMMCM";
const ISSA = "Information Systems Student Association – MMCM";

export const contact: [string, string][] = [
  ["GitHub", GH],
  ["LinkedIn", "https://www.linkedin.com/in/jmayommcm"],
  ["Email", "mailto:jlmayo@mcm.edu.ph"],
];

export const roles = ["Web Developer", "Systems Integrator", "Programmer", "Business Analyst"];

// highlights: shown in the project's detail modal. KorPhil/CloudCampus/FluxTrack restate the card text
// (their READMEs are private or SRS-only); Open_YTDLP, Go-Job and the Rizal essay come from their public READMEs.
export type Project = {
  id: string; name: string; year: string; text: string; tags: string[];
  highlights: string[]; team?: string;
};

export const projects: Project[] = [
  {
    id: "prj-01", name: "KorPhil–TESDA Accounting", year: "2026",
    text: "Accounting dashboard for a training center, built on top of their existing Google Sheets. Generates disbursement and collection sheets from templates, lets staff define KPIs from any sheet column, and adds an audit trail. Shipped iteratively from MVP to a v2 stack migration.",
    tags: ["TypeScript", "Next.js", "Google Sheets API", "Python", "Vercel"],
    highlights: [
      "Builds on the training center's existing Google Sheets instead of replacing them",
      "Generates disbursement and collection sheets from templates",
      "Lets staff define KPIs from any sheet column",
      "Keeps an audit trail of changes",
      "Shipped iteratively, from MVP to a v2 stack migration",
    ],
  },
  {
    id: "prj-02", name: "CloudCampus", year: "2026 · Capstone",
    text: "Website and management portal for a student organization: officers, members, events, blogs and resources. JWT sessions with role-based access, PostgreSQL on AWS RDS, and file storage on S3 through pre-signed URLs with a least-privilege IAM policy.",
    tags: ["Next.js", "PostgreSQL", "AWS RDS", "S3", "IAM"],
    highlights: [
      "Portal for officers, members, events, blogs and resources",
      "JWT sessions with role-based access",
      "PostgreSQL hosted on AWS RDS",
      "File storage on S3 through pre-signed URLs",
      "Least-privilege IAM policy for storage access",
    ],
  },
  {
    id: "prj-03", name: "FluxTrack", year: "2026 · Capstone",
    text: "Faculty attendance and room-utilization system. Separate portals for faculty, checkers, guards, facilities and HR; check-in with photo proof, extension and dispute workflows, payroll-period locking, push notifications and scheduled jobs. Built from a full SRS using Design Science Research.",
    tags: ["Django REST", "Next.js PWA", "MySQL", "AWS", "Microsoft Entra ID"],
    highlights: [
      "Separate portals for faculty, checkers, guards, facilities and HR",
      "Check-in with photo proof",
      "Extension and dispute workflows, with payroll-period locking",
      "Push notifications and scheduled background jobs",
      "Specified first in a full SRS using Design Science Research",
    ],
  },
  {
    id: "prj-04", name: "Open_YTDLP", year: "2026",
    text: "Local web app for saving video or audio from any yt-dlp-supported site. The server only resolves formats and proxies bytes; merging and transcoding run entirely in the browser with ffmpeg.wasm.",
    tags: ["Next.js", "TypeScript", "shadcn/ui", "ffmpeg.wasm"],
    highlights: [
      "Server routes only probe formats and resolve direct URLs through yt-dlp; a streaming proxy pipes the bytes",
      "Merging and audio transcoding run in a Web Worker with ffmpeg.wasm",
      "Save As opens on click via the File System Access API, with a normal download fallback in other browsers",
      "Video + audio, video only or audio only, each with resolution and bitrate choices",
      "Deploys to Netlify with a custom build plugin that fetches the Linux yt-dlp binary",
    ],
  },
  {
    id: "prj-05", name: "Go-Job", year: "2025",
    text: "Job board connecting job seekers and employers, with company postings, applications, authentication and email notifications.",
    tags: ["Next.js", "JavaScript", "Supabase", "PostgreSQL", "Nodemailer"],
    highlights: [
      "Job seekers: profile with photo and resume upload, search and filters, recommendations, saved jobs and application tracking",
      "Employers: company profile, job posting management, applicant lists with resumes, posting history",
      "Company follows and ratings, with notifications on both sides",
      "Sign-in with JWT and bcrypt; email through Nodemailer",
      "PDF resume generation and viewing with react-pdf",
    ],
    team: "Team of 3 (with Christopher Jacob Ong and Sebastian Vidal)",
  },
  {
    id: "prj-06", name: "The Making of a National Hero", year: "2026",
    text: "Interactive essay on José Rizal's character development with IEEE-style linked citations. Statically exported and deployed to GitHub Pages through a GitHub Actions workflow.",
    tags: ["Next.js", "Tailwind", "Framer Motion", "GitHub Actions"],
    highlights: [
      "Seven-part essay with a full IEEE reference list",
      "In-text citation markers with hover tooltips that link to their sources",
      "Flip cards, tabs, a clickable timeline, a strengths/shortcomings toggle, an evolution stepper and an accordion",
      "5-question scored quiz with instant feedback",
      "Scroll-spy nav, reading progress, persistent light/dark theme; static export to GitHub Pages via Actions",
    ],
  },
];

export const otherBuilds: { id: string; name: string; tech: string }[] = [
  { id: "prj-07", name: "Procedural aircraft models for a Hearts of Iron IV mod, generated and accuracy-audited with Blender Python", tech: "Python · Blender" },
  { id: "prj-08", name: "Magazine-reload submod for RimWorld Combat Extended", tech: "C#" },
  { id: "prj-09", name: "Rental kiosk and rental management apps", tech: "C# · T-SQL" },
  { id: "prj-10", name: "Order-tracking system for a local business", tech: "Java" },
  { id: "prj-11", name: "ExplorePH Tours landing page", tech: "HTML · CSS" },
];

const nameOf = Object.fromEntries([...projects, ...otherBuilds].map((p) => [p.id, p.name]));
export const projectName = (id: string) => nameOf[id] ?? id;

// Role -> scope + evidence (project ids or plain text).
export const capabilities: { role: string; scope: string; evidence: string[] }[] = [
  { role: "Web Developer", scope: "Full-stack web apps from schema to deployment", evidence: ["prj-02", "prj-05", "prj-01"] },
  { role: "Systems Integrator", scope: "Connecting new systems to the tools and identity an organization already runs", evidence: ["TESDA Region XI internship", "prj-01", "prj-03"] },
  { role: "Programmer", scope: "Desktop apps, scripting and game mods across C#, Java and Python", evidence: ["prj-09", "prj-10", "prj-07"] },
  { role: "Business Analyst", scope: "Requirements, process mapping and KPIs before any code", evidence: ["FluxTrack SRS (Design Science Research)", "KPI definitions for KorPhil", "Google Project Initiation"] },
];

// Ordered earliest -> latest by first use.
export const stacks: { title: string; formula: string[]; used: string[] }[] = [
  { title: "Classic", formula: ["HTML", "CSS", "JavaScript"], used: ["prj-11"] },
  { title: "Desktop Classic", formula: ["C#", ".NET", "T-SQL"], used: ["prj-09"] },
  { title: "Core Java", formula: ["Java"], used: ["prj-10"] },
  { title: "BaaS Express", formula: ["Next.js", "JavaScript", "Supabase", "PostgreSQL", "Nodemailer"], used: ["prj-05"] },
  { title: "Cloud-Native Full-Stack", formula: ["Next.js", "TypeScript", "PostgreSQL", "AWS RDS · S3 · IAM", "Vercel"], used: ["prj-02"] },
  { title: "Sheets-as-Backend", formula: ["Next.js", "Google Sheets API", "Python", "Vercel"], used: ["prj-01"] },
  { title: "Decoupled Enterprise", formula: ["Django REST", "Next.js PWA", "MySQL", "AWS", "Entra ID"], used: ["prj-03"] },
  { title: "Static Edge", formula: ["Next.js export", "Tailwind", "Framer Motion", "GitHub Actions"], used: ["prj-06"] },
  { title: "Browser-Native", formula: ["Next.js", "shadcn/ui", "ffmpeg.wasm"], used: ["prj-04"] },
  { title: "Automation & Modding", formula: ["Python", "Blender API", "C#"], used: ["prj-07", "prj-08"] },
];

// Grouped by organization; roles latest first, so a ladder reads as a progression.
export const experience: { org: string; code: string; kind: string; roles: { title: string; when: string; note?: string }[] }[] = [
  {
    org: "TESDA Region XI", code: "TESDA", kind: "Internship · Hybrid",
    roles: [{ title: "System Integrator (Intern)", when: "Aug 2026 – Dec 2026" }],
  },
  {
    org: "Amazon Learner's Club – MMCM", code: "ALC", kind: "Student organization",
    roles: [{ title: "Vice President", when: "Mar 2026 – Dec 2026" }],
  },
  {
    org: ISSA, code: "ISSA", kind: "Student organization · 3 terms",
    roles: [
      { title: "President", when: "Aug 2025 – Aug 2026", note: "Led 15 officers and 100+ members" },
      { title: "Vice President, External Affairs", when: "Aug 2024 – Aug 2025" },
      { title: "Vice President", when: "Aug 2023 – Aug 2024" },
    ],
  },
];

// verify: credential URL (Credly etc.); tiles show a "Verify" link only when set.
// image: file name in public/badges/ (e.g. "aws-ai-practitioner.png"); without it a generated emblem is drawn.
export const credentials: { title: string; issuer: string; code: string; year: string; verify?: string; image?: string }[] = [
  { title: "AWS Certified AI Practitioner", issuer: "Amazon Web Services", code: "AWS", year: "2026" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco", code: "CSCO", year: "2026" },
  { title: "AWS Academy Graduate – Cloud Architecting", issuer: "Amazon Web Services", code: "AWS", year: "2025" },
  { title: "AWS Academy Graduate – Generative AI Foundations", issuer: "Amazon Web Services", code: "AWS", year: "2025" },
  { title: "AWS Academy Graduate – Cloud Foundations", issuer: "Amazon Web Services", code: "AWS", year: "2025" },
  { title: "Project Initiation: Starting a Successful Project", issuer: "Google", code: "GOOG", year: "2025" },
  { title: "Introduction to IoT", issuer: "Cisco", code: "CSCO", year: "2025" },
  { title: "MOS: Excel Associate (Office 2019)", issuer: "Microsoft", code: "MSFT", year: "2023" },
  { title: "MOS: Word Associate (Office 2019)", issuer: "Microsoft", code: "MSFT", year: "2023" },
];

export const sections: { id: string; code: string; mono: string; title: string; Icon: LucideIcon }[] = [
  { id: "capabilities", code: "01", mono: "Capability matrix", title: "What I do", Icon: Target },
  { id: "work", code: "02", mono: "Field records", title: "Selected work", Icon: FolderKanban },
  { id: "stacks", code: "03", mono: "Loadouts", title: "Tech stacks", Icon: Layers },
  { id: "experience", code: "04", mono: "Service log", title: "Experience", Icon: Route },
  { id: "credentials", code: "05", mono: "Clearances", title: "Certifications & badges", Icon: ShieldCheck },
  { id: "education", code: "06", mono: "Training", title: "Education", Icon: GraduationCap },
];
