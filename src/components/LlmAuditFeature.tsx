import React from "react";
import Image from "next/image";
import learnShot from "@/src/assets/pictures/llm-audit-learn.webp";
import LlmAuditTerminalDemo from "./LlmAuditTerminalDemo";
import Section from "./ui/Section";
import { buttonPrimary, buttonSecondary } from "./ui/button";
import CopyButton from "./ui/CopyButton";

const REPO_URL = "https://github.com/Javierlozo/llm-audit";
const NPM_URL = "https://www.npmjs.com/package/llm-audit";
const SITE_URL = "https://llm-audit.luislozoya.com";
const INSTALL = "npm i -D llm-audit";

// What the 12 rules catch, grouped, with the OWASP LLM ID each rule's
// metadata carries (node_modules/llm-audit/rules/*.yaml). The full list
// lives on the llm-audit site.
const CATCHES: { id: string; what: string }[] = [
  { id: "LLM01", what: "Untrusted input in a system prompt, a prompt template, or retrieved context placed in the system role" },
  { id: "LLM02", what: "Hardcoded LLM API keys, and secrets placed in prompt context" },
  { id: "LLM03", what: "Model tool calls dispatched without an allowlist" },
  { id: "LLM08", what: "A system prompt shipped in the client bundle" },
  { id: "LLM10", what: "Model output reaching eval, child_process or dangerouslySetInnerHTML, parsed without a schema, or rendered as unsanitized markdown" },
];

export default function LlmAuditFeature() {
  return (
    <Section id="llm-audit" title="Selected work" note="Flagship, open source, MIT">
      <h3 className="font-display text-[1.75rem] font-semibold leading-tight tracking-tight text-content sm:text-[2rem]">
        llm-audit
      </h3>
      <p className="mt-3 text-lg leading-relaxed text-content-muted">
        Static analysis for TypeScript and JavaScript LLM applications. OWASP
        LLM Top 10 at commit time. It catches the security failure modes AI
        coding assistants quietly introduce, in the TS/JS ecosystem
        Semgrep&apos;s official AI pack does not cover.
      </p>

      <div className="mt-6 flex items-center justify-between gap-3 rounded-lg border border-divider bg-surface-elevated py-1.5 pl-4 pr-1.5">
        <code className="font-mono text-sm text-content">
          <span className="select-none text-content-subtle">$ </span>
          {INSTALL}
        </code>
        <CopyButton
          value={INSTALL}
          label="Copy install command"
          className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-sm text-content-subtle hover:bg-gray-100 hover:text-content dark:hover:bg-gray-800"
        >
          Copy
        </CopyButton>
      </div>

      <h4 className="mt-10 text-[0.9375rem] font-semibold text-content">What it catches</h4>
      <ul className="mt-3 divide-y divide-[var(--border)] border-y border-divider">
        {CATCHES.map((c) => (
          <li key={c.id} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 py-2.5 text-[0.9375rem]">
            <span className="font-mono text-sm text-accent">{c.id}</span>
            <span className="text-content-muted">{c.what}</span>
          </li>
        ))}
      </ul>

      <h4 className="mt-10 text-[0.9375rem] font-semibold text-content">On real code</h4>
      <p className="mt-2 leading-relaxed text-content-muted">
        I ran v0.11 on 21 well-known open-source TypeScript and JavaScript LLM
        apps, chat templates included, and checked every match against the
        source.
      </p>
      <dl className="mt-4 border-t border-gray-900 text-[0.9375rem] dark:border-gray-100">
        {[
          ["Scanned", "21 repos, 29,454 files"],
          ["Matches", "193"],
          ["Confirmed", "78 (40%), in 8 of the 21 repos"],
          ["Missed", "94 of the 115 false positives came from the streaming rule: apps that cancel upstream calls somewhere the rule does not look"],
          ["Installs", "8,195 npm downloads since April 2026"],
        ].map(([term, detail]) => (
          <div key={term} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-b border-divider py-2.5">
            <dt className="text-content-subtle">{term}</dt>
            <dd className="tabular text-content">{detail}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <LlmAuditTerminalDemo />
      </div>

      <h4 className="mt-12 text-[0.9375rem] font-semibold text-content">It also teaches the fix</h4>
      <p className="mt-2 leading-relaxed text-content-muted">
        <code className="font-mono text-[0.875rem] text-content">npx llm-audit learn</code>{" "}
        turns a scan into one lesson per mistake, built from your own code:
        every flagged line, how the attack works, and a fix prompt for your AI
        tool that already lists each place to change. It is a static page.
        Nothing leaves your browser.
      </p>
      <figure className="mt-5">
        <Image
          src={learnShot}
          alt="The llm-audit lessons page for a scan of a sample support bot: 7 mistakes in 9 places, a numbered list of lessons, and lesson 1, Your system prompt ships to the browser, with the flagged lines in ChatBox.tsx highlighted"
          sizes="(min-width: 768px) 704px, 100vw"
          className="h-auto w-full rounded-lg ring-1 ring-black/5 dark:ring-white/10"
        />
        <figcaption className="mt-2 text-sm text-content-subtle">
          The lessons page for a scan of a sample support bot.
        </figcaption>
      </figure>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href={SITE_URL} className={buttonPrimary}>
          See all 12 rules
        </a>
        <a href={REPO_URL} target="_blank" rel="noreferrer noopener" className={buttonSecondary}>
          GitHub
        </a>
        <a href={NPM_URL} target="_blank" rel="noreferrer noopener" className={buttonSecondary}>
          npm
        </a>
      </div>
    </Section>
  );
}
