import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { parse } from "yaml";
import { locales, type Locale } from "@/i18n/config";

/**
 * Markdown content: one folder per item, one file per language.
 *
 *   src/content/<collection>/<slug>/index.zh.md   required, holds the shared fields
 *   src/content/<collection>/<slug>/index.en.md   optional, falls back to index.zh.md
 *   src/content/<collection>/<slug>/index.da.md   optional, falls back to index.zh.md
 *
 * This layout matches the Sveltia CMS config in public/admin/config.yml.
 * Files are read when the pages are built, so the site stays statically rendered.
 * The YAML header keeps dates such as `2026-09-18` as plain text.
 */
export type MarkdownFile = {
  /** Path from the project root, used in error messages. */
  file: string;
  data: Record<string, unknown>;
  /** The body after the YAML header, as HTML. */
  html: string;
};

export type MarkdownItem = {
  slug: string;
  files: { zh: MarkdownFile } & Partial<Record<Locale, MarkdownFile>>;
};

const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

/** Link and image addresses allowed in a body; others (javascript:, data: …) are dropped. */
const safeUrl = /^(https?:\/\/|mailto:|tel:|\/|#|\.{1,2}\/)/i;

/**
 * Bodies are edited in the CMS and inserted into the page as HTML, so raw HTML in a body is
 * shown as text and links or images with an unsafe address keep only their text.
 * Returning false uses marked's default output.
 */
const markdown = new Marked({
  renderer: {
    html({ text }) {
      return escapeHtml(text);
    },
    link({ href, tokens }) {
      return safeUrl.test(href) ? false : this.parser.parseInline(tokens);
    },
    image({ href, text }) {
      return safeUrl.test(href) ? false : escapeHtml(text);
    },
  },
});

/** The CMS can save a field left empty as "", null or []; these count as not filled in. */
function isFilled(value: unknown) {
  return value !== "" && value !== null && !(Array.isArray(value) && value.length === 0);
}

function readFile(file: string): MarkdownFile {
  const source = fs.readFileSync(file, "utf8");
  const match = header.exec(source);
  const data: unknown = match ? parse(match[1]) : {};
  return {
    file: path.relative(process.cwd(), file),
    data:
      data && typeof data === "object"
        ? Object.fromEntries(Object.entries(data).filter(([, value]) => isFilled(value)))
        : {},
    html: markdown.parse(match ? source.slice(match[0].length) : source, { async: false }),
  };
}

export function readCollection(collection: string): MarkdownItem[] {
  const root = path.join(process.cwd(), "src/content", collection);
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name: slug }) => {
      const files: Partial<Record<Locale, MarkdownFile>> = {};
      for (const locale of locales) {
        const file = path.join(root, slug, `index.${locale}.md`);
        if (fs.existsSync(file)) files[locale] = readFile(file);
      }
      if (!files.zh) throw new Error(`src/content/${collection}/${slug}/index.zh.md is missing`);
      return { slug, files: files as MarkdownItem["files"] };
    });
}

/** Stops the build with the file name when a required field is empty. */
export function requireFields(file: MarkdownFile, fields: readonly string[]) {
  for (const field of fields) {
    const value = file.data[field];
    if (value === undefined || value === null || value === "") {
      throw new Error(`${file.file}: "${field}" is required`);
    }
  }
}
