import React from "react";
import Section from "./ui/Section";
import { PROFILE } from "../data/profile";

// Dated, so they read as a record and not as badges.
const RECOGNITION: { what: string; when: string }[] = [
  { what: "Speaker, Agentic Cloud Day", when: "2026" },
  { what: "Speaker, HarborHack", when: "2025" },
  { what: "Judge, HarborHack", when: "2024" },
  { what: "1st place, HackOps", when: "2024" },
];

export default function About() {
  return (
    <Section id="about" title="About" note="Current work, then the path here">
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-content-muted">
        <p>
          These days, most of my work lives where shipping software meets
          breaking it. Right now I&apos;m running a{" "}
          <a href="/ai-playground" className="link">prompt-injection lab</a>{" "}
          against a chatbot I built, testing how well the usual defenses hold
          up under realistic attack patterns. That work fed into{" "}
          <a href="#llm-audit" className="link">llm-audit</a>, an OWASP LLM
          Top 10 static analyzer I ship on npm for TypeScript and JavaScript
          codebases.
        </p>
        <p>
          By day I&apos;m at <span className="text-content">GDNA</span>, doing
          security review, auth, and IAM for serverless apps on AWS. The
          interesting parts sit on the boundary between feature development
          and security: input validation, auth flows, S3 policies, secrets
          handling, and figuring out where things break when no one&apos;s
          watching.
        </p>
        <p>
          My security path started with the SANS Cyber Academy scholarship,
          which got me the{" "}
          <span className="text-content">GIAC GFACT, GSEC, and GCIH certifications</span>.
          PortSwigger BSCP exam is set for January 2027, then AWS Security
          Specialty (SCS-C03) right after. The focus from here is AI and LLM
          security plus cloud security engineering.
        </p>
        <p>
          Before software: I&apos;m from Spain, six years in commercial
          construction at Coastal Millwork and Supply, from CNC operator to
          design and estimating engineer on 25+ commercial projects, including
          Mt. Pleasant Town Hall and Google&apos;s Charleston office. Studied
          architectural engineering at <span className="text-content">IE University</span>.
        </p>
        <p>
          I am looking for a full time Application Security or AI Security
          Engineer role, mid level or senior, remote in the US or based in
          Charleston. I also take a small number of contract engagements
          through my consultancy,{" "}
          <a
            href="https://www.iberiatechsolutions.com/services"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            IberiaTech Solutions
          </a>
          : fixed scope security reviews for AI built apps. You vibe coded the
          MVP. I make sure it is safe to ship. Email{" "}
          <a href={`mailto:${PROFILE.email}`} className="link">
            {PROFILE.email}
          </a>
          .
        </p>
      </div>

      <h3 className="mt-10 text-[0.9375rem] font-semibold text-content">Talks and recognition</h3>
      <ul className="mt-2 divide-y divide-[var(--border)] border-y border-divider">
        {RECOGNITION.map((r) => (
          <li key={r.what} className="flex items-baseline justify-between gap-4 py-2.5 text-[0.9375rem]">
            <span className="text-content">{r.what}</span>
            <span className="tabular text-sm text-content-subtle">{r.when}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
