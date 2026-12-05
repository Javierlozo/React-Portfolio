import { getAllBlogPosts } from "../../lib/blog-server";
import { getBlogPostHref } from "../../data/blog";

const SITE = "https://www.luislozoya.com";

export const dynamic = "force-static";

const escape = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

/** RSS 2.0 feed of every post and lab write-up, newest first. */
export function GET() {
  const posts = getAllBlogPosts();
  const items = posts
    .map((post) => {
      const url = `${SITE}${getBlogPostHref(post)}`;
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date + "T12:00:00Z").toUTCString()}</pubDate>
      <description>${escape(post.description)}</description>
${post.tags.map((t) => `      <category>${escape(t)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Luis Javier Lozoya, writing</title>
    <link>${SITE}</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Application security, AI/LLM security and lab write-ups.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(posts[0]?.date ? posts[0].date + "T12:00:00Z" : Date.now()).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
