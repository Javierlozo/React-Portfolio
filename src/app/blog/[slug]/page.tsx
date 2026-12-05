import type { Metadata } from "next";
import { containerShell } from "../../../components/ui/Section";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";

function extractCodeLanguage(children: React.ReactNode): string | undefined {
  const child = Array.isArray(children) ? children[0] : children;
  if (
    child &&
    typeof child === "object" &&
    "props" in child &&
    child.props &&
    typeof (child as { props: { className?: unknown } }).props.className ===
      "string"
  ) {
    const className = (child as { props: { className: string } }).props.className;
    const match = className.match(/language-(\S+)/);
    if (match) return match[1];
  }
  return undefined;
}

const markdownComponents: Components = {
  pre: ({ children }) => {
    const language = extractCodeLanguage(children);
    return (
      <div className="not-prose my-7 overflow-hidden rounded-lg bg-[#16171B] ring-1 ring-black/5 dark:ring-white/10">
        {language && (
          <div className="border-b border-white/10 px-4 py-2 text-xs text-gray-400">
            {language}
          </div>
        )}
        <pre className="m-0 overflow-x-auto p-4 sm:p-5 text-[13px] sm:text-sm leading-relaxed text-gray-100 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit [&>code]:font-mono">
          {children}
        </pre>
      </div>
    );
  },
  img: ({ alt, src, ...rest }) => {
    const url = typeof src === "string" ? src : "";
    const altText = alt ?? "";
    const isBadge = url.includes("shields.io");
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        {...rest}
        src={url}
        alt={altText}
        loading="lazy"
        className={
          isBadge
            ? "not-prose inline-block align-middle h-5 mr-1.5 mb-1.5 rounded-sm"
            : undefined
        }
      />
    );
  },
  hr: () => <hr className="not-prose my-12 border-0 border-t border-divider" />,
  blockquote: ({ children }) => (
    <blockquote className="not-prose my-6 rounded-lg bg-accent-50/60 p-4 sm:p-5 dark:bg-accent-500/10 [&_p]:m-0 [&_p+p]:mt-3 [&_p]:text-content [&_p]:leading-relaxed [&_strong]:text-content [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_code]:font-mono [&_code]:bg-surface-elevated [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-[0.875em]">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="not-prose my-6 overflow-x-auto border-y border-divider">
      <table className="min-w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead>{children}</thead>,
  th: ({ children }) => (
    <th className="text-left font-semibold text-content px-3 py-2.5 border-b border-divider first:pl-0 last:pr-0">
      {children}
    </th>
  ),
  tr: ({ children }) => (
    <tr className="border-b border-divider last:border-0">{children}</tr>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2.5 text-content-muted align-top first:pl-0 last:pr-0">
      {children}
    </td>
  ),
};
import { getStandalonePost, getStandalonePosts } from "../../../lib/blog-mdx";

interface Params {
  slug: string;
}

interface Props {
  params: Promise<Params>;
}

export function generateStaticParams() {
  return getStandalonePosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getStandalonePost(slug);
  if (!post) return { title: "Post not found" };
  const url = `https://www.luislozoya.com/blog/${slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

function readingTimeMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

function getAdjacentPosts(slug: string) {
  const posts = getStandalonePosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx >= 0 && idx < posts.length - 1 ? posts[idx + 1] : null,
  };
}

export default async function BlogPostPage({ params }: Props): Promise<JSX.Element> {
  const { slug } = await params;
  const post = getStandalonePost(slug);
  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const minutes = readingTimeMinutes(post.body);
  const { prev, next } = getAdjacentPosts(slug);

  return (
    <div className="min-h-screen bg-surface pb-24 pt-28 sm:pt-32">
      <div className={containerShell("prose")}>
        <article className="w-full">
          <Link href="/blog" className="link text-[0.9375rem]">
            Blog
          </Link>

          <header className="mb-10 mt-6 sm:mb-12">
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-content sm:text-5xl">
              {post.title}
            </h1>
            {post.description && (
              <p className="mt-5 text-lg leading-relaxed text-content-muted">
                {post.description}
              </p>
            )}
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-content-subtle">
              <time dateTime={post.date} className="tabular">
                {formattedDate}
              </time>
              <span>{minutes} min read</span>
            </p>
            {post.tags.length > 0 && (
              <p className="mt-2 text-sm text-content-subtle">{post.tags.join(", ")}</p>
            )}
          </header>

          <div
            className="
              prose dark:prose-invert max-w-[44rem]
              prose-headings:scroll-mt-24 prose-headings:text-content
              prose-h2:text-2xl prose-h2:font-semibold prose-h2:tracking-tight
              prose-h2:mt-14 prose-h2:mb-4
              prose-h3:font-semibold prose-h3:text-lg
              prose-p:text-content-muted prose-p:leading-relaxed
              prose-strong:text-content
              prose-a:text-content prose-a:underline prose-a:decoration-gray-400 prose-a:underline-offset-[0.22em] hover:prose-a:text-accent dark:prose-a:decoration-gray-500
              prose-code:text-content prose-code:font-mono
              prose-code:bg-gray-100 dark:prose-code:bg-gray-800
              prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-code:before:content-none prose-code:after:content-none
              prose-code:font-normal prose-code:text-[0.875em]
              prose-li:text-content-muted prose-li:marker:text-gray-400
              prose-table:text-sm
              prose-img:rounded-lg
            "
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {post.body}
            </ReactMarkdown>
          </div>

          {(prev || next) && (
            <nav aria-label="More posts" className="mt-16 grid gap-6 border-t border-divider pt-8 sm:grid-cols-2">
              {prev ? (
                <Link href={`/blog/${prev.slug}`} className="group block text-content hover:text-content">
                  <span className="block text-sm text-content-subtle">Newer</span>
                  <span className="mt-1 block font-medium leading-snug group-hover:text-accent line-clamp-2">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {next ? (
                <Link href={`/blog/${next.slug}`} className="group block text-content hover:text-content sm:text-right">
                  <span className="block text-sm text-content-subtle">Older</span>
                  <span className="mt-1 block font-medium leading-snug group-hover:text-accent line-clamp-2">
                    {next.title}
                  </span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
            </nav>
          )}
        </article>
      </div>
    </div>
  );
}
