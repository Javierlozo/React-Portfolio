import React from "react";

/**
 * Layout primitives.
 *
 * The home page is laid out like a drawing sheet: every section is a row
 * with its name in a narrow left column and the content in a reading column
 * to the right. On phones the two stack. Inner pages use containerShell
 * directly.
 */

/** Outer frame width shared by the navbar, the home rows and the footer. */
export const FRAME = "mx-auto w-full max-w-[68rem] px-5 sm:px-8";

/** Container widths, named by intent rather than by number. */
export const CONTAINER_WIDTH = {
  /** Tight column, forms and single-purpose panels. */
  narrow: "max-w-3xl",
  /** Body copy. The default for text-led pages. */
  prose: "max-w-[46rem]",
  /** Long-form pages with code, tables or media alongside text. */
  feature: "max-w-[52rem]",
  /** Index pages and grids. */
  grid: "max-w-[68rem]",
  /** Full measure. */
  page: "max-w-[72rem]",
} as const;

export type ContainerWidth = keyof typeof CONTAINER_WIDTH;

export const containerShell = (width: ContainerWidth = "prose") =>
  `mx-auto w-full px-5 sm:px-8 ${CONTAINER_WIDTH[width]}`;

/**
 * Background tones. Kept for pages that still ask for one; on the home page
 * every row sits on the page background and a rule marks the boundary.
 */
export const SECTION_TONE = {
  base: "bg-surface",
  alt: "bg-surface",
  inverted: "dark bg-surface text-content",
} as const;

export type SectionTone = keyof typeof SECTION_TONE;

interface SectionProps {
  id?: string;
  /** The row's name, shown in the left column. */
  title: React.ReactNode;
  /** One short line under the name: a count, a date, a scope. */
  note?: React.ReactNode;
  className?: string;
  /** Let the content run past the reading measure (media, tables). */
  wide?: boolean;
  children: React.ReactNode;
}

export default function Section({
  id,
  title,
  note,
  className = "",
  wide = false,
  children,
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 ${className}`.trim()}
    >
      <div className={FRAME}>
        <div className="grid gap-x-12 gap-y-5 border-t border-divider pt-8 pb-16 sm:pb-20 md:grid-cols-[12rem_minmax(0,1fr)]">
          <header className="md:sticky md:top-24 md:self-start">
            <h2
              id={headingId}
              className="font-display text-xl font-semibold leading-tight tracking-tight text-content sm:text-[1.375rem]"
            >
              {title}
            </h2>
            {note && (
              <p className="mt-1 text-sm leading-snug text-content-subtle">{note}</p>
            )}
          </header>
          <div className={`min-w-0 ${wide ? "" : "max-w-[44rem]"}`}>{children}</div>
        </div>
      </div>
    </section>
  );
}
