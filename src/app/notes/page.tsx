import type { Metadata } from "next";
import { containerShell } from "../../components/ui/Section";
import Link from "next/link";
import Image from "next/image";
import { NOTES_REPOS, NOTES_ROADMAP, type NotesRepo } from "../../data/notes";

export const metadata: Metadata = {
  title: "AppSec Notes. Learning in Public",
  description:
    "Public study notes from every security course I'm working through. TCM Practical Bug Bounty, PortSwigger Web Security Academy, and more. Plain markdown, my own words, dated commits.",
  keywords: [
    "AppSec",
    "web application security",
    "TCM Practical Bug Bounty",
    "PortSwigger Web Security Academy",
    "BSCP prep",
    "PWPA prep",
    "study notes",
    "Luis Javier Lozoya",
  ],
  alternates: { canonical: "https://www.luislozoya.com/notes" },
  openGraph: {
    title: "AppSec Notes. Learning in Public",
    description:
      "Public notes from the security courses I'm studying. TCM PBB, PortSwigger Academy, and more.",
    url: "https://www.luislozoya.com/notes",
    type: "website",
  },
};

const STATUS_LABEL: Record<NotesRepo["status"], string> = {
  "in-progress": "In progress",
  upcoming: "Upcoming",
  done: "Done",
};

const ROADMAP_LABEL: Record<(typeof NOTES_ROADMAP)[number]["status"], string> = {
  "in-progress": "In progress",
  next: "Next",
  later: "Later",
};

const sectionHeading = "text-[0.9375rem] font-semibold text-content";

function RepoRow({ repo }: { repo: NotesRepo }) {
  const repoHref = `/notes/${repo.repoName}`;
  return (
    <li className="py-7 first:pt-2">
      <div className="flex items-start gap-4">
        <Image
          src={repo.logoUrl}
          alt={`${repo.name} badge`}
          width={48}
          height={48}
          className="h-12 w-12 shrink-0 rounded object-contain"
        />
        <div className="min-w-0 flex-1">
          <h3 className="flex flex-wrap items-baseline gap-x-3 text-[1.0625rem] font-semibold leading-snug text-content">
            <Link href={repoHref} className="text-content hover:text-accent">
              {repo.name}
            </Link>
            <span className="text-sm font-normal text-content-subtle">
              {STATUS_LABEL[repo.status]}, {repo.cert}
            </span>
          </h3>
          <p className="mt-1.5 leading-relaxed text-content-muted">{repo.blurb}</p>
          <p className="mt-3 text-sm leading-relaxed text-content-subtle">
            <span className="text-content">Sections. </span>
            {repo.sections.map((section, i) => (
              <span key={section.slug}>
                <Link href={`${repoHref}#${section.slug}`} className="text-content-subtle hover:text-content">
                  {section.title}
                </Link>
                {i < repo.sections.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
            <Link href={repoHref} className="link">
              Read notes
            </Link>
            <a href={repo.repoUrl} target="_blank" rel="noreferrer noopener" className="link">
              GitHub
            </a>
          </p>
        </div>
      </div>
    </li>
  );
}

export default function NotesPage() {
  const activeCount = NOTES_REPOS.filter((r) => r.status === "in-progress").length;

  return (
    <div className="min-h-screen bg-surface pb-24 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <header className="mb-14">
          <p className="text-[0.9375rem] text-content-subtle">
            Learning in public, {activeCount} active
          </p>
          <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            AppSec Notes
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-content-muted">
            Public notes from every security course I&apos;m working through.
            One repo per course. Plain markdown, my own words, dated commits.
          </p>
          <p className="mt-5 text-[0.9375rem]">
            <Link href="/#security-labs" className="link">
              See hands-on labs
            </Link>
          </p>
        </header>

        <section className="mb-14 border-t border-divider pt-8">
          <h2 className={sectionHeading}>Why public</h2>
          <div className="mt-3 space-y-4 leading-relaxed text-content-muted">
            <p>
              If I think someone might actually read these, I take them more
              seriously. That&apos;s the whole point of doing it in public.
            </p>
            <p>
              Each commit is a small unit of progress, dated. The trail
              matters more than any one polished page.
            </p>
            <p>
              Lab writeups come from{" "}
              <strong className="font-medium text-content">authorized environments only</strong>
              : course labs, PortSwigger Academy, HackTheBox, my own homelab.
              Never client work, never embargoed bug bounty findings.
            </p>
          </div>
        </section>

        <section className="mb-14 border-t border-divider pt-8">
          <h2 className={sectionHeading}>Courses I&apos;m working through</h2>
          <p className="mt-1 text-[0.9375rem] text-content-subtle">
            One repo per course. Section links jump to that part of the notes.
          </p>
          <ul className="mt-2 divide-y divide-[var(--border)]">
            {NOTES_REPOS.map((repo) => (
              <RepoRow key={repo.slug} repo={repo} />
            ))}
          </ul>
        </section>

        <section className="mb-14 border-t border-divider pt-8">
          <h2 className={sectionHeading}>Cert roadmap</h2>
          <p className="mt-2 leading-relaxed text-content-muted">
            Course notes feed into cert prep. As I get closer to each exam
            I&apos;ll spin up a dedicated prep repo so the commit history
            stays focused.
          </p>
          <ul className="mt-4 divide-y divide-[var(--border)] border-y border-divider">
            {NOTES_ROADMAP.map((item) => (
              <li
                key={item.label}
                className="flex items-baseline justify-between gap-4 py-2.5 text-[0.9375rem]"
              >
                <span className="text-content">{item.label}</span>
                <span className="shrink-0 text-sm text-content-subtle">
                  {ROADMAP_LABEL[item.status]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-divider pt-8">
          <h2 className={sectionHeading}>Also on this site</h2>
          <ul className="mt-3 space-y-2 leading-relaxed">
            <li>
              <Link href="/#security-labs" className="link">Security Labs</Link>
              <span className="text-content-subtle">
                . Hands-on writeups from SANS Cyber Academy with real captures
                and full methodology.
              </span>
            </li>
            <li>
              <Link href="https://llm-audit.luislozoya.com" className="link">llm-audit</Link>
              <span className="text-content-subtle">
                . Open-source Semgrep rule pack for OWASP LLM Top 10 in
                TypeScript.
              </span>
            </li>
            <li>
              <Link href="/blog" className="link">Blog</Link>
              <span className="text-content-subtle">
                . Long-form posts on security tooling and what I&apos;ve
                shipped.
              </span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
