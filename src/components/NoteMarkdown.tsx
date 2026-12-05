import React from "react";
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

const components: Components = {
  pre: ({ children }) => {
    const language = extractCodeLanguage(children);
    return (
      <div className="not-prose my-7 overflow-hidden rounded-lg bg-[#16171B] ring-1 ring-black/5 dark:ring-white/10">
        {language && (
          <div className="border-b border-white/10 px-4 py-2 text-xs text-gray-400">
            {language}
          </div>
        )}
        <pre className="m-0 overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-gray-100 sm:p-5 sm:text-[13px] [&>code]:bg-transparent [&>code]:p-0 [&>code]:font-mono [&>code]:text-inherit">
          {children}
        </pre>
      </div>
    );
  },
  h2: ({ children }) => {
    const text = React.Children.toArray(children)
      .map((c) => (typeof c === "string" ? c : ""))
      .join("");
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    return <h2 id={id}>{children}</h2>;
  },
  h3: ({ children }) => {
    const text = React.Children.toArray(children)
      .map((c) => (typeof c === "string" ? c : ""))
      .join("");
    if (text.startsWith("Lab:")) {
      return (
        <h3 className="not-prose mb-4 mt-12 border-t border-divider pt-4 text-lg font-semibold text-content">
          <span className="mr-2 font-normal text-content-subtle">Lab.</span>
          {text.replace(/^Lab:\s*/, "")}
        </h3>
      );
    }
    return <h3>{children}</h3>;
  },
  blockquote: ({ children }) => (
    <blockquote className="not-prose my-6 rounded-lg bg-accent-50/70 p-4 dark:bg-accent-500/10 sm:p-5 [&_a]:text-content [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-accent-100 [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[0.875em] [&_code]:text-accent-900 dark:[&_code]:bg-accent-500/20 dark:[&_code]:text-accent-200 [&_p]:m-0 [&_p]:leading-relaxed [&_p]:text-gray-800 dark:[&_p]:text-gray-200 [&_p+p]:mt-3">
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
    <th className="border-b border-divider px-3 py-2.5 text-left font-semibold text-content first:pl-0 last:pr-0">
      {children}
    </th>
  ),
  tr: ({ children }) => (
    <tr className="border-b border-divider last:border-0">{children}</tr>
  ),
  td: ({ children }) => (
    <td className="px-3 py-2.5 align-top text-content-muted first:pl-0 last:pr-0">
      {children}
    </td>
  ),
  img: ({ src, alt, title }) => {
    if (typeof src !== "string") return null;
    return (
      <span className="not-prose my-7 block">
        <a
          href={src}
          target="_blank"
          rel="noreferrer noopener"
          className="block overflow-hidden rounded-lg ring-1 ring-black/5 dark:ring-white/10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt ?? ""}
            loading="lazy"
            className="block h-auto w-full"
          />
        </a>
        {title && (
          <span className="mt-2 block text-sm text-content-subtle">{title}</span>
        )}
      </span>
    );
  },
};

export default function NoteMarkdown({ body }: { body: string }) {
  return (
    <div
      className="
        prose dark:prose-invert max-w-none
        prose-headings:scroll-mt-24 prose-headings:text-content
        prose-h1:text-2xl prose-h1:sm:text-3xl prose-h1:font-semibold prose-h1:mb-6
        prose-h2:text-2xl prose-h2:font-semibold prose-h2:tracking-tight
        prose-h2:mt-16 prose-h2:mb-5 prose-h2:pt-8
        prose-h2:border-t prose-h2:border-divider
        first:prose-h2:border-t-0 first:prose-h2:pt-0 first:prose-h2:mt-0
        prose-h3:font-semibold prose-h3:text-lg sm:prose-h3:text-xl
        prose-h3:mt-10 prose-h3:mb-3
        prose-p:text-content-muted prose-p:leading-[1.75] prose-p:my-5
        prose-strong:text-content prose-strong:font-semibold
        prose-a:text-content prose-a:underline prose-a:decoration-gray-400 prose-a:underline-offset-[0.22em] hover:prose-a:text-accent dark:prose-a:decoration-gray-500
        prose-code:text-content
        prose-code:bg-gray-100 dark:prose-code:bg-gray-800
        prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
        prose-code:before:content-none prose-code:after:content-none
        prose-code:font-normal prose-code:text-[0.875em]
        prose-ul:my-5 prose-ol:my-5
        prose-li:text-content-muted prose-li:my-2 prose-li:leading-[1.7]
        prose-li:marker:text-gray-400 dark:prose-li:marker:text-gray-500
        prose-hr:my-10 prose-hr:border-divider
        prose-table:text-sm
      "
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {body}
      </ReactMarkdown>
    </div>
  );
}
