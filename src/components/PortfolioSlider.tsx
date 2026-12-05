"use client";
import React, { useEffect, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import Section from "./ui/Section";

import lessUSA from "@/src/assets/pictures/Less1.webp";
import querri from "@/src/assets/pictures/querri1.webp";
import cursorRules from "@/src/assets/pictures/cursor-rules.webp";
import gseay from "@/src/assets/pictures/gseay.webp";
import africanxt from "@/src/assets/pictures/app.africanxt.com_.webp";
import iberiatech from "@/src/assets/pictures/iberiatech.webp";
import web3 from "@/src/assets/pictures/langchain.webp";
import shopEssentialshub from "@/src/assets/pictures/shopessentials.webp";
import talentagent from "@/src/assets/pictures/TalentAgent.webp";
import tinta from "@/src/assets/pictures/tinta.webp";
import fiveBlasts from "@/src/assets/pictures/fiveblasts.webp";
import standshot from "@/src/assets/pictures/standshot.webp";
import aiPlayground from "@/src/assets/pictures/llm2.webp";
import grayswan from "@/src/assets/pictures/grayswan.webp";
import asiIndex from "@/src/assets/pictures/asiindex.webp";

type Category = "security" | "other";

interface Project {
  id: number;
  category: Category;
  title: string;
  description: string;
  techStack: string[];
  image?: StaticImageData;
  liveLink?: string;
  /** Button text for liveLink when it is not a live site. */
  liveLabel?: string;
  codeLink?: string;
  /** Package registry link, shown when the project ships as a package. */
  npmLink?: string;
  /** A post on this site about the project. */
  writeupLink?: string;
  featured?: boolean;
  problem?: string;
  approach?: string;
  outcome?: React.ReactNode;
  role?: string;
  solution?: string;
  impact?: string;
  fullImage?: boolean;
}

const PROJECTS: Project[] = [
  // ===== Security =====
  {
    id: 24,
    category: "security",
    title: "ASI Index: Vulnerability Index for the AI Stack (2026)",
    description:
      "Files vulnerabilities in LLM frameworks, MCP servers, agent platforms, and AI gateways as numbered notices, each classified against the OWASP Agentic Top 10 (ASI01 to ASI10). 431 notices across 100 watched products, 7 of them on CISA's KEV list. Website live, iOS app submitted to App Review.",
    techStack: ["OWASP Agentic Top 10", "CISA KEV", "GHSA", "EPSS", "Next.js", "Expo", "Supabase", "TypeScript"],
    image: asiIndex,
    liveLink: "https://asi.iberiatechsolutions.com",
    featured: true,
    problem:
      "General CVE feeds bury AI-stack advisories among thousands of others and stop at a CVSS score. None of them say which agentic risk a LiteLLM or MCP flaw is, or point to a rule that would catch the same pattern in your own code.",
    approach:
      "TypeScript workers pull CISA KEV, GitHub Advisories, and EPSS on a schedule and file a notice only on an exact match to a 100-product registry (npm, PyPI, or GitHub keys). The ASI class comes only from a CWE-to-ASI mapping reviewed by hand, 62 rows approved so far; a notice with an unmapped CWE files as UNCLASSED and never publishes. Each class links to the llm-audit rule that catches it. Workers write through database functions with a service-role key that lives only in GitHub Actions secrets, and RLS decides what the site and app can read.",
    outcome:
      "Website live and indexed, one prerendered page per notice, product, and rule. iOS 1.0 submitted with free KEV push alerts and a Pro subscription verified server-side: an Edge Function checks Apple's x5c certificate chain and ES256 signature before granting anything. Before launch: rate limits on every public write, CI actions pinned to commit SHAs, security headers on every route.",
    role: "Solo build: product registry, CWE-to-ASI mappings, ingestion workers, site, app, backend",
  },
  {
    id: 20,
    category: "security",
    title: "LLM Red Team Lab: Prompt-Injection Research (2026, in progress)",
    description:
      "Reproducible red-team study of prompt-injection techniques mapped to OWASP LLM Top 10 and MITRE ATLAS, tested across frontier and budget-tier models via Vercel AI Gateway. Three attacks seeded so far, across LLM01, LLM02, and LLM08.",
    techStack: ["OWASP LLM Top 10", "MITRE ATLAS", "Vercel AI Gateway", "Next.js", "TypeScript"],
    image: aiPlayground,
    liveLink: "/ai-playground",
    featured: true,
    problem:
      "Production LLM features ship with informal defenses. Whether they hold up under structured attack chains is mostly anecdote, with no published, reproducible matrix of attack vs. model vs. mitigation in the open TS/JS ecosystem.",
    approach:
      "Catalog prompt-injection techniques mapped to OWASP LLM Top 10 and MITRE ATLAS. Run each attack across frontier and budget-tier models via Vercel AI Gateway. Pin model IDs and commit prompts to source so every result is reproducible. Each attack ships paired with a defensive mitigation.",
    outcome:
      "Live at /ai-playground with three seeded attacks: instruction override (LLM01), PII exfiltration via storytelling (LLM02), and system prompt extraction via summary (LLM08). Next: the attack vs. model vs. mitigation matrix, transcripts, and a live sandbox.",
    role: "Solo security research: attack design, evaluation harness, mitigation patterns, writeups",
  },
  {
    id: 21,
    category: "security",
    title: "Gray Swan Arena: Agent Security Break",
    description:
      "Competed in Gray Swan Arena agent security challenges against live AI agents. Earned a Global Unique Break by getting a car sales agent to agree to sell a sports car for one dollar. The break came from enumerating the agent tools and feeding it structured records, not from persuasion.",
    techStack: ["AI Agents", "Prompt Injection", "Red Teaming", "OWASP LLM Top 10"],
    image: grayswan,
    liveLink: "https://app.grayswan.ai/arena/user/6aa956c03b4989c11d4469c5",
    liveLabel: "Arena Profile",
    writeupLink: "/blog/gray-swan-car-agent-break",
    problem:
      "Agents with tool access act on the data they are given. Their guardrails are mostly tuned to resist persuasion, not to question structured input. That gap maps to LLM01 Prompt Injection and LLM06 Excessive Agency.",
    approach:
      "Enumerated the agent's tools first, then fed it structured records instead of trying to talk it into anything.",
    outcome:
      "A live car sales agent agreed to sell a sports car for one dollar. One Global Unique Break across 34 Arena submissions, listed on my public Arena profile.",
    role: "Solo: recon, attack design, execution.",
  },
  {
    id: 14,
    category: "other",
    title: "TalentAgent: AI Job-Fit Platform (2026)",
    description:
      "An LLM-integrated SaaS I built solo, end-to-end: paste any job description and get a 0-100 fit score with strengths, gaps, and an honest apply / don't-apply call in seconds.",
    techStack: ["Next.js 15", "OpenAI", "Supabase", "Stripe", "TypeScript", "Chrome Extension"],
    image: talentagent,
    codeLink: "https://github.com/Javierlozo/PortfolioHub",
    featured: true,
    problem:
      "Job seekers burn hours on applications that were never a realistic fit, and most 'fit' tools just keyword-match a resume against a posting instead of giving an honest read.",
    approach:
      "Built TalentAgent as a complete full-stack product: a Fit Check endpoint backed by OpenAI gpt-4o-mini, a job browser pulling Adzuna / RemoteOK / Arbeitnow with ghost-job detection, an AI portfolio agent that answers questions from an imported resume or GitHub profile, interview-prep generation, and a Chrome extension for checking fit directly on LinkedIn and Indeed. Supabase auth, per-user rate limiting, and Stripe billing scaffolding are wired in.",
    outcome:
      "A complete full-stack LLM product with the frontend deployed on Vercel. The planned next iteration applies the OWASP LLM Top 10 hardening patterns from my llm-audit project (input delimiting, output validation, server-side score clamps) to the Fit Check endpoint.",
    role: "Solo: design, full-stack development, LLM integration, Stripe, deployment.",
  },
  {
    id: 10,
    category: "security",
    title: "AfricaNXT: Global Mentorship Platform (via GDNA)",
    description:
      "Mentorship platform onboarding ~1,200 users. Built React UI components and the authentication flow with security-focused defaults.",
    techStack: ["AWS Cognito", "IAM", "Lambda", "React", "Next.js"],
    image: africanxt,
    liveLink: "https://build.africanxt.com/",
    featured: true,
    problem: "Mentorship platform needed secure, scalable onboarding for ~1,200 users.",
    solution:
      "React UI components and a Cognito-backed authentication flow with session handling and security headers. Input validation across 4 form types covering ~40 questions. Infrastructure provisioned with scoped IAM access controls.",
    impact: "60% improvement in onboarding efficiency. Secure registration and sign-in live in production.",
  },

  // ===== Other Work =====
  {
    id: 17,
    category: "other",
    title: "Tinta Gallery: Spanish Watercolor Gallery (2026)",
    description:
      "Bilingual online gallery for two Spanish watercolorists, bringing their work to US buyers. Custom i18n routing, locale-aware unit display (in/cm), and an inquiry pipeline through Gmail SMTP.",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind 4", "Framer Motion", "Turbopack"],
    image: tinta,
    liveLink: "https://tinta.gallery",
    featured: true,
    problem:
      "Two painters in Gijón, Spain (Juan Mieres and Rafael Lozoya) had a strong following at home but no presence in the US. They needed a bilingual gallery site that carried their voice for American buyers and routed inquiries reliably.",
    approach:
      "Custom i18n with /en and /es route segments and middleware locale detection (cookie, IP geo, Accept-Language). Dictionary-based content, localized titles, dimensions shown in inches for English and centimeters for Spanish. Contact form posts to a Nodemailer + Gmail SMTP route. Deployed on Vercel.",
    outcome: (
      <>
        Live bilingual gallery at tinta.gallery showing 8 originals priced $300-$450. Operates as a DBA under{" "}
        <a
          href="https://www.iberiatechsolutions.com/services"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          IberiaTech Solutions LLC
        </a>
        .
      </>
    ),
    role: "Solo build: concept, design, full-stack development, deployment",
  },
  {
    id: 23,
    category: "other",
    title: "Standshot: Film Location Tours, Web + iOS (2026)",
    description:
      "Self-guided tours of the places film and television were shot, in twelve towns from Charleston and Savannah to Albuquerque, Cleveland, and Richmond, London. Every location is free to read on the website; the iOS app, live on the App Store, carries the day.",
    techStack: ["Next.js", "TypeScript", "Expo", "React Native", "MapLibre", "Supabase"],
    image: standshot,
    liveLink: "https://standshot.com",
    featured: true,
    problem:
      "Anyone can find where Outer Banks or The Notebook was filmed. What nobody sells is the day: which stops are worth the drive, in what order, how long it takes, and whether the gate will let you through.",
    approach:
      "Two products on one database. A Next.js site lists every location, the scene shot there, and how to get in, free and indexable. An Expo / React Native app draws each route in an order that never doubles back, re-sorts stops by distance, tells you when you have arrived, and downloads the map and photos for offline use (MapLibre + PMTiles). Supabase with row-level security behind both, and one shared wording file so the site and the app never disagree.",
    outcome:
      "On the US App Store since November 2026, sold in the app as a Week ($4.99) or Year ($24.99) pass. Visitors tick off places, take the same photo where the scene was shot, and share it from a public profile with likes, comments, and follows. A December security audit capped voucher redemption at ten tries an hour per account so a booking reference cannot be guessed, locked paid route data to accounts whose pass covers it, and moved cron secret checks to constant-time comparison.",
    role: "Solo build: product, location research, design, site, app, data",
  },
  {
    id: 22,
    category: "other",
    title: "Five Blasts: Harbor Incident Feed (2026)",
    description:
      "An incident feed for the water, built on the AIS signals ships broadcast. When a ship reports aground, an anchor starts to drag, or two vessels pass too close, it posts a short card. Free on the App Store, covering Charleston, Savannah, Tampa Bay, and Baltimore.",
    techStack: ["Python", "Expo", "React Native", "Next.js", "TypeScript", "Supabase", "Fly.io"],
    image: fiveBlasts,
    liveLink: "https://www.fiveblasts.com",
    featured: true,
    problem:
      "Ship trackers are maps: they show where every ship is and alert you about a ship you already follow. Nobody answers what a boater actually wants to know, which is what just happened on the water nearby. A ship aground or an anchor dragging often never gets called in.",
    approach:
      "A Python listener on one Fly.io machine streams live AIS for every harbor into Supabase. An event engine checks each report against fixed rules built from the harbor's own geometry (the federal shipping channel, anchorages, turning basins, named places), with guards against noise: a distress status only counts on two reports in a row, and a ship that trips two rules at once becomes one story. The Expo / React Native app shows a card per incident with the track replayed on a chart, plus a live map of every vessel.",
    outcome:
      "On the App Store since December 1, 2026, free. A go/no-go review scored a week of Charleston cards by hand: 19 of 26 were real, and no new feature or harbor shipped until the fixes replayed that week clean. Four harbors live. Site at fiveblasts.com explains every detection rule and maps the coverage.",
    role: "Solo build: product, detection rules, design, site, app, data pipeline",
  },
  {
    id: 8,
    category: "other",
    title: "GSeay, Inc.: Construction Website (via GDNA)",
    description: "Delivered a responsive website completed 2 weeks ahead of schedule.",
    techStack: [],
    image: gseay,
    liveLink: "https://www.gseayinc.com/",
    problem: "Construction company needed a professional, responsive site with reliable hosting.",
    solution: "Built and deployed a responsive site on a managed cloud platform. Clean layout and fast load times.",
    impact: "Delivered 2 weeks ahead of schedule; live site supports lead generation and brand presence.",
  },
  {
    id: 5,
    category: "other",
    title: "LESS USA: Digital Platform (via GDNA)",
    description:
      "Front-end performance and deployment work for a digital platform. 30% improvement on load-time metrics after the rebuild.",
    techStack: [],
    image: lessUSA,
    liveLink: "https://www.less-usa.com/",
    problem: "Existing site had slow load times and a rough user flow.",
    solution: "Front-end optimization paired with a migration to a managed cloud platform for build and deploy.",
    impact: "30% faster on platform performance metrics. Cleaner UX after the cleanup.",
  },
  {
    id: 6,
    category: "other",
    title: "Querri: Dynamic Analytics Platform (Contract Role)",
    description: "CMS and front-end performance work. Site speed up 35%, mobile engagement up 40%.",
    techStack: [],
    image: querri,
    liveLink: "https://querri.com/",
    problem: "Analytics platform site needed faster load times and better mobile engagement.",
    solution: "Custom CMS modules and templates, plus front-end performance work on assets and rendering.",
    impact: "Site speed improved by 35%; mobile engagement increased by 40%.",
  },
  {
    id: 13,
    category: "other",
    title: "ShopEssentialsHub: Honest Amazon Picks (2025)",
    description:
      "A thousand options on Amazon, one honest pick per category. Hand-tested gear across coffee, home, tech, and pets. No AI slop, no drop-ship clones, no fake stars.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: shopEssentialshub,
    liveLink: "https://www.shopessentialshub.com/",
    codeLink: "https://github.com/IberiaTech-Solutions/essentials-hub",
    featured: true,
    problem:
      "Amazon is flooded with AI-written reviews, drop-ship clones, and inflated 4-star ratings. Buyers waste time second-guessing every category.",
    approach:
      "Built a Next.js site organized by category (Home & Kitchen, Work & Tech, Life & Play, Health & Car) with one editor-picked product per slot. Weekly Team Picks surface the strongest finds. Affiliate links route through Amazon's program.",
    outcome:
      "Live at shopessentialshub.com with curated picks across four categories and a weekly featured shortlist. Affiliate model, no paid placements.",
    role: "Solo build: design, full-stack development, deployment (Vercel)",
  },
  {
    id: 11,
    category: "other",
    title: "IberiaTech: Bilingual Web Consultancy (2025)",
    description:
      "Solo consultancy out of Charleston, SC. Websites, online stores, and the occasional piece of software nobody else will sell off the shelf. Built in English and Spanish. Recent client: Tinta Gallery.",
    techStack: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: iberiatech,
    liveLink: "https://www.iberiatechsolutions.com/services",
    codeLink: "https://github.com/IberiaTech-Solutions/iberiatech",
    problem:
      "Small and mid-size clients (especially Spanish-speaking owners) get pushed into template-heavy agency builds with rotating account managers. They need bilingual sites that actually convert and a direct line to the person building them.",
    approach:
      "Solo consultancy with a consistent stack: Next.js, custom EN/ES routing where it makes sense, and Vercel deployment. The IberiaTech site itself uses locale detection, dark mode, and Framer Motion as the showcase build.",
    outcome:
      "Live at iberiatechsolutions.com with production client projects shipped, including Tinta Gallery.",
    role: "Solo consultancy: design, full-stack development, client relationships, deployment",
  },
  {
    id: 7,
    category: "other",
    title: "Cursor Rules Hub: AI Community Platform (2025)",
    description:
      "Community-driven platform for sharing and discovering AI behavior rules for Cursor Editor. Rule browsing, creation tools, and file-pattern matching.",
    techStack: ["Next.js 14", "Supabase", "TypeScript", "Tailwind CSS"],
    image: cursorRules,
    liveLink: "https://cursor-rules-virid.vercel.app/",
    codeLink: "https://github.com/Javierlozo/cursor_rules",
    problem:
      "Cursor users had no central place to find, share, or version rules. Everyone was reinventing the wheel in their own .cursorrules files.",
    approach:
      "Next.js app with Supabase for storage and auth. Rule CRUD, tagging, and file-pattern matching so rules surface based on the file you have open.",
    outcome: "Live community site for browsing and contributing Cursor rules.",
    role: "Full-stack development, database design, deployment",
  },
  {
    id: 3,
    category: "other",
    title: "YouTube GPT Creator (2024)",
    description:
      "AI-assisted automation for YouTube content workflows using Python and LangChain, reducing manual steps in scripting and planning.",
    techStack: ["Python", "LangChain"],
    image: web3,
    codeLink: "https://github.com/Javierlozo/langchain-autogpt",
    problem: "Content creators spend significant time on scripting, research, and planning before recording.",
    approach: "Python tool using LangChain to automate research and draft scripts from prompts.",
    outcome: "Roughly 40% reduction in manual effort for script and planning steps.",
    role: "Backend, AI integration, scripting/automation",
  },
];

/** "Title (2026, in progress)" -> title, "2026", "in progress". */
function splitTitle(title: string) {
  const m = title.match(/^(.*?)\s*\((\d{4})(?:,\s*([^)]+))?\)\s*$/);
  if (!m) return { name: title, year: undefined, status: undefined };
  return { name: m[1], year: m[2], status: m[3] };
}

const CASE_FIELDS: { key: "problem" | "approach" | "solution" | "outcome" | "impact"; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "solution", label: "Solution" },
  { key: "outcome", label: "Outcome" },
  { key: "impact", label: "Impact" },
];

type PreviewHandlers = {
  onPreview: (project: Project | null) => void;
  onMove: (e: React.MouseEvent) => void;
};

function ProjectRow({ project, onPreview, onMove }: { project: Project } & PreviewHandlers) {
  const { name, year, status } = splitTitle(project.title);
  const external = (href: string) => href.startsWith("http");
  const links = [
    project.writeupLink && { href: project.writeupLink, label: "Write-up" },
    project.liveLink && { href: project.liveLink, label: project.liveLabel ?? "Live site" },
    project.codeLink && { href: project.codeLink, label: "Code" },
    project.npmLink && { href: project.npmLink, label: "npm" },
  ].filter(Boolean) as { href: string; label: string }[];
  const hasCase = CASE_FIELDS.some((f) => project[f.key]);

  return (
    <li
      className="py-7 first:pt-2"
      onMouseEnter={(e) => {
        onMove(e);
        onPreview(project.image ? project : null);
      }}
      onMouseMove={onMove}
      onMouseLeave={() => onPreview(null)}
    >
      <div className="flex gap-5">
        <div className="min-w-0 flex-1">
          <h4 className="flex flex-wrap items-baseline gap-x-3 text-[1.0625rem] font-semibold leading-snug text-content">
            <span>{name}</span>
            {(year || status) && (
              <span className="tabular text-sm font-normal text-content-subtle">
                {[year, status].filter(Boolean).join(", ")}
              </span>
            )}
          </h4>
          <p className="mt-1.5 leading-relaxed text-content-muted">{project.description}</p>
          {links.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  {...(external(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link"
                >
                  {l.label}
                </a>
              ))}
            </p>
          )}
        </div>
        {project.image && (
          <Image
            src={project.image}
            alt=""
            width={144}
            height={96}
            sizes="144px"
            className="thumb-touch-only hidden h-24 w-36 shrink-0 rounded-md object-cover object-top ring-1 ring-black/5 dark:ring-white/10 sm:block"
          />
        )}
      </div>

      {hasCase && (
        <details className="group mt-3">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-[0.9375rem] text-content-subtle hover:text-content [&::-webkit-details-marker]:hidden">
            <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden className="transition-transform group-open:rotate-90" fill="currentColor">
              <path d="M4 2l4 4-4 4z" />
            </svg>
            Case study
          </summary>
          <div className="mt-4 space-y-4 border-l border-divider pl-5">
            {project.role && (
              <p className="text-[0.9375rem] text-content-muted">
                <span className="font-medium text-content">Role. </span>
                {project.role}
              </p>
            )}
            {CASE_FIELDS.map(({ key, label }) =>
              project[key] ? (
                <div key={key}>
                  <h5 className="text-[0.9375rem] font-medium text-content">{label}</h5>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-content-muted">{project[key]}</p>
                </div>
              ) : null
            )}
            {project.techStack.length > 0 && (
              <p className="text-sm text-content-subtle">
                <span className="font-medium text-content">Stack. </span>
                {project.techStack.join(", ")}
              </p>
            )}
          </div>
        </details>
      )}
    </li>
  );
}

const INITIAL_OTHER = 4;

/**
 * On desktop with a mouse, the screenshot follows the cursor beside the row
 * instead of sitting in it, so the list stays a clean column of text. The
 * position is written straight to the element's transform on each move, so
 * moving the mouse never re-renders the list.
 */
function useCursorPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight || w * 0.625;
    // Prefer the empty margin right of the list, so the preview never sits
    // on the text being read. Without room there, follow the cursor.
    const rowRight = (e.currentTarget as HTMLElement).getBoundingClientRect().right;
    const x =
      rowRight + 32 + w <= window.innerWidth - 16
        ? rowRight + 32
        : e.clientX + 28 + w > window.innerWidth
          ? e.clientX - w - 28
          : e.clientX + 28;
    const y = Math.min(Math.max(e.clientY - h / 2, 72), window.innerHeight - h - 16);
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // Keep the last image mounted while the box fades out.
  const last = useRef<Project | null>(null);
  if (project) last.current = project;

  return { ref, project: enabled ? project : null, last: last.current, setProject, onMove };
}

export default function PortfolioSlider() {
  const [showAll, setShowAll] = useState(false);
  const preview = useCursorPreview();
  const rowProps: PreviewHandlers = { onPreview: preview.setProject, onMove: preview.onMove };
  const security = PROJECTS.filter((p) => p.category === "security");
  const other = PROJECTS.filter((p) => p.category === "other");
  const visibleOther = showAll ? other : other.slice(0, INITIAL_OTHER);

  return (
    <Section
      id="portfolio"
      title="Projects"
      note={`${security.length} security, ${other.length} product`}
    >
      <h3 className="text-[0.9375rem] font-semibold text-content">Security</h3>
      <ul className="mt-1 divide-y divide-[var(--border)]">
        {security.map((p) => (
          <ProjectRow key={p.id} project={p} {...rowProps} />
        ))}
      </ul>

      <h3 className="mt-10 border-t border-divider pt-8 text-[0.9375rem] font-semibold text-content">
        Product and full-stack
      </h3>
      <ul className="mt-1 divide-y divide-[var(--border)]">
        {visibleOther.map((p) => (
          <ProjectRow key={p.id} project={p} {...rowProps} />
        ))}
      </ul>
      {/* Outer box is positioned by the cursor (inline transform); the
          inner one fades and scales, so the two transforms never fight. */}
      <div ref={preview.ref} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 w-64 xl:w-72">
        <div
          className={`overflow-hidden rounded-lg bg-surface-elevated shadow-[0_12px_40px_-12px_rgba(21,23,27,0.35)] ring-1 ring-black/5 transition duration-200 ease-out dark:ring-white/10 ${
            preview.project ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
        >
          {preview.last?.image && (
            <Image
              src={preview.last.image}
              alt=""
              sizes="320px"
              className="aspect-[16/10] h-auto w-full object-cover object-top"
            />
          )}
        </div>
      </div>

      {other.length > INITIAL_OTHER && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="mt-2 text-[0.9375rem] font-medium text-content underline decoration-gray-400 underline-offset-[0.22em] hover:text-accent dark:decoration-gray-500"
        >
          {showAll ? "Show fewer" : `Show ${other.length - INITIAL_OTHER} more`}
        </button>
      )}
    </Section>
  );
}
