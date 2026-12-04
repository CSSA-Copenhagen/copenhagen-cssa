import type { Page } from "vuepress/core";
import type { ThemeOptions } from "vuepress-theme-plume";
import { site } from "../data/site";
import { dictionaries } from "../data/i18n";
import { isLocale, locales, type Locale } from "../data/locales";
import type { EventFrontmatter } from "../data/events";

type LlmsOptions = Exclude<NonNullable<ThemeOptions["llmstxt"]>, boolean>;

const attribute = (attributes: string, name: string) =>
  new RegExp(`(?:^|\\s)${name}="([^"]*)"`).exec(attributes)?.[1];

function localeOf(path: string): Locale | null {
  const value = path.replace(/\//g, "");
  return isLocale(value) ? value : null;
}

/**
 * Turns the custom components into plain Markdown, so that their text (WeChat IDs, button links)
 * stays in the LLM version of the page, and drops the remaining layout tags.
 */
function componentsToMarkdown(markdown: string, locale: Locale) {
  const copy = dictionaries[locale];
  return markdown
    .replace(/<WechatCopy\b([^>]*?)\/?>/g, (_, attributes: string) => {
      const label = attribute(attributes, "label") ?? copy.common.wechat;
      return `${label}: \`${attribute(attributes, "value") ?? ""}\``;
    })
    .replace(/<VPButton\b([^>]*?)\/?>/g, (_, attributes: string) => {
      const text = attribute(attributes, "text") ?? "";
      const href = attribute(attributes, "href");
      return href ? `[${text}](${href})` : text;
    })
    .replace(/\s*<br\s*\/?>\s*/g, locale === "zh" ? "" : " ")
    .replace(/<\/?(?:[A-Z][\w-]*|div)\b[^>]*>/g, "")
    .replace(/&#xA;|<!-- more -->| \{\.[\w-]+\}/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** The facts shown by `EventInfo` above the body of an event page. */
function eventFacts(page: Page, locale: Locale) {
  const event = page.frontmatter.event as EventFrontmatter | undefined;
  if (!event) return "";
  const copy = dictionaries[locale].events;
  const status =
    event.status !== "upcoming"
      ? copy.ended
      : event.registrationUrl
        ? `[${copy.registration}](${event.registrationUrl})`
        : copy.pendingRegistration;
  const facts = [event.date, event.location, status].filter(Boolean);
  return `## ${copy.information}\n\n${facts.map((fact) => `- ${fact}`).join("\n")}\n\n`;
}

/**
 * `llms.txt`, `llms-full.txt` and a Markdown copy of every page, for all three languages.
 * The root files point to the language versions, as `/` only redirects to `/zh/`.
 * @see https://theme-plume.vuejs.press/guide/features/llms/
 */
export const llmsOptions: LlmsOptions = {
  locale: "all",
  domain: site.url,
  // HTML is converted by `componentsToMarkdown`; stripping it would drop the WeChat IDs and buttons.
  stripHTML: false,

  transformMarkdown(markdown, page) {
    const locale = localeOf(page.pathLocale);
    if (!locale) return markdown;
    const body = componentsToMarkdown(markdown, locale);
    const title = /^#\s/m.test(body) ? "" : `# ${page.title}\n\n`;
    return `${title}${eventFacts(page, locale)}${body}\n`;
  },

  llmsTxtTemplateGetter: {
    title: (_, { currentLocale }) => {
      const locale = localeOf(currentLocale);
      if (!locale) return `${dictionaries.en.site.fullName} (${site.abbreviation})`;
      return `${dictionaries[locale].site.fullName} (${dictionaries[locale].site.shortName})`;
    },
    description: (_, { currentLocale }) =>
      `> ${dictionaries[localeOf(currentLocale) ?? "en"].site.introduction}`,
    // The plugin links the language versions as `llms.md`, which does not exist; see `details`.
    alternateLinks: "",
    details: (_, { currentLocale }) => {
      if (localeOf(currentLocale)) return "";
      const links = locales.map((locale) => {
        const { shortName, description } = dictionaries[locale].site;
        return `- [${shortName}](${site.url}/${locale}/llms.txt): ${description} ([llms-full.txt](${site.url}/${locale}/llms-full.txt))`;
      });
      return `\n\n## Languages\n\n${links.join("\n")}`;
    },
  },
};
