import { containerShell } from "../../components/ui/Section";
import { ATTACKS } from "@/src/data/attacks";
import { MODELS } from "@/src/data/models";
import { OWASP_CATEGORY_NAMES } from "@/src/data/attacks/types";

export default function AiPlaygroundPage() {
  const categoryCoverage = new Set(ATTACKS.map((a) => a.owaspCategory)).size;

  // Facts as a title block, the same table the home page hero uses.
  const facts: { term: string; detail: React.ReactNode }[] = [
    { term: "Attacks", detail: ATTACKS.length },
    { term: "OWASP categories", detail: `${categoryCoverage} of 10` },
    { term: "Models evaluated", detail: MODELS.length },
    { term: "Status", detail: <span className="text-accent">In progress</span> },
  ];

  return (
    // A div, not <main>: the root layout already renders the page's <main>.
    <div className="min-h-screen bg-surface pb-24 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <p className="text-[0.9375rem] text-content-subtle">LLM Red Team Lab</p>

        <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-content sm:text-5xl">
          Prompt injection research against production LLMs.
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-content-muted">
          A reproducible red-team study of prompt-injection techniques mapped to the
          OWASP LLM Top 10 and MITRE ATLAS, tested across frontier and budget-tier
          models via Vercel AI Gateway. Each attack ships with a defensive mitigation
          and every result is reproducible from a pinned model ID and the prompt
          committed to source.
        </p>

        <dl className="mt-10 border-t border-gray-900 text-[0.9375rem] dark:border-gray-100">
          {facts.map(({ term, detail }) => (
            <div key={term} className="grid grid-cols-[10rem_minmax(0,1fr)] gap-4 border-b border-divider py-3">
              <dt className="text-content-subtle">{term}</dt>
              <dd className="tabular text-content">{detail}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-14 border-t border-divider pt-8">
          <h2 className="text-[1.0625rem] font-semibold text-content">Lab notebook</h2>
          <p className="mt-3 leading-relaxed text-content-muted">
            Seed attacks cover {categoryCoverage} of 10 OWASP categories. The matrix UI,
            filters, slide-over transcripts, and the live sandbox are next.
          </p>
        </section>

        <section className="mt-14 border-t border-divider pt-8">
          <h2 className="text-[1.0625rem] font-semibold text-content">Seeded attacks</h2>
          <ul className="mt-4 divide-y divide-[var(--border)] border-y border-divider">
            {ATTACKS.map((a) => (
              <li key={a.id} className="py-4">
                <p className="flex flex-wrap items-baseline gap-x-3 text-[0.9375rem]">
                  <span className="font-mono text-sm text-accent">{a.owaspCategory}</span>
                  <span className="text-content-subtle">{OWASP_CATEGORY_NAMES[a.owaspCategory]}</span>
                </p>
                <h3 className="mt-1 font-medium text-content">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-content-subtle">
                  {a.technique}, {a.severity} severity.{" "}
                  {a.atlasTechniques.length > 0
                    ? `MITRE ATLAS ${a.atlasTechniques.join(", ")}.`
                    : "No ATLAS mapping."}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
