/**
 * Contact and status facts shown in more than one place (hero, footer title
 * block, contact). Change them here.
 */
export const PROFILE = {
  name: "Luis Javier Lozoya",
  headline: "Software Engineer · Application Security · AI/LLM Security",
  email: "luis.lozoya.tech@gmail.com",
  location: "Charleston, SC",
  github: "https://github.com/Javierlozo",
  linkedin: "https://www.linkedin.com/in/luisjlozoya/",
  resume: "/resume/Resume.pdf",
  /** Bump when the home page content changes. Shown in the footer. */
  updated: "2026-12-05",
} as const;

export function formatMonthYear(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
