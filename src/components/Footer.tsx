import React from "react";
import Link from "next/link";
import { FRAME } from "./ui/Section";
import { PROFILE, formatMonthYear } from "../data/profile";

/**
 * The footer is a title block, the boxed corner of an architectural drawing
 * sheet that says who drew it, what it is, and which revision you hold. Luis
 * trained and worked in architecture before software, so this is the one
 * place the site says so in form instead of words.
 */

const cell = "border-divider p-4 sm:p-5";
const label = "text-xs text-content-subtle";
const linkCls = "text-content-muted hover:text-content";

const SITE: { label: string; href: string }[] = [
  { label: "Work", href: "/#llm-audit" },
  { label: "Experience", href: "/#experience" },
  { label: "Labs", href: "/#security-labs" },
  { label: "Blog", href: "/blog" },
  { label: "Notes", href: "/notes" },
  { label: "Now", href: "/now" },
  { label: "Red Team Lab", href: "/ai-playground" },
  { label: "Privacy", href: "/privacy" },
];

/** North arrow and a scale bar, the marks every plan sheet carries. */
function SheetMarks() {
  return (
    <svg viewBox="0 0 96 30" width="96" height="30" aria-hidden className="text-content">
      {/* North arrow */}
      <circle cx="11" cy="15" r="9" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M11 6.5 L14.5 18 L11 15.5 L7.5 18 Z" fill="currentColor" />
      <text x="11" y="28.5" textAnchor="middle" fontSize="6" fill="currentColor">N</text>
      {/* Scale bar: alternating filled and open segments */}
      <g transform="translate(30 11)">
        <rect x="0" y="0" width="16" height="4" fill="currentColor" />
        <rect x="16" y="0" width="16" height="4" fill="none" stroke="currentColor" strokeWidth="1" />
        <rect x="32" y="0" width="16" height="4" fill="currentColor" />
        <rect x="48" y="0" width="16" height="4" fill="none" stroke="currentColor" strokeWidth="1" />
        <text x="0" y="13" fontSize="6" fill="currentColor">0</text>
        <text x="64" y="13" fontSize="6" textAnchor="end" fill="currentColor">NTS</text>
      </g>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="pb-10 pt-4">
      <div className={FRAME}>
        <div className="grid border border-gray-900 text-[0.9375rem] dark:border-gray-500 md:grid-cols-[1.25fr_1.35fr_1.1fr_0.75fr]">
          <div className={`${cell} border-b md:border-b-0 md:border-r`}>
            <p className={label}>Drawn by</p>
            <p className="font-display mt-1 text-lg font-semibold leading-tight tracking-tight text-content">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-content-muted">Application Security Engineer</p>
            <p className="text-content-muted">{PROFILE.location}</p>
          </div>

          <div className={`${cell} border-b md:border-b-0 md:border-r`}>
            <p className={label}>Contact</p>
            <ul className="mt-1 space-y-0.5">
              <li>
                <a href={`mailto:${PROFILE.email}`} className={`${linkCls} break-words`}>
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className={linkCls}>GitHub</a>
              </li>
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>LinkedIn</a>
              </li>
              <li>
                <a href={PROFILE.resume} target="_blank" rel="noopener" className={linkCls}>Resume (PDF)</a>
              </li>
            </ul>
          </div>

          <nav aria-label="Site" className={`${cell} border-b md:border-b-0 md:border-r`}>
            <p className={label}>Sheets</p>
            <ul className="mt-1 grid grid-cols-2 gap-x-4 gap-y-0.5">
              {SITE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`${cell} flex flex-col justify-between gap-4`}>
            <div>
              <p className={label}>Revision</p>
              <p className="mt-1 text-content">
                <time dateTime={PROFILE.updated}>{formatMonthYear(PROFILE.updated)}</time>
              </p>
            </div>
            <div>
              <p className={label}>Feed</p>
              <a href="/feed.xml" className={linkCls}>RSS</a>
            </div>
            <div className="flex items-end justify-between gap-3">
              <p className="whitespace-nowrap text-xs text-content-subtle">© {year}</p>
              <SheetMarks />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
