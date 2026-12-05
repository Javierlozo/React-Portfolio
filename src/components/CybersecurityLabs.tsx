"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Section from "./ui/Section";
import {
  LABS,
  getLabPath,
  getLabDomain,
  LAB_DOMAINS,
  LAB_DOMAIN_SHORT,
  type LabDomain,
} from "../data/labs";
import { BLOG_METADATA } from "../data/blog";
import { NOTES_REPOS } from "../data/notes";

const FEATURED_COUNT = 6;

const FEATURED_SLUG_ORDER = [
  "vpc-flow-logs",
  "wireshark-packet-analysis",
  "web-app-exploitation",
  "tcpdump-traffic-analysis",
  "password-auditing",
  "ids-snort3-zeek",
];

export default function CybersecurityLabs() {
  const allCompletedLabs = LABS.filter((l) => !l.comingSoon);
  const activeNotes = NOTES_REPOS.filter((r) => r.status === "in-progress");

  // Count labs per domain and keep only domains that actually have labs.
  const domainCounts = LAB_DOMAINS.map((domain) => ({
    domain,
    count: allCompletedLabs.filter((l) => getLabDomain(l) === domain).length,
  })).filter((d) => d.count > 0);

  const [activeDomain, setActiveDomain] = useState<LabDomain>(
    domainCounts[0]?.domain ?? LAB_DOMAINS[0]
  );
  const [showAllLabs, setShowAllLabs] = useState(false);

  const completedLabs = allCompletedLabs
    .filter((l) => getLabDomain(l) === activeDomain)
    .slice()
    .sort((a, b) => {
      const aIdx = FEATURED_SLUG_ORDER.indexOf(a.slug);
      const bIdx = FEATURED_SLUG_ORDER.indexOf(b.slug);
      const aRank = aIdx === -1 ? Number.MAX_SAFE_INTEGER : aIdx;
      const bRank = bIdx === -1 ? Number.MAX_SAFE_INTEGER : bIdx;
      if (aRank !== bRank) return aRank - bRank;
      const aDate = BLOG_METADATA[a.slug]?.date ?? "";
      const bDate = BLOG_METADATA[b.slug]?.date ?? "";
      return bDate.localeCompare(aDate);
    });
  const visibleLabs = showAllLabs ? completedLabs : completedLabs.slice(0, FEATURED_COUNT);
  const hasMoreLabs = completedLabs.length > FEATURED_COUNT;

  return (
    <Section
      id="security-labs"
      title="Labs"
      note={`${allCompletedLabs.length} write-ups from SANS Cyber Academy`}
    >
      <p className="leading-relaxed text-content-muted">
        Hands-on labs with real captures and full write-ups. Each one leads
        with the numbers and the finding, then the technique, then why it
        matters for application security.
      </p>

      <div role="group" aria-label="Filter labs by domain" className="mt-6 flex flex-wrap gap-2">
        {domainCounts.map(({ domain, count }) => {
          const isActive = activeDomain === domain;
          return (
            <button
              key={domain}
              type="button"
              onClick={() => {
                setActiveDomain(domain);
                setShowAllLabs(false);
              }}
              aria-pressed={isActive}
              title={domain}
              className={`inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm transition-colors ${
                isActive
                  ? "border-gray-900 bg-gray-900 text-white dark:border-gray-100 dark:bg-gray-100 dark:text-gray-900"
                  : "border-gray-300 text-content-muted hover:border-gray-500 hover:text-content dark:border-gray-700 dark:hover:border-gray-500"
              }`}
            >
              {LAB_DOMAIN_SHORT[domain]}
              <span className="tabular opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-6 divide-y divide-[var(--border)] border-y border-divider">
        {visibleLabs.map((lab) => (
          <li key={lab.id}>
            <Link
              href={getLabPath(lab)}
              className="group block py-4 text-content hover:text-content"
            >
              <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-medium group-hover:text-accent">{lab.title}</span>
                {lab.focus && <span className="text-sm text-content-subtle">{lab.focus}</span>}
              </span>
              <span className="mt-1 text-[0.9375rem] leading-relaxed text-content-muted line-clamp-3">
                {lab.summary}
              </span>
              {lab.tools.length > 0 && (
                <span className="mt-1.5 block text-sm text-content-subtle">
                  {lab.tools.slice(0, 5).join(", ")}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
        {hasMoreLabs && (
          <button
            type="button"
            onClick={() => setShowAllLabs((v) => !v)}
            aria-expanded={showAllLabs}
            className="font-medium text-content underline decoration-gray-400 underline-offset-[0.22em] hover:text-accent dark:decoration-gray-500"
          >
            {showAllLabs ? "Show fewer" : `Show all ${completedLabs.length}`}
          </button>
        )}
        <Link href="/labs/cheatsheet" className="link">
          SEC401 command cheatsheet
        </Link>
        <Link href="/labs/gcih-index" className="link">
          GCIH exam index
        </Link>
      </p>

      <div id="appsec-notes" className="mt-12 scroll-mt-24">
        <h3 className="text-[0.9375rem] font-semibold text-content">AppSec notes</h3>
        <p className="mt-1 text-[0.9375rem] leading-relaxed text-content-muted">
          Public notes from every security course I take, in my own words.
        </p>
        <ul className="mt-4 space-y-3">
          {activeNotes.map((repo) => (
            <li key={repo.slug}>
              <Link href={`/notes/${repo.repoName}`} className="group flex items-center gap-3 text-content hover:text-content">
                <Image
                  src={repo.logoUrl}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 rounded object-contain"
                />
                <span className="min-w-0">
                  <span className="block text-[0.9375rem] font-medium group-hover:text-accent">{repo.name}</span>
                  <span className="block text-sm text-content-subtle">{repo.cert}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/notes" className="link mt-4 inline-block text-[0.9375rem]">
          Browse all notes
        </Link>
      </div>
    </Section>
  );
}
