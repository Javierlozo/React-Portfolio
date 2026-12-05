import React from "react";
import Image from "next/image";
import photo from "@/src/assets/pictures/Photo-127.webp";
import { FRAME } from "./ui/Section";
import { buttonPrimary, buttonSecondary } from "./ui/button";
import CopyButton from "./ui/CopyButton";
import { PROFILE } from "../data/profile";
import { learningPath } from "../data/learningPath";
import LlmFlowDrawing from "./LlmFlowDrawing";

/**
 * The first screen answers what a recruiter checks in the first ten seconds:
 * who, what role, where, whether they can work here, what they have shipped,
 * and how to reach them. The facts sit in a title-block table so they can be
 * read without reading the paragraph.
 */
const bscp = learningPath.inProgress.find((i) => i.id === "portswigger");

const FACTS: { term: string; detail: React.ReactNode }[] = [
  { term: "Based in", detail: `${PROFILE.location}. Open to remote US roles.` },
  {
    term: "Looking for",
    detail: "Full-time Application Security or AI Security Engineer, mid or senior. Open to founding or first security engineer roles.",
  },
  { term: "Work status", detail: "US work authorized. No sponsorship needed." },
  {
    term: "Certified",
    detail: (
      <>
        GIAC GCIH, GSEC, GFACT.{" "}
        <span className="text-content-subtle">
          {bscp?.meta ? `${bscp.meta.replace("exam", "exam in")}.` : "BSCP in progress."}
        </span>
      </>
    ),
  },
  {
    term: "Shipped",
    detail: (
      <>
        <a href="#llm-audit" className="link">llm-audit</a>, an OWASP LLM Top 10 scanner on npm.
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="drafting-grid pt-28 sm:pt-36">
      <div className={FRAME}>
        <div className="flex items-center gap-4">
          <Image
            src={photo}
            alt="Luis Javier Lozoya"
            width={56}
            height={56}
            priority
            className="h-14 w-14 rounded-full object-cover"
          />
          <p className="text-[0.9375rem] leading-snug text-content-muted">
            {PROFILE.headline}
          </p>
        </div>

        <h1 className="font-display mt-8 text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.03em] text-content sm:text-[4.25rem] lg:text-[5.5rem]">
          Luis Javier Lozoya
          {/* The dot from the LL logo, in its exact orange. Decorative. */}
          <span aria-hidden className="text-accent-400">.</span>
        </h1>

        <div className="mt-10 grid gap-x-16 gap-y-10 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)]">
          <div className="max-w-[36rem]">
            <p className="text-lg leading-relaxed text-content sm:text-xl sm:leading-relaxed">
              I secure AI applications and the AWS systems they run on. I ship
              llm-audit, an OWASP LLM Top 10 scanner on npm. Five years of
              production React and Next.js is why I know where the bugs hide.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={PROFILE.resume} target="_blank" rel="noopener" className={buttonPrimary}>
                Resume (PDF)
              </a>
              <a href={`mailto:${PROFILE.email}`} className={buttonSecondary}>
                Email me
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                LinkedIn
              </a>
            </div>

            <p className="mt-5 flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-content-subtle">
              <span className="text-content">{PROFILE.email}</span>
              <CopyButton
                value={PROFILE.email}
                label="Copy email address"
                className="inline-flex h-8 items-center gap-1.5 rounded px-1.5 text-sm text-content-subtle hover:bg-gray-100 hover:text-content dark:hover:bg-gray-800"
              >
                Copy
              </CopyButton>
            </p>
          </div>

          {/* Title block. Hairline cells like the corner of a drawing sheet. */}
          <dl className="self-start border-t border-gray-900 text-[0.9375rem] dark:border-gray-100">
            {FACTS.map(({ term, detail }) => (
              <div
                key={term}
                className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-divider py-3"
              >
                <dt className="text-content-subtle">{term}</dt>
                <dd className="text-content">{detail}</dd>
              </div>
            ))}
            <div className="pt-3 text-sm text-content-subtle">
              Hiring for a role?{" "}
              <a href="#fit-check" className="link">
                Paste the job description into Fit Check
              </a>{" "}
              for an honest read on the match.
            </div>
          </dl>
        </div>

        <div className="mt-20 pb-20 sm:mt-24 sm:pb-24">
          <h2 className="font-display text-xl font-semibold tracking-tight text-content sm:text-2xl">
            Where LLM apps break
          </h2>
          <p className="mt-2 max-w-[40rem] leading-relaxed text-content-muted">
            Every rule in llm-audit, pinned to the spot in the request path
            where it looks.
          </p>
          <div className="mt-8">
            <LlmFlowDrawing />
          </div>
        </div>
      </div>
    </section>
  );
}
