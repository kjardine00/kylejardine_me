import fs from "node:fs";
import path from "node:path";

export type Post = {
  slug: string;
  date: string;
  caption: string;
  tags: string[];
  media: string;
  poster: string;
  alt: string;
  body: string;
};

export const startingTags = ["game", "web", "art", "progress", "wip"];

const postsDirectory = path.join(process.cwd(), "content", "stuff");

function unquote(value: string) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseTags(value: string) {
  const trimmed = value.trim();
  const inner =
    trimmed.startsWith("[") && trimmed.endsWith("]") ? trimmed.slice(1, -1) : trimmed;
  if (!inner.trim()) return [];
  return inner
    .split(",")
    .map((tag) => tag.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function parsePost(filename: string, raw: string): Post | null {
  if (!filename.endsWith(".md")) return null;
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;

  const fields = new Map<string, string>();
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    fields.set(line.slice(0, separator).trim(), unquote(line.slice(separator + 1)));
  }

  const dateFromName = filename.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1] ?? "";

  return {
    slug: filename.slice(0, -3),
    date: fields.get("date") || dateFromName,
    caption: fields.get("caption") ?? "",
    tags: parseTags(fields.get("tags") ?? ""),
    media: fields.get("media") ?? "",
    poster: fields.get("poster") ?? "",
    alt: fields.get("alt") ?? "",
    body: match[2].replace(/^\r?\n/, "").replace(/\s+$/, ""),
  };
}

export function getPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) =>
      parsePost(filename, fs.readFileSync(path.join(postsDirectory, filename), "utf8")),
    )
    .filter((post): post is Post => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.slug.localeCompare(a.slug)));
}

export function getPost(slug: string) {
  return getPosts().find((post) => post.slug === slug);
}

export function tagList(posts: Post[]) {
  const seen = new Set(startingTags);
  const extras: string[] = [];
  for (const post of posts) {
    for (const tag of post.tags) {
      if (!seen.has(tag)) {
        seen.add(tag);
        extras.push(tag);
      }
    }
  }
  return [...startingTags, ...extras];
}
