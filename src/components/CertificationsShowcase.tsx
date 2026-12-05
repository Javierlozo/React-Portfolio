import React from "react";
import Image, { StaticImageData } from "next/image";
import Section from "./ui/Section";
import { learningPath } from "@/src/data/learningPath";

import gcih from "@/src/assets/certifications/GCIH.webp";
import gsec from "@/src/assets/certifications/GSEC.webp";
import gfact from "@/src/assets/certifications/GFACT.webp";
import sysadmin from "@/src/assets/certifications/system-admin.webp";
import introAi from "@/src/assets/certifications/Coursera.webp";

interface Cert {
  title: string;
  full: string;
  issuer: string;
  date: string;
  image?: StaticImageData;
  verifyLink?: string;
}

// Verifiable first. A recruiter can click through to Credly and confirm.
const CERTS: Cert[] = [
  {
    title: "GIAC GCIH",
    full: "Certified Incident Handler",
    issuer: "SANS Institute",
    date: "Aug 2026",
    image: gcih,
    verifyLink: "https://www.credly.com/badges/b85c093f-9c9c-4ee1-84b7-d7c352517bce",
  },
  {
    title: "GIAC GSEC",
    full: "Security Essentials",
    issuer: "SANS Institute",
    date: "Apr 2026",
    image: gsec,
    verifyLink: "https://www.credly.com/badges/a2483986-24fe-47ec-8c33-b4350fef966f",
  },
  {
    title: "GIAC GFACT",
    full: "Foundational Cybersecurity Technologies",
    issuer: "SANS Institute",
    date: "Jan 2026",
    image: gfact,
    verifyLink: "https://www.credly.com/badges/e82ec125-f253-430a-9daa-b0146f3b056b",
  },
  {
    title: "Cybersecurity / SysAdmin",
    full: "Certificate",
    issuer: "Purdue / Ivy Tech",
    date: "2023",
    image: sysadmin,
  },
  {
    title: "Intro to AI",
    full: "Certificate",
    issuer: "Google (Coursera)",
    date: "2025",
    image: introAi,
    verifyLink: "https://coursera.org/verify/3NAKSPQSW0GC",
  },
];

function formatLastUpdated(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function CertificationsShowcase() {
  return (
    <Section id="certifications" title="Credentials" note={`Updated ${formatLastUpdated(learningPath.lastUpdated)}`}>
      <ul className="divide-y divide-[var(--border)] border-b border-divider">
        {CERTS.map((cert) => (
          <li key={cert.title} className="flex items-center gap-4 py-3.5">
            {cert.image ? (
              <Image src={cert.image} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded object-cover" />
            ) : (
              <span aria-hidden className="h-10 w-10 shrink-0 rounded bg-gray-100 dark:bg-gray-800" />
            )}
            <div className="min-w-0 flex-1">
              <p className="font-medium text-content">
                {cert.title} <span className="font-normal text-content-muted">{cert.full}</span>
              </p>
              <p className="text-sm text-content-subtle">
                {cert.issuer}, {cert.date}
              </p>
            </div>
            {cert.verifyLink && (
              <a
                href={cert.verifyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="link shrink-0 text-[0.9375rem]"
                aria-label={`Verify ${cert.title} on Credly`}
              >
                Verify
              </a>
            )}
          </li>
        ))}
      </ul>

      <h3 className="mt-8 text-[0.9375rem] font-semibold text-content">In progress</h3>
      <ul className="mt-2 space-y-2">
        {learningPath.inProgress.map(({ id, label, meta, progress }) => (
          <li key={id} className="flex flex-wrap items-baseline justify-between gap-x-4 text-[0.9375rem]">
            <span className="text-content">
              {label}
              {meta && <span className="text-content-subtle">, {meta}</span>}
            </span>
            {progress && (
              <span className="tabular text-sm text-content-subtle">
                {progress.current} of {progress.total} {progress.unit}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
