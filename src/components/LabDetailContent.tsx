"use client";
import React, { useState, useEffect } from "react";
import { containerShell } from "./ui/Section";
import Image from "next/image";
import Link from "next/link";
import ImageLightbox from "./ImageLightbox";
import AuthorBar from "./AuthorBar";
import type { CybersecurityLab } from "../data/labs";
import { LABS, getLabPath } from "../data/labs";

function getAdjacentLabs(currentId: number) {
  const published = LABS.filter((l) => !l.comingSoon);
  const idx = published.findIndex((l) => l.id === currentId);
  return {
    prev: idx > 0 ? published[idx - 1] : null,
    next: idx < published.length - 1 ? published[idx + 1] : null,
  };
}

const sectionHeading = "font-display text-xl font-semibold tracking-tight text-content";

const bodyText = "text-content-muted";

const tint = "rounded-lg bg-accent-50 dark:bg-accent-500/10";

/** Command block. Matches the llm-audit terminal on the home page. */
const codeBlock =
  "m-0 overflow-x-auto rounded-lg bg-[#16171B] p-4 font-mono text-[12px] leading-relaxed text-gray-100 ring-1 ring-black/5 dark:ring-white/10 sm:text-[13px]";

export default function LabDetailContent({ lab }: { lab: CybersecurityLab }) {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt?: string; caption?: string } | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { prev, next } = getAdjacentLabs(lab.id);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const meta = [
    lab.focus && { term: "Focus", detail: lab.focus },
    lab.level && { term: "Level", detail: lab.level },
    lab.date && { term: "Date", detail: lab.date },
    lab.artifacts && { term: "Artifacts", detail: lab.artifacts },
  ].filter(Boolean) as { term: string; detail: string }[];

  return (
    <div className="min-h-screen bg-surface pb-16 pt-28 sm:pt-32">
      <div className={containerShell("feature")}>
        <article className="w-full">
          <Link href="/#security-labs" className="link text-[0.9375rem]">
            All labs
          </Link>

          <header className="mb-10 mt-6">
            {lab.course && <p className="text-[0.9375rem] text-content-subtle">{lab.course}</p>}
            <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-content sm:text-5xl">
              {lab.title}
            </h1>
            {lab.role && <p className="mt-4 text-[0.9375rem] text-content-muted">{lab.role}</p>}

            {meta.length > 0 && (
              <dl className="mt-6 border-t border-divider text-[0.9375rem]">
                {meta.map(({ term, detail }) => (
                  <div key={term} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-divider py-2.5">
                    <dt className="text-content-subtle">{term}</dt>
                    <dd className="tabular text-content">{detail}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-5">
              <Link
                href={`${getLabPath(lab)}/print`}
                className="inline-flex h-9 items-center rounded-md border border-gray-300 px-3 text-sm font-medium text-content transition-colors hover:border-gray-900 hover:text-content dark:border-gray-700 dark:hover:border-gray-300"
              >
                Print command sheet
              </Link>
            </div>
          </header>

          {lab.tldr && lab.tldr.length > 0 && (
            <section className={`mb-10 p-5 ${tint}`}>
              <h2 className="text-[0.9375rem] font-semibold text-content">TL;DR</h2>
              <ul className="mt-2 space-y-1.5">
                {lab.tldr.map((line, idx) => (
                  <li key={idx} className="relative pl-5 text-[0.9375rem] leading-relaxed text-content">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-gray-400" />
                    {line}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {lab.skillsDemonstrated && lab.skillsDemonstrated.length > 0 && (
            <section className="mb-10">
              <h2 className="text-[0.9375rem] font-semibold text-content">Skills demonstrated</h2>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-content-muted">
                {lab.skillsDemonstrated.join(", ")}
              </p>
            </section>
          )}

          <p className="mb-10 border-y border-divider py-3 text-sm text-content-subtle">
            <span className="font-medium text-content-muted">Note. </span>
            Course-provided PCAPs and lab instructions are not shared. Only my own captures and sanitized notes are published.
          </p>

          {lab.whyThisMatters && (
            <section className={`mb-10 p-5 ${tint}`}>
              <h2 className="text-[0.9375rem] font-semibold text-content">Why this matters</h2>
              <p className="mt-2 leading-relaxed text-content">{lab.whyThisMatters}</p>
            </section>
          )}

          <section className="mb-10">
            <h2 className={`${sectionHeading} mb-3`}>Context</h2>
            <p className={`leading-relaxed ${bodyText}`}>{lab.context}</p>
          </section>

          <section className="mb-10">
            <h2 className={`${sectionHeading} mb-3`}>Tools used</h2>
            <p className="text-[0.9375rem] leading-relaxed text-content-muted">{lab.tools.join(", ")}</p>
          </section>

          <section className="mb-10">
            <h2 className={`${sectionHeading} mb-4`}>Steps taken</h2>
            {lab.stepDetails && lab.stepDetails.length > 0 ? (
              <ol className="divide-y divide-[var(--border)] border-y border-divider">
                {lab.stepDetails.map((s, idx) => (
                  <li key={idx} className="space-y-3 py-6">
                    <h3 className="flex gap-3 font-semibold text-content">
                      <span className="tabular w-6 shrink-0 text-content-subtle">{idx + 1}.</span>
                      {s.title}
                    </h3>
                    <div className="space-y-3 pl-9">
                      <p className={`text-[0.9375rem] leading-relaxed ${bodyText}`}>{s.description}</p>
                      {s.command && (
                        <>
                          <pre className={codeBlock}>
                            <code>{s.command.split("\n").map((line, i) => (
                              <React.Fragment key={i}>
                                <span className="select-none text-gray-500">$ </span>{line}{i < s.command!.split("\n").length - 1 ? "\n" : ""}
                              </React.Fragment>
                            ))}</code>
                          </pre>
                          {s.commandBreakdown && (
                            <dl className="space-y-0.5 text-sm text-content-subtle">
                              {s.commandBreakdown.split("\n").map((line, i) => {
                                const [flag, ...desc] = line.split(":");
                                return (
                                  <div key={i} className="flex gap-2">
                                    <dt><code className="font-mono text-[0.8125rem] text-content">{flag.trim()}</code></dt>
                                    {desc.length > 0 && <dd>{desc.join(":").trim()}</dd>}
                                  </div>
                                );
                              })}
                            </dl>
                          )}
                        </>
                      )}
                      {s.screenshot && (
                        <figure>
                          <button
                            type="button"
                            onClick={() => setLightboxImage({ src: s.screenshot!, alt: s.title, caption: s.command ?? s.title })}
                            title="Click to enlarge"
                            aria-label={`Enlarge screenshot: ${s.title}`}
                            className="relative block aspect-video w-full max-w-2xl cursor-zoom-in overflow-hidden rounded-lg text-left ring-1 ring-black/10 transition-opacity hover:opacity-90 dark:ring-white/10"
                          >
                            <Image src={s.screenshot} alt={s.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 672px" className="object-contain" />
                          </button>
                        </figure>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="list-disc space-y-1.5 pl-5 text-[0.9375rem] marker:text-gray-400">
                {lab.steps.map((step, idx) => (
                  <li key={idx} className={bodyText}>{step}</li>
                ))}
              </ul>
            )}
          </section>

          {lab.keyFindings && lab.keyFindings.length > 0 && (
            <section className="mb-10">
              <h2 className={`${sectionHeading} mb-4`}>Key findings</h2>
              <ul className={`space-y-2.5 p-5 ${tint}`}>
                {lab.keyFindings.map((f, idx) => (
                  <li key={idx} className="relative pl-5 text-[0.9375rem] leading-relaxed text-content">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-gray-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mb-10">
            <h2 className={`${sectionHeading} mb-3`}>Outcome and lessons learned</h2>
            <p className={`mb-4 leading-relaxed ${bodyText}`}>{lab.outcome}</p>
            {lab.nextStepsInProduction && (
              <p className="mb-4 leading-relaxed text-content">
                <span className="font-medium">In production. </span>
                <span className="text-content-muted">{lab.nextStepsInProduction}</span>
              </p>
            )}
          </section>

          {lab.securityControlsRelevant && lab.securityControlsRelevant.length > 0 && (
            <section className="mb-10">
              <h2 className={`${sectionHeading} mb-3`}>Security controls relevant</h2>
              <ul className="space-y-2">
                {lab.securityControlsRelevant.map((control, idx) => (
                  <li key={idx} className={`relative pl-5 text-[0.9375rem] leading-relaxed ${bodyText}`}>
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-gray-400" />
                    {control}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {lab.takeaway && lab.takeaway.length > 0 && (
            <section className="mb-10">
              <h2 className={`${sectionHeading} mb-4`}>What I took away from this</h2>
              <div className="space-y-4">
                {lab.takeaway.map((paragraph, idx) => (
                  <p key={idx} className={`leading-relaxed ${bodyText}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          )}

          {lab.reportDownloadLink && (
            <section className="mb-10">
              <a
                href={lab.reportDownloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-md border border-gray-300 px-4 text-[0.9375rem] font-medium text-content transition-colors hover:border-gray-900 hover:text-content dark:border-gray-700 dark:hover:border-gray-300"
              >
                {lab.reportDownloadLabel ?? "Download report"}
              </a>
            </section>
          )}

          {lab.screenshots && lab.screenshots.length > 0 && (
            <section className="mb-10">
              <h2 className={`${sectionHeading} mb-4`}>Evidence gallery</h2>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                {lab.screenshots.map((shot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxImage({ src: shot.src, alt: shot.alt, caption: shot.caption })}
                    title={shot.alt ?? `Screenshot ${idx + 1}`}
                    aria-label={`Enlarge screenshot ${idx + 1}${shot.alt ? `: ${shot.alt}` : ""}`}
                    className="relative aspect-video cursor-zoom-in overflow-hidden rounded-md ring-1 ring-black/10 transition-opacity hover:opacity-80 dark:ring-white/10"
                  >
                    <Image src={shot.src} alt={shot.alt ?? `Screenshot ${idx + 1}`} fill sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 20vw" className="object-cover" />
                    <span className="tabular absolute bottom-1 left-1 rounded bg-black/60 px-1 text-[10px] text-white">
                      {idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {(prev || next) && (
            <nav
              aria-label="More labs"
              className={`mt-12 flex items-stretch gap-4 border-t border-divider pt-8 ${prev && next ? "justify-between" : next ? "justify-end" : "justify-start"}`}
            >
              {prev && (
                <Link
                  href={getLabPath(prev)}
                  className="group flex max-w-[45%] flex-col gap-1 text-left text-content hover:text-content"
                >
                  <span className="text-sm text-content-subtle">Previous lab</span>
                  <span className="text-[0.9375rem] font-medium group-hover:text-accent">{prev.title}</span>
                </Link>
              )}
              {next && (
                <Link
                  href={getLabPath(next)}
                  className="group ml-auto flex max-w-[45%] flex-col gap-1 text-right text-content hover:text-content"
                >
                  <span className="text-sm text-content-subtle">Next lab</span>
                  <span className="text-[0.9375rem] font-medium group-hover:text-accent">{next.title}</span>
                </Link>
              )}
            </nav>
          )}

          <AuthorBar />
        </article>

        <ImageLightbox
          src={lightboxImage?.src ?? ""}
          alt={lightboxImage?.alt}
          caption={lightboxImage?.caption}
          isOpen={!!lightboxImage}
          onClose={() => setLightboxImage(null)}
        />
      </div>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-[4.25rem] right-5 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-surface-elevated text-content-muted transition-colors hover:border-gray-900 hover:text-content dark:border-gray-700 dark:hover:border-gray-300"
          aria-label="Back to top"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        </button>
      )}
    </div>
  );
}
