import type { Metadata } from "next";
import { containerShell } from "../../../components/ui/Section";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { NOTES_REPOS, type NotesRepo } from "../../../data/notes";
import { getNotesInSection } from "../../../lib/notes-mdx";

interface Params {
  repo: string;
}

interface Props {
  params: Promise<Params>;
}

const STATUS_LABEL: Record<NotesRepo["status"], string> = {
  "in-progress": "In progress",
  upcoming: "Upcoming",
  done: "Done",
};

function findRepo(repoSlug: string) {
  return NOTES_REPOS.find((r) => r.repoName === repoSlug);
}

export function generateStaticParams() {
  return NOTES_REPOS.map((r) => ({ repo: r.repoName }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { repo } = await params;
  const r = findRepo(repo);
  if (!r) return { title: "Repo not found" };
  return {
    title: `${r.name}. Notes`,
    description: r.blurb,
    alternates: { canonical: `https://www.luislozoya.com/notes/${repo}` },
  };
}

export default async function RepoPage({ params }: Props) {
  const { repo } = await params;
  const r = findRepo(repo);
  if (!r) notFound();

  const sections = r.sections.map((section) => ({
    ...section,
    notes: getNotesInSection(r.repoName, section.slug),
  }));

  const totalNotes = sections.reduce((acc, s) => acc + s.notes.length, 0);

  return (
    <div className="min-h-screen bg-surface pb-24 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <Link href="/notes" className="link text-[0.9375rem]">
          All notes
        </Link>

        <header className="mb-10 mt-8">
          <div className="flex items-center gap-4">
            <Image
              src={r.logoUrl}
              alt={`${r.name} badge`}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded object-contain"
            />
            <p className="text-[0.9375rem] leading-snug text-content-subtle">
              {STATUS_LABEL[r.status]}, {r.cert}
            </p>
          </div>
          <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            {r.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-content-muted">{r.blurb}</p>
          <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.9375rem]">
            <a href={r.repoUrl} target="_blank" rel="noreferrer noopener" className="link">
              {r.repoName} on GitHub
            </a>
            <span className="tabular text-content-subtle">
              {totalNotes} {totalNotes === 1 ? "note" : "notes"} in {sections.length} sections
            </span>
          </p>
        </header>

        <nav
          aria-label="Sections"
          className="sticky top-16 z-10 -mx-5 mb-10 border-y border-divider bg-surface/90 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8"
        >
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {sections.map((section) => (
              <li key={section.slug}>
                <a
                  href={`#${section.slug}`}
                  className="whitespace-nowrap text-content-muted hover:text-content"
                >
                  {section.title}
                  {section.notes.length > 0 && (
                    <span className="tabular ml-1.5 text-content-subtle">{section.notes.length}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.slug} id={section.slug} className="scroll-mt-32">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-content">{section.title}</h2>
                <a
                  href={`${r.repoUrl}/tree/main/${section.slug}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hidden shrink-0 text-sm text-content-subtle hover:text-content sm:inline"
                >
                  Folder on GitHub
                </a>
              </div>

              {section.notes.length === 0 ? (
                <p className="mt-3 text-[0.9375rem] text-content-subtle">
                  No notes yet. Coming up as I work through this section.
                </p>
              ) : (
                <ul className="mt-3 divide-y divide-[var(--border)] border-y border-divider">
                  {section.notes.map((note) => (
                    <li key={note.slug}>
                      <Link
                        href={`/notes/${r.repoName}/${section.slug}/${note.slug}`}
                        className="group flex items-baseline justify-between gap-4 py-3 text-content hover:text-content"
                      >
                        <span className="leading-snug group-hover:text-accent">{note.title}</span>
                        {note.labsTotal !== undefined && (
                          <span className="tabular shrink-0 text-sm text-content-subtle">
                            {note.labsDone ?? 0} of {note.labsTotal} labs
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
