import { source } from "@/lib/source";
import { GITHUB_URL, SITE_URL, STORYBOOK_URL } from "@/app/site";

export const dynamic = "force-static";

/**
 * llms.txt (https://llmstxt.org): a plain-text map of the docs for agents that read
 * a site rather than an installed package. Generated from the docs source at build
 * time, so it lists exactly the pages that exist.
 */
export function GET() {
  const pages = source
    .getPages()
    .map((p) => `- [${p.data.title}](${SITE_URL}${p.url}): ${p.data.description ?? ""}`.trimEnd())
    .join("\n");

  const raw = GITHUB_URL.replace("github.com", "raw.githubusercontent.com") + "/main";
  const body = `# blackchalk

> Hand-drawn, monochrome React components built on rough.js. Lo-fi, wireframe-style UI that looks deliberately unfinished, with its rules shipped inside the npm package for AI coding agents.

Install with \`npm install blackchalk\` and import \`blackchalk/styles.css\` once. Components are named \`Sketch*\`.

## Rules and catalogue

- [AGENTS.md](${raw}/AGENTS.md): setup and the rules for building UI with blackchalk
- [CATALOG.md](${raw}/CATALOG.md): every component, what it is for and what it is not for

## Docs

${pages}

## Optional

- [Storybook](${STORYBOOK_URL}): every component and state, live
- [Source](${GITHUB_URL})
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
