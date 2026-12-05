import type { Metadata } from "next";
import { buttonPrimary, buttonSecondary } from "../../components/ui/button";
import { containerShell } from "../../components/ui/Section";
import { certTimeline } from "../../data/learningPath";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Now. What I'm working on",
  description:
    "What Luis Javier Lozoya is working on right now. AWS Security Specialty (SCS-C03) and BSCP in progress, llm-audit development, and open to Application Security Engineer roles.",
  keywords: [
    "Application Security Engineer",
    "AWS Security Specialty",
    "SCS-C03",
    "BSCP",
    "llm-audit",
    "AI security",
    "Luis Javier Lozoya",
    "now page",
  ],
  alternates: { canonical: "https://www.luislozoya.com/now" },
  openGraph: {
    title: "Now. What I'm working on",
    description:
      "Current focus: AWS Security Specialty, BSCP, llm-audit, and Application Security Engineer roles.",
    url: "https://www.luislozoya.com/now",
    type: "website",
  },
};

// Update this page when the facts change. The date below is the last edit.
const LAST_UPDATED = "December 2026";

const WORKING_ON = [
  "Shipped ASI Index, a vulnerability index for the AI stack: 431 notices across 100 watched products, classified against the OWASP Agentic Top 10. Website live, iOS app in App Review.",
  "Tuning llm-audit against real code. I ran v0.11 on 21 open-source TypeScript LLM apps: 193 matches, 135 confirmed. 40 of the 58 false positives came from one rule, streams outside a request handler.",
  "Published the Gray Swan Arena write-up: how a live AI sales agent wrote a binding $1 offer, and what it means for teams shipping tool-using agents.",
  "PortSwigger BSCP prep, exam in January 2027. Web pentesting is a skill I keep sharp, not my identity.",
  "Studying for AWS Security Specialty (SCS-C03, target Q1 2027). IAM least-privilege, CloudTrail detection, and Cognito hardening against enumeration.",
  "Passed GIAC GCIH (SEC504) in August 2026. The labs are published here: live PowerShell investigation, RITA beacon detection, Hayabusa log triage, and Nmap discovery.",
];


const sectionHeading = "text-[1.0625rem] font-semibold text-content";

export default function NowPage() {
  return (
    <div className="min-h-screen bg-surface pb-24 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content sm:text-5xl">
          Now
        </h1>
        <p className="mt-3 text-[0.9375rem] text-content-subtle">Updated {LAST_UPDATED}</p>
        <p className="mt-6 text-lg leading-relaxed text-content-muted">
          What I&apos;m working on this month. Software engineer focused on
          application and AI/LLM security, in Charleston, SC, with 5+ years of
          building production software behind me.
        </p>

        <section className="mt-14 border-t border-divider pt-8">
          <h2 className={sectionHeading}>Working on</h2>
          <ul className="mt-4 space-y-4">
            {WORKING_ON.map((item, i) => (
              <li
                key={i}
                className="relative pl-5 text-base leading-relaxed text-content-muted sm:text-[1.0625rem]"
              >
                <span aria-hidden className="absolute left-0 top-[0.75em] h-px w-2.5 bg-gray-400" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 border-t border-divider pt-8">
          <h2 className={sectionHeading}>Certifications</h2>
          <table className="mt-4 w-full text-[0.9375rem]">
            <thead className="sr-only">
              <tr>
                <th scope="col">Certification</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] border-y border-divider">
              {certTimeline.map((c) => (
                <tr key={c.name}>
                  <td className="py-3 pr-4 text-content">{c.name}</td>
                  <td
                    className={`py-3 pr-4 whitespace-nowrap ${
                      c.status === "Passed"
                        ? "text-content"
                        : c.status === "In progress"
                        ? "text-accent"
                        : "text-content-subtle"
                    }`}
                  >
                    {c.status}
                  </td>
                  <td className="tabular py-3 text-right whitespace-nowrap text-content-subtle">
                    {c.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-14 border-t border-divider pt-8">
          <h2 className={sectionHeading}>Open to</h2>
          <p className="mt-3 text-base leading-relaxed text-content-muted sm:text-[1.0625rem]">
            Senior Application Security, Senior Product Security, and AI Security roles.
            Founding or first security engineer roles too. Remote. I reply within 24 hours to hiring managers, founders and recruiters.
          </p>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="https://llm-audit.luislozoya.com" className={buttonPrimary}>
            See llm-audit
          </Link>
          <a
            href="https://github.com/Javierlozo"
            target="_blank"
            rel="noreferrer noopener"
            className={buttonSecondary}
          >
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
