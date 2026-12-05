"use client";
import React, { useState } from "react";

/**
 * Sheet A-1: the path a prompt takes through a TypeScript LLM app, drawn
 * like a construction drawing, with a keynote at each point where one of
 * llm-audit's 12 rules looks. Rule names, OWASP IDs and descriptions come
 * from node_modules/llm-audit/rules/*.yaml; keep them in step with the CLI.
 *
 * Hover or focus a keynote (on the drawing or in the legend) to trace its
 * path. Lines draw in once on load; reduced motion skips that.
 */

type Keynote = {
  n: number;
  rule: string;
  owasp: string;
  title: string;
  detail: string;
  /** Where the tag sits on the drawing. */
  at: [number, number];
  /** Path ids this keynote lights up. */
  paths: string[];
  /** Box ids this keynote lights up. */
  boxes: string[];
};

const KEYNOTES: Keynote[] = [
  {
    n: 1, rule: "untrusted-retrieval-context-in-system-role", owasp: "LLM01",
    title: "Retrieved text in the system role",
    detail: "Retrieved document text is concatenated into the system role. Retrieval output is untrusted: anyone who can get a document indexed can write instructions.",
    at: [245, 68], paths: ["rag"], boxes: ["rag", "sys"],
  },
  {
    n: 2, rule: "untrusted-input-in-system-prompt", owasp: "LLM01",
    title: "User input in the system role",
    detail: "Untrusted user input flows into the system role, the authority boundary between developer instructions and user content.",
    at: [272, 140], paths: ["req-sys"], boxes: ["req", "sys"],
  },
  {
    n: 3, rule: "request-body-to-llm-without-schema", owasp: "LLM01",
    title: "Request body with no schema",
    detail: "A request body is forwarded to the model with no schema validation at the boundary. request.json() returns whatever the caller sent.",
    at: [218, 212], paths: ["req-user"], boxes: ["req", "user"],
  },
  {
    n: 4, rule: "untrusted-input-concatenated-into-prompt-template", owasp: "LLM01",
    title: "Input concatenated into a template",
    detail: "User input is concatenated into a prompt template with no structural separator and no role boundary. The textbook prompt-injection shape.",
    at: [272, 212], paths: ["req-user"], boxes: ["user"],
  },
  {
    n: 5, rule: "secrets-in-prompt-context", owasp: "LLM02",
    title: "Secrets placed in the prompt",
    detail: "An environment variable is interpolated into prompt text. Anything in the context is recoverable by prompt extraction.",
    at: [245, 328], paths: ["env"], boxes: ["env", "user"],
  },
  {
    n: 6, rule: "hardcoded-llm-api-key", owasp: "LLM02",
    title: "Hardcoded provider API key",
    detail: "An LLM provider key is hardcoded in source. It leaks through git history, client bundles, logs and screenshots, and survives rotation in old commits.",
    at: [190, 300], paths: [], boxes: ["env"],
  },
  {
    n: 7, rule: "system-prompt-leakage-in-client-bundle", owasp: "LLM08",
    title: "System prompt in the client bundle",
    detail: "System prompt text is defined in a 'use client' module, so it ships to every browser in the JavaScript bundle.",
    at: [400, 376], paths: ["leak"], boxes: ["sys", "bundle"],
  },
  {
    n: 8, rule: "llm-output-insecure-handling", owasp: "LLM10",
    title: "Output into a dangerous sink",
    detail: "Model output flows into eval, new Function, child_process, dangerouslySetInnerHTML or innerHTML. Output is untrusted by definition.",
    at: [825, 46], paths: ["out", "s-eval"], boxes: ["model", "eval"],
  },
  {
    n: 9, rule: "model-output-rendered-as-markdown-without-sanitization", owasp: "LLM10",
    title: "Markdown with raw HTML, no sanitizer",
    detail: "Model output goes through a markdown pipeline with raw HTML enabled and no sanitizer. Renderers escape HTML by default for a reason.",
    at: [825, 118], paths: ["out", "s-md"], boxes: ["model", "md"],
  },
  {
    n: 10, rule: "model-output-parsed-without-schema", owasp: "LLM10",
    title: "JSON.parse with no schema",
    detail: "Model output is parsed with JSON.parse and used without validation. Parsing succeeds, and downstream code trusts attacker-steered fields.",
    at: [825, 190], paths: ["out", "s-json"], boxes: ["model", "json"],
  },
  {
    n: 11, rule: "tool-call-dispatch-without-allowlist", owasp: "LLM03",
    title: "Tool call with no allowlist",
    detail: "A tool call is dispatched by dynamic lookup on the model-supplied name, with no allowlist between the model and the handler table.",
    at: [825, 262], paths: ["out", "s-tool"], boxes: ["model", "tool"],
  },
  {
    n: 12, rule: "streaming-response-without-abort-handling", owasp: "LLM06",
    title: "Stream ignores client abort",
    detail: "A streaming model call does not forward the request's abort signal, so a closed tab keeps spending tokens.",
    at: [825, 334], paths: ["out", "s-stream"], boxes: ["model", "stream"],
  },
];

type Box = { id: string; x: number; y: number; w: number; h: number; label: string; sub?: string; dashed?: boolean };

const BOXES: Box[] = [
  { id: "rag", x: 20, y: 40, w: 170, h: 56, label: "Retrieved documents", sub: "vector store" },
  { id: "req", x: 20, y: 170, w: 170, h: 56, label: "Request body", sub: "request.json()" },
  { id: "env", x: 20, y: 300, w: 170, h: 56, label: "Secrets", sub: "process.env" },
  { id: "model", x: 600, y: 168, w: 140, h: 88, label: "Model", sub: "SDK call" },
  { id: "eval", x: 850, y: 20, w: 170, h: 52, label: "eval, innerHTML", sub: "child_process" },
  { id: "md", x: 850, y: 92, w: 170, h: 52, label: "Markdown renderer", sub: "raw HTML on" },
  { id: "json", x: 850, y: 164, w: 170, h: 52, label: "JSON.parse", sub: "then trusted" },
  { id: "tool", x: 850, y: 236, w: 170, h: 52, label: "Tool handlers", sub: "handlers[name]" },
  { id: "stream", x: 850, y: 308, w: 170, h: 52, label: "Stream to browser", sub: "token by token" },
  { id: "bundle", x: 300, y: 396, w: 200, h: 48, label: "Client bundle", sub: "'use client' module", dashed: true },
];

const PATHS: { id: string; d: string }[] = [
  { id: "rag", d: "M190 68 H300" },
  { id: "req-sys", d: "M190 184 H240 V140 H300" },
  { id: "req-user", d: "M190 212 H300" },
  { id: "env", d: "M190 328 H300" },
  { id: "leak", d: "M400 356 V396" },
  { id: "in", d: "M500 212 H600" },
  { id: "out", d: "M740 212 H800" },
  // Each sink runs from the junction, so lighting one lights only its leg.
  { id: "s-eval", d: "M800 212 V46 H850" },
  { id: "s-md", d: "M800 212 V118 H850" },
  { id: "s-json", d: "M800 212 V190 H850" },
  { id: "s-tool", d: "M800 212 V262 H850" },
  { id: "s-stream", d: "M800 212 V334 H850" },
];

export default function LlmFlowDrawing() {
  const [active, setActive] = useState<number | null>(null);
  const current = KEYNOTES.find((k) => k.n === active) ?? null;
  const lit = (kind: "paths" | "boxes", id: string) => !current || current[kind].includes(id);

  // Mouse: hover previews, leaving clears. Touch and pen: a tap selects and
  // it stays selected until another keynote is tapped. Keyboard: focus
  // selects, so tabbing walks the keynotes. A click always selects, never
  // toggles: toggling made a mouse click (enter, then click) cancel itself.
  const handlers = (n: number) => ({
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(n);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setActive(null);
    },
    onFocus: () => setActive(n),
    onClick: () => setActive(n),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActive(n);
      }
      if (e.key === "Escape") setActive(null);
    },
  });

  return (
    <figure className="drawing" aria-labelledby="drawing-caption">
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <svg
          viewBox="0 0 1040 460"
          className="block h-auto w-full min-w-[720px]"
          role="img"
          aria-labelledby="drawing-title"
        >
          <title id="drawing-title">
            Schematic of an LLM request path: retrieved documents, request body and secrets feed the
            prompt; the prompt feeds the model; model output feeds eval, markdown, JSON.parse, tool
            handlers and a stream. Twelve numbered keynotes mark where llm-audit rules look.
          </title>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 1 L9 5 L0 9" fill="none" stroke="var(--fg)" strokeWidth="1.4" />
            </marker>
          </defs>

          {/* Prompt: one box, two compartments. */}
          <g className={`drawing-box ${lit("boxes", "sys") || lit("boxes", "user") ? "" : "is-dim"}`}>
            <rect x="300" y="40" width="200" height="316" className="drawing-fill" />
            <line x1="300" y1="198" x2="500" y2="198" className="drawing-hair" />
            <text x="316" y="66" className="drawing-label">Prompt</text>
            <text x="316" y="92" className={`drawing-sub ${lit("boxes", "sys") ? "" : "is-dim"}`}>role: &quot;system&quot;</text>
            <text x="316" y="224" className={`drawing-sub ${lit("boxes", "user") ? "" : "is-dim"}`}>role: &quot;user&quot;</text>
          </g>

          {BOXES.map((b) => (
            <g key={b.id} className={`drawing-box ${lit("boxes", b.id) ? "" : "is-dim"}`}>
              <rect
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                className="drawing-fill"
                strokeDasharray={b.dashed ? "5 4" : undefined}
              />
              <text x={b.x + 14} y={b.y + 23} className="drawing-label">{b.label}</text>
              {b.sub && <text x={b.x + 14} y={b.y + 41} className="drawing-sub">{b.sub}</text>}
            </g>
          ))}

          {PATHS.map((p, i) => (
            <path
              key={p.id}
              d={p.d}
              pathLength={1}
              className={`drawing-line ${current ? "is-dim" : ""}`}
              style={{ animationDelay: `${120 + i * 60}ms` }}
              markerEnd={["rag", "req-sys", "req-user", "env", "leak", "in"].includes(p.id) || p.id.startsWith("s-") ? "url(#arrow)" : undefined}
            />
          ))}

          {/* Highlight layer: the active keynote's paths, drawn on top so a
              shared leg shows the accent. Separate elements, so the base
              lines never re-mount and replay their draw-in. */}
          {current &&
            PATHS.filter((p) => current.paths.includes(p.id)).map((p) => (
              <path key={`lit-${p.id}`} d={p.d} className="drawing-lit" />
            ))}

          {/* Junction dots where a line branches. */}
          <circle cx="800" cy="212" r="2.5" className="drawing-dot" />

          {KEYNOTES.map((k) => {
            const on = active === k.n;
            return (
              <g
                key={k.n}
                className={`drawing-tag ${on ? "is-on" : current ? "is-dim" : ""}`}
                tabIndex={0}
                role="button"
                aria-label={`Keynote ${k.n}: ${k.title}, ${k.owasp}`}
                aria-pressed={on}
                {...handlers(k.n)}
              >
                <circle cx={k.at[0]} cy={k.at[1]} r="11" />
                <text x={k.at[0]} y={k.at[1] + 4} textAnchor="middle">{k.n}</text>
              </g>
            );
          })}

          {/* Sheet stamp, bottom right, like the corner of a drawing. */}
          <g className="drawing-stamp">
            <line x1="600" y1="420" x2="1020" y2="420" />
            <text x="600" y="440">Sheet A-1</text>
            <text x="1020" y="440" textAnchor="end">LLM request path, not to scale</text>
          </g>
        </svg>
      </div>

      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <ol className="grid gap-x-8 gap-y-0.5 text-[0.9375rem] sm:grid-cols-2" aria-label="Keynotes">
          {KEYNOTES.map((k) => (
            <li key={k.n}>
              <button
                type="button"
                {...handlers(k.n)}
                aria-pressed={active === k.n}
                className={`flex w-full items-baseline gap-3 rounded py-1 text-left transition-colors ${
                  active === k.n ? "text-content" : current ? "text-content-subtle" : "text-content-muted hover:text-content"
                }`}
              >
                <span className={`tabular w-5 shrink-0 text-right text-sm ${active === k.n ? "text-accent" : "text-content-subtle"}`}>
                  {k.n}
                </span>
                <span className="min-w-0 flex-1">{k.title}</span>
                <span className="shrink-0 font-mono text-xs text-accent">{k.owasp}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="border-t border-gray-900 pt-3 dark:border-gray-100 lg:self-start" aria-live="polite">
          {current ? (
            <>
              <p className="font-mono text-xs text-content-subtle">{current.rule}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-content">{current.detail}</p>
            </>
          ) : (
            <p className="text-[0.9375rem] leading-relaxed text-content-muted">
              Hover or tap a keynote to trace the path it guards and read what the rule flags.
            </p>
          )}
        </div>
      </div>

      <figcaption id="drawing-caption" className="mt-6 max-w-[40rem] text-sm leading-relaxed text-content-subtle">
        The path a prompt takes through a TypeScript LLM app, and the twelve
        places llm-audit looks for the mistakes AI coding assistants make
        along it.
      </figcaption>
    </figure>
  );
}
