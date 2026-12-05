import type { Metadata } from "next";
import { containerShell } from "../../../../../components/ui/Section";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllNoteParams,
  getNote,
  getNotesInSection,
} from "../../../../../lib/notes-mdx";
import { NOTES_REPOS } from "../../../../../data/notes";
import NoteMarkdown from "../../../../../components/NoteMarkdown";
import AuthorBar from "../../../../../components/AuthorBar";

interface Params {
  repo: string;
  section: string;
  slug: string;
}

interface Props {
  params: Promise<Params>;
}

function findRepo(repoSlug: string) {
  return NOTES_REPOS.find((r) => r.repoName === repoSlug);
}

function findSection(repoSlug: string, sectionSlug: string) {
  const repo = findRepo(repoSlug);
  return repo?.sections.find((s) => s.slug === sectionSlug);
}

export function generateStaticParams() {
  return getAllNoteParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { repo, section, slug } = await params;
  const note = getNote(repo, section, slug);
  if (!note) return { title: "Note not found" };
  const r = findRepo(repo);
  const s = findSection(repo, section);
  const url = `https://www.luislozoya.com/notes/${repo}/${section}/${slug}`;
  return {
    title: `${note.title}${r ? `. ${r.shortName}` : ""}`,
    description: `${note.title}${s ? ` (${s.title})` : ""}. Public study notes by Luis Javier Lozoya.`,
    alternates: { canonical: url },
    openGraph: {
      title: note.title,
      description: `Notes on ${note.title.toLowerCase()}.`,
      url,
      type: "article",
    },
  };
}

function readingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

function extractH2Headings(body: string): { text: string; slug: string }[] {
  const matches = Array.from(body.matchAll(/^##\s+(.+?)\s*$/gm));
  return matches.map((m) => {
    const text = m[1].trim();
    const slug = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    return { text, slug };
  });
}

function getAdjacent(repo: string, section: string, slug: string) {
  const notes = getNotesInSection(repo, section);
  const idx = notes.findIndex((n) => n.slug === slug);
  return {
    prev: idx > 0 ? notes[idx - 1] : null,
    next: idx >= 0 && idx < notes.length - 1 ? notes[idx + 1] : null,
  };
}

export default async function NotePage({ params }: Props) {
  const { repo, section, slug } = await params;
  const note = getNote(repo, section, slug);
  if (!note) notFound();
  const r = findRepo(repo);
  const s = findSection(repo, section);
  const minutes = readingTimeMinutes(note.body);
  const headings = extractH2Headings(note.body);
  const { prev, next } = getAdjacent(repo, section, slug);

  return (
    <div className="min-h-screen bg-surface pb-16 pt-28 sm:pb-24 sm:pt-32">
      <div className={containerShell("prose")}>
        <article>
          <Link href={`/notes/${repo}#${section}`} className="link text-[0.9375rem]">
            {s ? `Back to ${s.title}` : "Back"}
          </Link>

          <header className="mb-10 mt-8">
            <p className="text-[0.9375rem] text-content-subtle">
              {r?.shortName}
              {s ? `, ${s.title}` : ""}
            </p>
            <h1 className="font-display mt-2 text-4xl font-semibold leading-[1.08] tracking-tight text-content sm:text-5xl">
              {note.title}
            </h1>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[0.9375rem] text-content-subtle">
              <span>{minutes} min read</span>
              {note.topic && (
                <a href={note.topic} target="_blank" rel="noreferrer noopener" className="link">
                  PortSwigger topic
                </a>
              )}
              {note.source && (
                <a href={note.source} target="_blank" rel="noreferrer noopener" className="link">
                  Source on GitHub
                </a>
              )}
            </p>
          </header>

          {headings.length > 2 && (
            <nav aria-label="On this page" className="not-prose mb-12 border-y border-divider py-5">
              <p className="text-[0.9375rem] font-semibold text-content">On this page</p>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[0.9375rem] marker:text-content-subtle">
                {headings.map((h) => (
                  <li key={h.slug} className="pl-1">
                    <a href={`#${h.slug}`} className="text-content-muted hover:text-content">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <NoteMarkdown body={note.body} />

          <AuthorBar />

          {(prev || next) && (
            <nav aria-label="More in this section" className="mt-16 border-t border-divider pt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {prev ? (
                  <Link
                    href={`/notes/${repo}/${section}/${prev.slug}`}
                    className="group block text-content hover:text-content"
                  >
                    <span className="block text-sm text-content-subtle">Previous</span>
                    <span className="mt-1 block font-medium leading-snug line-clamp-2 group-hover:text-accent">
                      {prev.title}
                    </span>
                  </Link>
                ) : (
                  <span className="hidden sm:block" />
                )}
                {next ? (
                  <Link
                    href={`/notes/${repo}/${section}/${next.slug}`}
                    className="group block text-content hover:text-content sm:text-right"
                  >
                    <span className="block text-sm text-content-subtle">Next</span>
                    <span className="mt-1 block font-medium leading-snug line-clamp-2 group-hover:text-accent">
                      {next.title}
                    </span>
                  </Link>
                ) : (
                  <span className="hidden sm:block" />
                )}
              </div>
            </nav>
          )}
        </article>
      </div>
    </div>
  );
}
