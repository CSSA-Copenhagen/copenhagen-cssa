import type { Page, Plugin } from "vuepress/core";
import { fs, path } from "vuepress/utils";
import { site } from "../data/site";
import { dictionaries } from "../data/i18n";
import { defaultLocale, htmlLanguages, isLocale, type Locale } from "../data/locales";
import type { EventFrontmatter, EventSummary } from "../data/events";

const absoluteUrl = (value: string) => new URL(value, site.url).toString();

/** YAML turns unquoted dates into Date objects; keep them as `YYYY-MM-DD` strings. */
function dateString(value: unknown): string | null {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && value) return value;
  return null;
}

function pageLocale(page: Page): Locale | null {
  const value = page.pathLocale.replace(/\//g, "");
  return isLocale(value) ? value : null;
}

function addJsonLd(page: Page, data: Record<string, unknown>) {
  const head = (page.frontmatter.head ??= []) as unknown[];
  head.push(["script", { type: "application/ld+json" }, JSON.stringify(data)]);
}

function organizationJsonLd(locale: Locale) {
  const copy = dictionaries[locale];
  const home = absoluteUrl(`/${locale}/`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: copy.site.fullName,
        alternateName: [copy.site.shortName, site.abbreviation],
        url: home,
        logo: absoluteUrl(site.logo),
        email: site.email,
        description: copy.site.introduction,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: copy.site.shortName,
        alternateName: [copy.site.fullName, site.abbreviation],
        url: home,
        inLanguage: htmlLanguages[locale],
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}

function eventJsonLd(locale: Locale, page: Page, event: EventFrontmatter) {
  const startDate = dateString(event.startDate);
  if (!startDate) return null;
  const endDate = dateString(event.endDate);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: page.title,
    description: page.frontmatter.description,
    startDate,
    ...(endDate ? { endDate } : {}),
    ...(event.location
      ? { location: { "@type": "Place", name: event.location, address: event.location } }
      : {}),
    ...(typeof page.frontmatter.cover === "string"
      ? { image: [absoluteUrl(page.frontmatter.cover)] }
      : {}),
    url: absoluteUrl(page.path),
    inLanguage: htmlLanguages[locale],
    organizer: {
      "@type": "Organization",
      name: dictionaries[locale].site.fullName,
      url: absoluteUrl(`/${locale}/`),
    },
  };
}

function redirectPage(target: string) {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="${absoluteUrl(target)}" />
    <title>${site.abbreviation}</title>
  </head>
  <body>
    <a href="${target}">${absoluteUrl(target)}</a>
  </body>
</html>
`;
}

/**
 * Site-specific build steps:
 * - give every page a clean URL from its file path (`zh/about.md` -> `/zh/about/`);
 * - pass the `event:` frontmatter of event pages to the client (route meta) for the event cards;
 * - add Organization (home pages) and Event (`event:` frontmatter) structured data;
 * - write static redirect pages so that the old paths without a language prefix
 *   (`/about`, `/events/<slug>`, ...) keep working on any static host.
 */
export function cssaPlugin(): Plugin {
  return {
    name: "cssa",

    extendsPageOptions(options, app) {
      if (!options.filePath) return;
      const relative = path
        .relative(app.dir.source(), options.filePath)
        .split(path.sep)
        .join("/")
        .replace(/(^|\/)README\.md$/i, "$1")
        .replace(/\.md$/, "/");
      options.frontmatter = { permalink: `/${relative}`, ...options.frontmatter };
    },

    extendsPage(page) {
      const locale = pageLocale(page);
      if (!locale) return;

      // Inner pages use the home layout too; only the language home pages describe the association.
      if (page.path === `/${locale}/`) addJsonLd(page, organizationJsonLd(locale));

      // YAML may parse `createTime` as a Date; Plume expects a string.
      const createTime = dateString(page.frontmatter.createTime);
      if (createTime) page.frontmatter.createTime = createTime;

      const event = page.frontmatter.event as EventFrontmatter | undefined;
      if (!event) return;

      const tags = page.frontmatter.tags;
      const summary: EventSummary = {
        locale,
        path: page.path,
        title: page.title,
        summary: String(page.frontmatter.description ?? ""),
        publishedAt: createTime,
        status: event.status === "upcoming" ? "upcoming" : "past",
        category: Array.isArray(tags) && tags.length ? String(tags[0]) : "",
        date: event.date ?? "",
        location: event.location ?? "",
        cover: typeof page.frontmatter.cover === "string" ? page.frontmatter.cover : null,
      };
      // Route meta reaches the client for every page, so the event cards can list all events.
      page.routeMeta = { ...page.routeMeta, cssaEvent: summary };

      const jsonLd = eventJsonLd(locale, page, event);
      if (jsonLd) addJsonLd(page, jsonLd);
    },

    async onGenerated(app) {
      const prefix = `/${defaultLocale}/`;
      const existing = new Set(app.pages.map((page) => page.path));
      for (const page of app.pages) {
        if (!page.path.startsWith(prefix) || page.path === prefix) continue;
        const oldPath = page.path.slice(prefix.length - 1);
        if (existing.has(oldPath)) continue;
        await fs.outputFile(app.dir.dest(oldPath.slice(1), "index.html"), redirectPage(page.path));
      }
    },
  };
}
