import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/**
 * Posts live in content/writing/<slug>.md with a small frontmatter block:
 *
 * ---
 * title: My post
 * date: 2026-12-09
 * summary: One line shown on the list page.
 * draft: true        (optional; drafts are hidden from the live site)
 * ---
 *
 * Files whose names start with "_" (like _template.md) are ignored.
 */
const WRITING_DIR = path.join(process.cwd(), "content", "writing");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

export type Post = PostMeta & { html: string };

function parse(file: string): { meta: Record<string, string>; body: string } {
  const raw = fs.readFileSync(path.join(WRITING_DIR, file), "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: match[2] };
}

function postFiles(): string[] {
  if (!fs.existsSync(WRITING_DIR)) return [];
  return fs.readdirSync(WRITING_DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

export function getPosts(): PostMeta[] {
  return postFiles()
    .map((file) => {
      const { meta } = parse(file);
      return {
        slug: file.replace(/\.md$/, ""),
        title: meta.title ?? file.replace(/\.md$/, ""),
        date: meta.date ?? "",
        summary: meta.summary ?? "",
        draft: meta.draft === "true",
      };
    })
    .filter((p) => !p.draft)
    .map((p) => ({ slug: p.slug, title: p.title, date: p.date, summary: p.summary }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | null {
  const meta = getPosts().find((p) => p.slug === slug);
  if (!meta) return null;
  const { body } = parse(`${slug}.md`);
  return { ...meta, html: marked.parse(body, { async: false }) };
}

export function formatPostDate(date: string): string {
  const d = new Date(`${date}T12:00:00`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
