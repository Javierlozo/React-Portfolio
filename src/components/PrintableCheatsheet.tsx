"use client";

import React, { useRef, useState } from "react";

export interface CheatRow {
  command: string;
  purpose: string;
  flags: string;
  labSlug: string;
  labTitle: string;
}

export interface CheatSection {
  name: string;
  rows: CheatRow[];
}

export default function PrintableCheatsheet({
  sections,
  total,
  title = "GSEC CyberLive Cheatsheet",
  subtitle,
  pdfName = "sec401-cheatsheet.pdf",
}: {
  sections: CheatSection[];
  total: number;
  title?: string;
  subtitle?: string;
  pdfName?: string;
}) {
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const downloadPdf = async () => {
    if (!contentRef.current || busy) return;
    setBusy(true);
    try {
      const mod = await import("html2pdf.js");
      const html2pdf = ((mod as { default?: unknown }).default || mod) as () => {
        from: (el: HTMLElement) => { set: (opts: Record<string, unknown>) => { save: () => Promise<void> } };
      };
      await html2pdf()
        .from(contentRef.current)
        .set({
          margin: [0.35, 0.35, 0.35, 0.35],
          filename: pdfName,
          image: { type: "jpeg", quality: 0.95 },
          html2canvas: { scale: 2, backgroundColor: "#ffffff", useCORS: true },
          jsPDF: { unit: "in", format: "letter", orientation: "landscape" },
          pagebreak: { mode: ["css", "legacy"], avoid: ".cheat-section" },
        })
        .save();
    } finally {
      setBusy(false);
    }
  };

  const q = search.trim().toLowerCase();
  const filtered = q
    ? sections
        .map((s) => ({
          ...s,
          rows: s.rows.filter(
            (r) =>
              r.command.toLowerCase().includes(q) ||
              r.purpose.toLowerCase().includes(q) ||
              r.flags.toLowerCase().includes(q) ||
              r.labTitle.toLowerCase().includes(q) ||
              s.name.toLowerCase().includes(q)
          ),
        }))
        .filter((s) => s.rows.length > 0)
    : sections;

  const filteredTotal = q ? filtered.reduce((n, s) => n + s.rows.length, 0) : total;

  return (
    <>
      <style>{`
        @media print {
          body { background: white !important; color: black !important; }
          nav, footer, .no-print { display: none !important; }
          .cheat-root { padding: 0.2in !important; max-width: 100% !important; }
          .cheat-root, .cheat-root * { color: black !important; background: transparent !important; }
          .cheat-section { break-inside: avoid-page; margin-bottom: 10pt; }
          .cheat-section h2 {
            font-size: 12pt !important;
            font-weight: 700;
            border-bottom: 1.5pt solid black;
            padding-bottom: 2pt;
            margin: 6pt 0 3pt 0;
          }
          .cheat-table { width: 100%; border-collapse: collapse; font-size: 8.5pt; }
          .cheat-table th {
            font-size: 7.5pt !important;
            font-weight: 700;
            text-align: left;
            border-bottom: 1pt solid black !important;
            padding: 2pt 4pt !important;
          }
          .cheat-table td {
            padding: 1.5pt 4pt !important;
            border-bottom: 0.4pt solid #bbb !important;
            vertical-align: top;
          }
          .cheat-table tr { page-break-inside: avoid; }
          .cheat-cmd { font-family: "Courier New", monospace; font-weight: 600; white-space: pre-wrap; width: 38%; }
          .cheat-purpose { width: 26%; }
          .cheat-flags { font-family: "Courier New", monospace; font-size: 8pt !important; white-space: pre-wrap; width: 36%; }
          .cheat-page-break { break-before: page; }
          @page { margin: 0.35in; size: landscape; }
        }
      `}</style>

      <div className="cheat-root min-h-screen bg-surface pb-16 pt-28 sm:pt-32">
        <div className="mx-auto w-full max-w-[68rem] px-5 sm:px-8">
          <div className="no-print mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-content sm:text-5xl">
                {title}
              </h1>
              <p className="tabular mt-3 max-w-[40rem] text-[0.9375rem] leading-relaxed text-content-muted">
                {subtitle ?? `${filteredTotal} commands across ${filtered.length} tool groups. Print landscape, 8.5pt. Drill each section until automatic.`}
              </p>
            </div>
            <button
              onClick={downloadPdf}
              disabled={busy}
              type="button"
              className="inline-flex h-10 items-center rounded-md border border-gray-900 bg-gray-900 px-4 text-[0.9375rem] font-medium text-white transition-colors hover:bg-gray-700 disabled:cursor-wait disabled:opacity-60 dark:border-gray-50 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-white"
            >
              {busy ? "Generating PDF…" : "Download PDF"}
            </button>
          </div>

          <div className="no-print mb-8">
            <label htmlFor="cheat-search" className="sr-only">Search the cheatsheet</label>
            <input
              id="cheat-search"
              type="search"
              placeholder="Search command, flag or purpose"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-sm rounded-lg border border-gray-300 bg-surface-elevated px-4 py-2.5 text-[0.9375rem] text-content outline-none transition-colors placeholder:text-gray-400 focus:border-gray-900 dark:border-gray-700 dark:focus:border-gray-300"
            />
          </div>

          <div ref={contentRef}>
          {filtered.map((section) => (
            <section key={section.name} className="cheat-section mb-8">
              <h2 className="font-display mb-2 border-b border-gray-900 pb-2 text-lg font-semibold tracking-tight text-content dark:border-gray-300">
                {section.name} <span className="tabular text-sm font-normal text-content-subtle">{section.rows.length}</span>
              </h2>
              <table className="cheat-table w-full table-fixed border-collapse text-sm max-sm:block">
                <thead className="max-sm:hidden">
                  <tr className="text-left text-sm text-content-subtle">
                    <th className="cheat-cmd w-[40%] px-2 py-2 font-medium">Command</th>
                    <th className="cheat-purpose w-[28%] px-2 py-2 font-medium">Purpose</th>
                    <th className="cheat-flags w-[32%] px-2 py-2 font-medium">Key flags</th>
                  </tr>
                </thead>
                <tbody className="max-sm:block">
                  {section.rows.map((row, i) => (
                    <tr
                      key={`${section.name}-${i}`}
                      className="border-b border-divider align-top max-sm:block max-sm:py-2"
                    >
                      <td className="cheat-cmd whitespace-pre-wrap break-words px-2 py-2 max-sm:block max-sm:px-0 max-sm:py-1 font-mono text-xs text-content">
                        {row.command}
                      </td>
                      <td className="cheat-purpose px-2 py-2 max-sm:block max-sm:px-0 max-sm:py-1 text-content-muted">
                        {row.purpose}
                        {row.labTitle && (
                          <div className="mt-0.5 text-xs text-content-subtle">
                            {row.labTitle}
                          </div>
                        )}
                      </td>
                      <td className="cheat-flags whitespace-pre-wrap break-words px-2 py-2 max-sm:block max-sm:px-0 max-sm:py-1 font-mono text-[11px] text-content-subtle">
                        {row.flags || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
          </div>

          <p className="no-print mt-8 text-sm text-content-subtle">
            Tip: if you can&apos;t recall what a flag does without looking, drill that tool. CyberLive is timed. Muscle memory wins over recall.
          </p>
        </div>
      </div>
    </>
  );
}
