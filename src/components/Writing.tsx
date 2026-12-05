import React from "react";
import Link from "next/link";
import Section from "./ui/Section";
import type { BlogPost } from "../data/blog";
import { getBlogPostHref } from "../data/blog";

const SHOWN = 6;

function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Newest posts first, with dates, so a visitor can see the site is alive. */
export default function Writing({ posts }: { posts: BlogPost[] }) {
  const shown = posts.slice(0, SHOWN);
  return (
    <Section id="writing" title="Writing" note={`${posts.length} posts and write-ups`}>
      <ul className="divide-y divide-[var(--border)] border-y border-divider">
        {shown.map((post) => (
          <li key={post.slug}>
            <Link
              href={getBlogPostHref(post)}
              className="group grid gap-x-6 gap-y-0.5 py-3.5 text-content hover:text-content sm:grid-cols-[minmax(0,1fr)_5.5rem]"
            >
              <span className="leading-snug group-hover:text-accent">{post.title}</span>
              <time dateTime={post.date} className="tabular text-sm text-content-subtle sm:text-right">
                {formatDate(post.date)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
        <Link href="/blog" className="link">
          All writing
        </Link>
        <Link href="/notes" className="link">
          Course notes
        </Link>
        <Link href="/now" className="link">
          What I am doing now
        </Link>
        <a href="/feed.xml" className="link">
          RSS
        </a>
      </p>
    </Section>
  );
}
