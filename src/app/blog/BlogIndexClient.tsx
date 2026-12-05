import Link from "next/link";
import { containerShell } from "../../components/ui/Section";
import type { BlogPost } from "../../data/blog";
import { getBlogPostHref } from "../../data/blog";

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Every post, newest first, grouped under year headings. */
export default function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const years = posts.reduce<Record<string, BlogPost[]>>((acc, post) => {
    const year = post.date.slice(0, 4);
    (acc[year] ??= []).push(post);
    return acc;
  }, {});
  const orderedYears = Object.keys(years).sort((a, b) => b.localeCompare(a));

  return (
    <div className="min-h-screen bg-surface pb-24 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <header className="mb-12 sm:mb-14">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-content sm:text-5xl">
            Blog
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-content-muted">
            Lab writeups and technical deep dives.
            <span className="mt-1 block text-content-subtle">
              What I learned, written down so I&apos;ll remember it.
            </span>
          </p>
          <p className="mt-4 text-sm text-content-subtle">
            {posts.length} {posts.length === 1 ? "post" : "posts"}.{" "}
            <a href="/feed.xml" className="link">
              RSS feed
            </a>
          </p>
        </header>

        {orderedYears.map((year) => (
          <section key={year} aria-labelledby={`year-${year}`} className="mb-12">
            <h2
              id={`year-${year}`}
              className="tabular text-[0.9375rem] font-semibold text-content"
            >
              {year}
            </h2>
            <ul className="mt-3 divide-y divide-[var(--border)] border-y border-divider">
              {years[year].map((post) => (
                <li key={post.slug}>
                  <Link
                    href={getBlogPostHref(post)}
                    className="group grid gap-x-6 gap-y-1 py-4 text-content hover:text-content sm:grid-cols-[minmax(0,1fr)_4rem]"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug group-hover:text-accent">
                        {post.title}
                      </span>
                      {post.description && (
                        <span className="mt-1 block text-[0.9375rem] leading-relaxed text-content-muted line-clamp-2">
                          {post.description}
                        </span>
                      )}
                      {post.tags.length > 0 && (
                        <span className="mt-1.5 block text-sm text-content-subtle">
                          {post.tags.slice(0, 4).join(", ")}
                        </span>
                      )}
                    </span>
                    <time
                      dateTime={post.date}
                      className="tabular order-first text-sm text-content-subtle sm:order-none sm:text-right"
                    >
                      {formatDate(post.date)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
