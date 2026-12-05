import { getAllBlogPosts } from "../../lib/blog-server";
import { getBlogPostHref } from "../../data/blog";
import { PROFILE } from "../../data/profile";

const SITE = "https://www.luislozoya.com";

export const dynamic = "force-static";

/**
 * llms.txt (llmstxt.org): a plain-text map of the site for language models.
 * Cheap to serve. Evidence that AI search engines read it is thin, so this is
 * a courtesy, not an SEO strategy; the page content and JSON-LD do the work.
 */
export function GET() {
  const posts = getAllBlogPosts().slice(0, 25);
  const body = `# ${PROFILE.name}

> Application Security Engineer in ${PROFILE.location}, open to remote US roles. Software engineer for 5+ years (React, Next.js, TypeScript, AWS) now working full time on application and AI/LLM security. GIAC GCIH, GSEC and GFACT certified. Author of llm-audit, an OWASP LLM Top 10 static analyzer for TypeScript and JavaScript.

Contact: ${PROFILE.email}
GitHub: ${PROFILE.github}
LinkedIn: ${PROFILE.linkedin}
Resume: ${SITE}${PROFILE.resume}

## Work

- [llm-audit](https://llm-audit.luislozoya.com): Semgrep-based static analysis for LLM apps in TypeScript and JavaScript, 12 rules mapped to the OWASP LLM Top 10. npm i -D llm-audit
- [LLM Red Team Lab](${SITE}/ai-playground): reproducible prompt-injection research mapped to OWASP LLM Top 10 and MITRE ATLAS
- [Projects and experience](${SITE}/#portfolio)

## Writing

${posts.map((p) => `- [${p.title}](${SITE}${getBlogPostHref(p)}): ${p.description.split(". ")[0].replace(/\.$/, "")}.`).join("\n")}

## Other pages

- [Course notes](${SITE}/notes)
- [Now](${SITE}/now)
- [RSS feed](${SITE}/feed.xml)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
