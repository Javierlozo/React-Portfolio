import React from "react";

/**
 * Heading styles for pages that are not laid out in home-page rows (the
 * inner index pages). Left aligned, sentence case, no eyebrow.
 */

export const headingClass =
  "font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-content";

/** Kept as an alias: the rule under headings was dropped in the redesign. */
export const headingRuleClass = headingClass;

export const ledeClass = "text-base sm:text-lg leading-relaxed max-w-[40rem] text-content-muted";

export const eyebrowClass = "text-sm font-medium text-content-subtle";

export const headerWrapMargin = "mb-8 sm:mb-10";
export const headerWrapClass = headerWrapMargin;

interface SectionHeadingProps {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
  rule?: boolean;
  titleMargin?: string;
  margin?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  eyebrow,
  children,
  titleMargin,
  margin = headerWrapMargin,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`${margin} ${className}`.trim()}>
      {eyebrow && <p className={`${eyebrowClass} mb-2`}>{eyebrow}</p>}
      <h2 className={`${headingClass} ${titleMargin ?? (children ? "mb-3" : "")}`}>{title}</h2>
      {children && <p className={ledeClass}>{children}</p>}
    </div>
  );
}
